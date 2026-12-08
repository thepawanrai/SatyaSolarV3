import React, { useEffect, useState } from 'react';
import { Edit3, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

export interface FieldSchema {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'select' | 'checkbox' | 'number' | 'image' | 'password' | 'tags';
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

export interface ResourceConfig {
  endpoint: string;
  title: string;
  subtitle: string;
  allowCreate?: boolean;
  allowDelete?: boolean;
  filterParam?: { key: string; label: string; options: string[] };
  fixedQuery?: Record<string, string>;
  columns: Array<{ key: string; label: string }>;
  fields: FieldSchema[];
}

export function AdminResourceManager({ config }: { config: ResourceConfig }) {
  const { authFetch } = useAdminAuth();
  const [items, setItems] = useState<Array<Record<string, unknown>>>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState('');
  const [filterVal, setFilterVal] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingItem, setEditingItem] = useState<Record<string, unknown> | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadItems = async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ limit: '50' });
      if (q.trim()) params.set('q', q.trim());
      if (config.filterParam && filterVal !== 'All') {
        params.set(config.filterParam.key, filterVal);
      }
      if (config.fixedQuery) {
        for (const [k, v] of Object.entries(config.fixedQuery)) {
          params.set(k, v);
        }
      }
      const res = await authFetch(`${config.endpoint}?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Unable to load records.');
        setItems([]);
        return;
      }
      setItems(data.items || []);
      setTotal(data.total ?? (data.items?.length || 0));
    } catch {
      setError('Failed to fetch records.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setFilterVal('All');
    setQ('');
    void loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.endpoint, JSON.stringify(config.fixedQuery || {})]);

  useEffect(() => {
    void loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterVal]);

  const openNew = () => {
    const initial: Record<string, unknown> = {};
    for (const f of config.fields) {
      if (f.type === 'checkbox') initial[f.key] = true;
      else if (f.type === 'select' && f.options?.length) initial[f.key] = f.options[0];
      else if (f.type === 'tags') initial[f.key] = [];
      else initial[f.key] = '';
    }
    if (config.fixedQuery) {
      Object.assign(initial, config.fixedQuery);
    }
    setIsNew(true);
    setEditingItem(initial);
  };

  const openEdit = (row: Record<string, unknown>) => {
    setIsNew(false);
    setEditingItem({ ...row });
  };

  const handleUploadImage = async (key: string, file: File) => {
    const fd = new FormData();
    fd.append('image', file);
    const res = await authFetch('/api/v1/admin/upload/image', {
      method: 'POST',
      body: fd,
    });
    const data = await res.json();
    if (res.ok && data.url && editingItem) {
      setEditingItem({ ...editingItem, [key]: data.url });
    } else {
      setError(data.message || 'Image upload failed.');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    setSaving(true);
    setError('');
    try {
      const payload = { ...editingItem };
      delete payload._id;
      delete payload.createdAt;
      delete payload.updatedAt;
      delete payload.__v;

      const id = String(editingItem._id || '');
      const isUsersEndpoint = config.endpoint.endsWith('/users');
      if (!isNew && isUsersEndpoint) {
        if (typeof payload.password === 'string' && payload.password.trim()) {
          payload.newPassword = payload.password;
        }
        delete payload.password;
      }
      const url = isNew ? config.endpoint : `${config.endpoint}/${id}`;
      const method = isNew ? 'POST' : isUsersEndpoint ? 'PATCH' : 'PUT';

      const res = await authFetch(url, {
        method,
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Save failed.');
        return;
      }
      setEditingItem(null);
      void loadItems();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await authFetch(`${config.endpoint}/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setItems((prev) => prev.filter((r) => String(r._id) !== id));
    } else {
      const d = await res.json().catch(() => ({}));
      setError(d.message || 'Delete failed.');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3 py-2 text-xs text-[#164059] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FBD40B]';

  const formatCell = (val: unknown) => {
    if (typeof val === 'boolean') return val ? 'Yes' : 'No';
    if (Array.isArray(val)) return `${val.length} item(s)`;
    if (val === null || val === undefined || val === '') return '-';
    const str = String(val);
    if (str.startsWith('/uploads/')) {
      return (
        <a
          href={str}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#217B3F] dark:text-[#63A838] underline"
        >
          View File
        </a>
      );
    }
    return str.length > 70 ? `${str.slice(0, 70)}...` : str;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">{config.title}</h2>
          <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
            {config.subtitle} ({total} total)
          </p>
        </div>
        {config.allowCreate !== false ? (
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FBD40B] text-[#111827] text-xs font-bold hover:bg-[#E5BE00] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create New</span>
          </button>
        ) : null}
      </div>

      {/* Search & Filter */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-[200px] flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2" />
            <input
              type="search"
              placeholder="Search records..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') void loadItems();
              }}
              className={`${inputClass} pl-9`}
            />
          </div>
          <button
            type="button"
            onClick={() => void loadItems()}
            className="px-3.5 py-2 rounded-lg bg-[#217B3F] text-white text-xs font-semibold cursor-pointer"
          >
            Search
          </button>
        </div>
        {config.filterParam ? (
          <select
            value={filterVal}
            onChange={(e) => setFilterVal(e.target.value)}
            className={`${inputClass} w-auto`}
          >
            <option value="All">All {config.filterParam.label}</option>
            {config.filterParam.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      {error ? (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-xs text-amber-900 dark:text-amber-100">
          {error}
        </div>
      ) : null}

      <div className="rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-[#1F2937] border-b border-slate-200 dark:border-slate-700 text-[#64748B] dark:text-[#CBD5E1]">
            <tr>
              {config.columns.map((col) => (
                <th key={col.key} className="px-4 py-3 font-semibold">
                  {col.label}
                </th>
              ))}
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {loading ? (
              <tr>
                <td colSpan={config.columns.length + 1} className="px-4 py-8 text-center">
                  Loading records...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={config.columns.length + 1} className="px-4 py-8 text-center text-[#64748B]">
                  No records found.
                </td>
              </tr>
            ) : (
              items.map((row) => (
                <tr key={String(row._id)} className="hover:bg-slate-50 dark:hover:bg-[#1F2937]/60">
                  {config.columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      {formatCell(row[col.key])}
                    </td>
                  ))}
                  <td className="px-4 py-3 text-right whitespace-nowrap space-x-2">
                    <button
                      type="button"
                      onClick={() => openEdit(row)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838] font-semibold cursor-pointer"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    {config.allowDelete !== false ? (
                      <button
                        type="button"
                        onClick={() => void handleDelete(String(row._id))}
                        className="p-1.5 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                        aria-label="Delete record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create/Edit Modal */}
      {editingItem ? (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-[#263244] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-3">
              <h3 className="text-lg font-bold">
                {isNew ? `Create ${config.title}` : `Edit ${config.title}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              {Array.isArray(editingItem.photoUrls) && editingItem.photoUrls.length > 0 ? (
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#1F2937] space-y-2">
                  <p className="font-semibold">Uploaded Site / Issue Photos:</p>
                  <div className="flex flex-wrap gap-2">
                    {(editingItem.photoUrls as string[]).map((u) => (
                      <a
                        key={u}
                        href={u}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-20 h-20 rounded-lg overflow-hidden border border-slate-300 dark:border-slate-600"
                      >
                        <img src={u} alt="Uploaded proof" className="w-full h-full object-cover" />
                      </a>
                    ))}
                  </div>
                </div>
              ) : null}

              {editingItem.inputs || editingItem.results ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded-lg bg-slate-50 dark:bg-[#1F2937]">
                  <div>
                    <p className="font-semibold mb-1">Calculator Inputs</p>
                    <pre className="text-[11px] font-mono-tabular whitespace-pre-wrap break-all">
                      {JSON.stringify(editingItem.inputs, null, 2)}
                    </pre>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">Calculated Results</p>
                    <pre className="text-[11px] font-mono-tabular whitespace-pre-wrap break-all">
                      {JSON.stringify(editingItem.results, null, 2)}
                    </pre>
                  </div>
                </div>
              ) : null}

              {config.fields.map((field) => {
                const value = editingItem[field.key];
                if (field.type === 'checkbox') {
                  return (
                    <label key={field.key} className="flex items-center gap-2 font-semibold">
                      <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, [field.key]: e.target.checked })
                        }
                      />
                      <span>{field.label}</span>
                    </label>
                  );
                }

                if (field.type === 'select') {
                  return (
                    <div key={field.key}>
                      <label className="block font-semibold mb-1">{field.label}</label>
                      <select
                        value={String(value || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, [field.key]: e.target.value })
                        }
                        className={inputClass}
                      >
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                }

                if (field.type === 'textarea') {
                  return (
                    <div key={field.key}>
                      <label className="block font-semibold mb-1">{field.label}</label>
                      <textarea
                        rows={4}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={String(value || '')}
                        onChange={(e) =>
                          setEditingItem({ ...editingItem, [field.key]: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                  );
                }

                if (field.type === 'tags') {
                  const arr = Array.isArray(value) ? value.join(', ') : String(value || '');
                  return (
                    <div key={field.key}>
                      <label className="block font-semibold mb-1">
                        {field.label} (comma separated)
                      </label>
                      <input
                        type="text"
                        value={arr}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            [field.key]: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                  );
                }

                if (field.type === 'image') {
                  return (
                    <div key={field.key}>
                      <label className="block font-semibold mb-1">{field.label}</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="/uploads/images/... or https://..."
                          value={String(value || '')}
                          onChange={(e) =>
                            setEditingItem({ ...editingItem, [field.key]: e.target.value })
                          }
                          className={inputClass}
                        />
                        <label className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 cursor-pointer shrink-0">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) void handleUploadImage(field.key, f);
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={field.key}>
                    <label className="block font-semibold mb-1">{field.label}</label>
                    <input
                      type={
                        field.type === 'number'
                          ? 'number'
                          : field.type === 'password'
                            ? 'password'
                            : 'text'
                      }
                      required={isNew && field.required}
                      placeholder={field.placeholder}
                      value={String(value ?? '')}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          [field.key]:
                            field.type === 'number' ? Number(e.target.value) : e.target.value,
                        })
                      }
                      className={inputClass}
                    />
                  </div>
                );
              })}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-600 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-lg bg-[#FBD40B] text-[#111827] font-bold hover:bg-[#E5BE00] cursor-pointer"
                >
                  {saving ? 'Saving...' : 'Save Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
