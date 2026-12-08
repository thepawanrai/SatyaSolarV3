import React, { useEffect, useState } from 'react';
import {
  Download,
  MessageSquarePlus,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';

const LEAD_STATUSES = [
  'New',
  'Contacted',
  'Qualified',
  'Proposal Sent',
  'Negotiation',
  'Converted',
  'Lost',
] as const;

const CATEGORIES = [
  'Residential',
  'Commercial',
  'Industrial',
  'Agricultural',
  'Institutional',
  'Government',
  'Other',
];

interface LeadNote {
  _id?: string;
  text: string;
  author: string;
  createdAt: string;
}

interface LeadItem {
  _id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  customerCategory: string;
  interestedSolution: string;
  monthlyElectricityBill?: number;
  rooftopAreaSqFt?: number;
  preferredDate?: string;
  enquirySource: string;
  status: string;
  assignedTeamMember: string;
  followUpDate?: string;
  notes: LeadNote[];
  message: string;
  createdAt: string;
}

export function AdminLeadsView() {
  const { authFetch } = useAdminAuth();
  const [items, setItems] = useState<LeadItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortField, setSortField] = useState('createdAt');
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [noteText, setNoteText] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Lucknow',
    customerCategory: 'Residential',
    interestedSolution: 'On-Grid Solar',
    monthlyElectricityBill: '',
    message: '',
  });

  const loadLeads = async (targetPage = page) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({
        page: String(targetPage),
        limit: '15',
        sort: sortField,
        dir: sortDir,
      });
      if (q.trim()) params.set('q', q.trim());
      if (statusFilter !== 'All') params.set('status', statusFilter);
      if (categoryFilter !== 'All') params.set('category', categoryFilter);

      const res = await authFetch(`/api/v1/admin/leads?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Unable to load leads.');
        setItems([]);
        return;
      }
      setItems(data.items || []);
      setTotal(data.total || 0);
      setPage(data.page || 1);
      setTotalPages(Math.max(1, data.totalPages || 1));
    } catch {
      setError('Failed to fetch leads.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadLeads(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, categoryFilter, sortField, sortDir]);

  const handleExportCsv = async () => {
    const res = await authFetch('/api/v1/admin/leads/export/csv');
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.message || 'CSV export requires a connected MongoDB database.');
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'satya-solar-solution-leads.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleUpdateLead = async (id: string, patch: Record<string, unknown>) => {
    const res = await authFetch(`/api/v1/admin/leads/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    });
    const data = await res.json();
    if (res.ok && data.item) {
      setItems((prev) => prev.map((row) => (row._id === id ? data.item : row)));
      if (selectedLead?._id === id) setSelectedLead(data.item);
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !noteText.trim()) return;
    const res = await authFetch(`/api/v1/admin/leads/${selectedLead._id}/notes`, {
      method: 'POST',
      body: JSON.stringify({ text: noteText.trim() }),
    });
    const data = await res.json();
    if (res.ok && data.item) {
      setSelectedLead(data.item);
      setItems((prev) => prev.map((row) => (row._id === data.item._id ? data.item : row)));
      setNoteText('');
    }
  };

  const handleDeleteLead = async (id: string) => {
    const res = await authFetch(`/api/v1/admin/leads/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setItems((prev) => prev.filter((row) => row._id !== id));
      if (selectedLead?._id === id) setSelectedLead(null);
    }
  };

  const handleCreateLead = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await authFetch('/api/v1/admin/leads', {
      method: 'POST',
      body: JSON.stringify({
        ...newLead,
        monthlyElectricityBill: newLead.monthlyElectricityBill
          ? Number(newLead.monthlyElectricityBill)
          : undefined,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.message || 'Failed to create lead.');
      return;
    }
    setCreateOpen(false);
    setNewLead({
      name: '',
      phone: '',
      email: '',
      city: 'Lucknow',
      customerCategory: 'Residential',
      interestedSolution: 'On-Grid Solar',
      monthlyElectricityBill: '',
      message: '',
    });
    void loadLeads(1);
  };

  const inputClass =
    'rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3 py-2 text-xs text-[#164059] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FBD40B]';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Leads CRM Pipeline</h2>
          <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
            {total} total lead record(s) tracked across contact forms, calculators, site visits, and chatbot.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void handleExportCsv()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-[#217B3F] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => setCreateOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FBD40B] text-[#111827] text-xs font-bold hover:bg-[#E5BE00] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 flex flex-wrap gap-3 items-center">
        <div className="flex-1 min-w-[200px] flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="search"
              placeholder="Search name, phone, email, city..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') void loadLeads(1);
              }}
              className={`${inputClass} pl-9 w-full`}
            />
          </div>
          <button
            type="button"
            onClick={() => void loadLeads(1)}
            className="px-3.5 py-2 rounded-lg bg-[#217B3F] text-white text-xs font-semibold cursor-pointer"
          >
            Search
          </button>
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className={inputClass}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className={inputClass}
          aria-label="Filter by category"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={`${sortField}:${sortDir}`}
          onChange={(e) => {
            const [f, d] = e.target.value.split(':');
            setSortField(f);
            setSortDir(d as 'asc' | 'desc');
          }}
          className={inputClass}
          aria-label="Sort leads"
        >
          <option value="createdAt:desc">Newest First</option>
          <option value="createdAt:asc">Oldest First</option>
          <option value="monthlyElectricityBill:desc">Highest Bill</option>
          <option value="name:asc">Name A–Z</option>
        </select>
      </div>

      {error ? (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-xs text-amber-900 dark:text-amber-100">
          {error}
        </div>
      ) : null}

      {/* Table */}
      <div className="rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 dark:bg-[#1F2937] border-b border-slate-200 dark:border-slate-700 text-[#64748B] dark:text-[#CBD5E1]">
            <tr>
              <th className="px-4 py-3 font-semibold">Lead</th>
              <th className="px-4 py-3 font-semibold">Category & Interest</th>
              <th className="px-4 py-3 font-semibold">Bill / Roof</th>
              <th className="px-4 py-3 font-semibold">Source</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Assigned / Follow-up</th>
              <th className="px-4 py-3 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {loading ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#64748B]">
                  Loading leads...
                </td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-[#64748B]">
                  No lead records match the current filter.
                </td>
              </tr>
            ) : (
              items.map((lead) => (
                <tr key={lead._id} className="hover:bg-slate-50 dark:hover:bg-[#1F2937]/60">
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setSelectedLead(lead)}
                      className="font-bold text-[#164059] dark:text-white hover:text-[#217B3F] text-left cursor-pointer"
                    >
                      {lead.name}
                    </button>
                    <p className="text-[#64748B] dark:text-[#CBD5E1]">
                      {lead.phone} · {lead.city}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold">{lead.customerCategory}</p>
                    <p className="text-[#64748B] dark:text-[#CBD5E1]">{lead.interestedSolution}</p>
                  </td>
                  <td className="px-4 py-3 font-mono-tabular">
                    {lead.monthlyElectricityBill ? `₹${lead.monthlyElectricityBill}` : '-'} /{' '}
                    {lead.rooftopAreaSqFt ? `${lead.rooftopAreaSqFt} sq ft` : '-'}
                  </td>
                  <td className="px-4 py-3 text-[#64748B] dark:text-[#CBD5E1]">
                    {lead.enquirySource}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={lead.status}
                      onChange={(e) => void handleUpdateLead(lead._id, { status: e.target.value })}
                      className={inputClass}
                      aria-label={`Change status for ${lead.name}`}
                    >
                      {LEAD_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <p>{lead.assignedTeamMember || 'Unassigned'}</p>
                    <p className="text-[11px] text-[#64748B] dark:text-slate-400">
                      {lead.followUpDate
                        ? `Follow-up: ${lead.followUpDate.slice(0, 10)}`
                        : 'No follow-up'}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => setSelectedLead(lead)}
                      className="px-2.5 py-1 rounded bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838] font-semibold cursor-pointer"
                    >
                      Manage
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteLead(lead._id)}
                      className="p-1.5 rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 cursor-pointer"
                      aria-label={`Delete ${lead.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 ? (
        <div className="flex items-center justify-between text-xs">
          <span>
            Page {page} of {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => void loadLeads(page - 1)}
              className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => void loadLeads(page + 1)}
              className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      ) : null}

      {/* Lead Detail & Notes Drawer Modal */}
      {selectedLead ? (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="w-full max-w-lg bg-white dark:bg-[#263244] h-full overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-4">
              <div>
                <h3 className="text-lg font-bold">{selectedLead.name}</h3>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                  {selectedLead.phone} {selectedLead.email ? `· ${selectedLead.email}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Lead Status</label>
                <select
                  value={selectedLead.status}
                  onChange={(e) =>
                    void handleUpdateLead(selectedLead._id, { status: e.target.value })
                  }
                  className={`${inputClass} w-full`}
                >
                  {LEAD_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold mb-1">Follow-up Date</label>
                <input
                  type="date"
                  value={selectedLead.followUpDate ? selectedLead.followUpDate.slice(0, 10) : ''}
                  onChange={(e) =>
                    void handleUpdateLead(selectedLead._id, { followUpDate: e.target.value || null })
                  }
                  className={`${inputClass} w-full`}
                />
              </div>
              <div className="col-span-2">
                <label className="block font-semibold mb-1">Assigned Team Member</label>
                <input
                  type="text"
                  defaultValue={selectedLead.assignedTeamMember || ''}
                  onBlur={(e) =>
                    void handleUpdateLead(selectedLead._id, { assignedTeamMember: e.target.value })
                  }
                  placeholder="Enter sales engineer name & click away to save"
                  className={`${inputClass} w-full`}
                />
              </div>
            </div>

            {selectedLead.message ? (
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#1F2937] text-xs">
                <p className="font-semibold mb-1">Customer Message:</p>
                <p className="text-[#64748B] dark:text-[#CBD5E1] whitespace-pre-wrap">
                  {selectedLead.message}
                </p>
              </div>
            ) : null}

            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
              <h4 className="text-sm font-bold flex items-center gap-1.5">
                <MessageSquarePlus className="w-4 h-4 text-[#217B3F]" />
                <span>Internal Follow-up Notes ({selectedLead.notes?.length || 0})</span>
              </h4>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add call summary or site survey note..."
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  className={`${inputClass} flex-1`}
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-lg bg-[#217B3F] text-white text-xs font-semibold cursor-pointer"
                >
                  Save Note
                </button>
              </form>
              <div className="space-y-2">
                {(selectedLead.notes || [])
                  .slice()
                  .reverse()
                  .map((n, i) => (
                    <div
                      key={n._id || i}
                      className="p-3 rounded-lg bg-slate-50 dark:bg-[#1F2937] text-xs space-y-1"
                    >
                      <p>{n.text}</p>
                      <p className="text-[10px] text-[#64748B] dark:text-slate-400">
                        {n.author} · {new Date(n.createdAt).toLocaleString()}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Create Lead Modal */}
      {createOpen ? (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-white dark:bg-[#263244] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Add Manual Lead</h3>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateLead} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Full Name *"
                  value={newLead.name}
                  onChange={(e) => setNewLead({ ...newLead, name: e.target.value })}
                  className={`${inputClass} w-full`}
                />
                <input
                  required
                  placeholder="Mobile Number *"
                  value={newLead.phone}
                  onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })}
                  className={`${inputClass} w-full`}
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                  className={`${inputClass} w-full`}
                />
                <input
                  placeholder="City"
                  value={newLead.city}
                  onChange={(e) => setNewLead({ ...newLead, city: e.target.value })}
                  className={`${inputClass} w-full`}
                />
                <select
                  value={newLead.customerCategory}
                  onChange={(e) => setNewLead({ ...newLead, customerCategory: e.target.value })}
                  className={`${inputClass} w-full`}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  placeholder="Monthly Bill (INR)"
                  type="number"
                  value={newLead.monthlyElectricityBill}
                  onChange={(e) =>
                    setNewLead({ ...newLead, monthlyElectricityBill: e.target.value })
                  }
                  className={`${inputClass} w-full`}
                />
              </div>
              <input
                placeholder="Interested Solution"
                value={newLead.interestedSolution}
                onChange={(e) => setNewLead({ ...newLead, interestedSolution: e.target.value })}
                className={`${inputClass} w-full`}
              />
              <textarea
                rows={3}
                placeholder="Requirement notes..."
                value={newLead.message}
                onChange={(e) => setNewLead({ ...newLead, message: e.target.value })}
                className={`${inputClass} w-full`}
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#FBD40B] text-[#111827] font-bold hover:bg-[#E5BE00] cursor-pointer"
              >
                Create Lead
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
