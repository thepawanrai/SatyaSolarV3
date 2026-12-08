import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  Calculator,
  Gift,
  Handshake,
  Mail,
  RefreshCw,
  Users,
  Wrench,
} from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import type { AdminSectionId } from './AdminLayout';

interface DashboardData {
  dbConnected: boolean;
  metrics: {
    totalLeads: number;
    newLeads: number;
    contactEnquiries: number;
    calculatorSubmissions: number;
    serviceRequests: number;
    referralApplications: number;
    channelPartnerApplications: number;
    jobApplications: number;
    newsletterSubscribers: number;
  };
  leadStatusOverview: Array<{ status: string; count: number }>;
  monthlyEnquiries: Array<{ label: string; count: number }>;
  recentEnquiries: Array<{
    _id: string;
    name: string;
    phone: string;
    city: string;
    customerCategory: string;
    status: string;
    createdAt: string;
  }>;
  recentServiceRequests: Array<{
    _id: string;
    requestId: string;
    name: string;
    issueCategory: string;
    status: string;
    createdAt: string;
  }>;
}

export function AdminOverviewView({
  onNavigate,
}: {
  onNavigate: (section: AdminSectionId) => void;
}) {
  const { authFetch } = useAdminAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const res = await authFetch('/api/v1/admin/dashboard');
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading && !data) {
    return (
      <div className="p-10 text-center text-sm text-[#64748B] dark:text-[#CBD5E1]">
        Loading live database metrics...
      </div>
    );
  }

  const metrics = data?.metrics || {
    totalLeads: 0,
    newLeads: 0,
    contactEnquiries: 0,
    calculatorSubmissions: 0,
    serviceRequests: 0,
    referralApplications: 0,
    channelPartnerApplications: 0,
    jobApplications: 0,
    newsletterSubscribers: 0,
  };

  const kpiCards: Array<{
    label: string;
    value: number;
    target: AdminSectionId;
    icon: typeof Users;
    accent: string;
  }> = [
    { label: 'Total Leads', value: metrics.totalLeads, target: 'leads', icon: Users, accent: 'text-[#217B3F]' },
    { label: 'New Leads', value: metrics.newLeads, target: 'leads', icon: Users, accent: 'text-[#E5BE00]' },
    {
      label: 'Contact Enquiries',
      value: metrics.contactEnquiries,
      target: 'contact-enquiries',
      icon: Mail,
      accent: 'text-[#217B3F]',
    },
    {
      label: 'Calculator Leads',
      value: metrics.calculatorSubmissions,
      target: 'calculator-leads',
      icon: Calculator,
      accent: 'text-[#E5BE00]',
    },
    {
      label: 'Service Requests',
      value: metrics.serviceRequests,
      target: 'service-requests',
      icon: Wrench,
      accent: 'text-[#217B3F]',
    },
    {
      label: 'Referrals',
      value: metrics.referralApplications,
      target: 'referrals',
      icon: Gift,
      accent: 'text-[#E5BE00]',
    },
    {
      label: 'Channel Partners',
      value: metrics.channelPartnerApplications,
      target: 'channel-partners',
      icon: Handshake,
      accent: 'text-[#217B3F]',
    },
    {
      label: 'Job Applications',
      value: metrics.jobApplications,
      target: 'job-applications',
      icon: Briefcase,
      accent: 'text-[#E5BE00]',
    },
    {
      label: 'Newsletter Subscribers',
      value: metrics.newsletterSubscribers,
      target: 'newsletter',
      icon: Mail,
      accent: 'text-[#217B3F]',
    },
  ];

  const maxStatus = Math.max(1, ...(data?.leadStatusOverview || []).map((s) => s.count));
  const maxMonthly = Math.max(1, ...(data?.monthlyEnquiries || []).map((m) => m.count));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
            Operations & CRM Overview
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
            Real-time counts aggregated directly from MongoDB collections.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadDashboard()}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold hover:border-[#FBD40B] cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      {data && !data.dbConnected ? (
        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 dark:text-amber-100">
            <strong>MongoDB Disconnected:</strong> Configure <code className="font-mono-tabular">MONGODB_URI</code> to record and manage live business submissions. Zero-filled metrics below reflect an unconfigured database.
          </div>
        </div>
      ) : null}

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.target)}
              className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 text-left hover:border-[#FBD40B] transition-colors cursor-pointer flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#64748B] dark:text-[#CBD5E1]">
                  {card.label}
                </p>
                <p className="mt-1 font-mono-tabular text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  {card.value}
                </p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-[#1F2937] flex items-center justify-center">
                <Icon className={`w-5 h-5 ${card.accent}`} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-4">
          <h3 className="text-base font-bold">Lead Pipeline Breakdown</h3>
          {data?.leadStatusOverview && data.leadStatusOverview.length > 0 ? (
            <div className="space-y-3">
              {data.leadStatusOverview.map((row) => (
                <div key={row.status} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{row.status}</span>
                    <span className="font-mono-tabular">{row.count}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-100 dark:bg-[#1F2937] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#217B3F] dark:bg-[#63A838]"
                      style={{ width: `${Math.round((row.count / maxStatus) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
              Pipeline breakdown will populate once leads are recorded in MongoDB.
            </p>
          )}
        </div>

        <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-4">
          <h3 className="text-base font-bold">Monthly Enquiry Trend</h3>
          {data?.monthlyEnquiries && data.monthlyEnquiries.length > 0 ? (
            <div className="h-44 flex items-end gap-2 pt-4">
              {data.monthlyEnquiries.map((m) => (
                <div key={m.label} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className="text-[11px] font-mono-tabular font-bold">{m.count}</span>
                  <div className="w-full bg-slate-100 dark:bg-[#1F2937] rounded-t-md h-28 flex items-end">
                    <div
                      className="w-full bg-[#FBD40B] rounded-t-md"
                      style={{ height: `${Math.max(8, Math.round((m.count / maxMonthly) * 100))}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-[#64748B] dark:text-[#CBD5E1] truncate max-w-full">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
              Monthly chart will appear automatically as new enquiries are captured.
            </p>
          )}
        </div>
      </div>

      {/* Recent Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold">Recent Leads</h3>
            <button
              type="button"
              onClick={() => onNavigate('leads')}
              className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
            >
              View All Leads
            </button>
          </div>
          {data?.recentEnquiries && data.recentEnquiries.length > 0 ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {data.recentEnquiries.map((lead) => (
                <div key={lead._id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-[#164059] dark:text-white">{lead.name}</p>
                    <p className="text-[#64748B] dark:text-[#CBD5E1]">
                      {lead.phone} · {lead.city} · {lead.customerCategory}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#1F2937] text-[#164059] dark:text-[#FBD40B] font-semibold">
                    {lead.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">No leads recorded yet.</p>
          )}
        </div>

        <div className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold">Recent Service Requests</h3>
            <button
              type="button"
              onClick={() => onNavigate('service-requests')}
              className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
            >
              Manage Service Requests
            </button>
          </div>
          {data?.recentServiceRequests && data.recentServiceRequests.length > 0 ? (
            <div className="divide-y divide-slate-100 dark:divide-slate-700">
              {data.recentServiceRequests.map((req) => (
                <div key={req._id} className="py-2.5 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold font-mono-tabular text-[#164059] dark:text-white">
                      {req.requestId} - {req.name}
                    </p>
                    <p className="text-[#64748B] dark:text-[#CBD5E1]">{req.issueCategory}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#EAF5EE] dark:bg-[#1F2937] text-[#217B3F] dark:text-[#63A838] font-semibold">
                    {req.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">No service requests logged yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
