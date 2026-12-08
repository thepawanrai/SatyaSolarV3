import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  Briefcase,
  Calculator,
  Contact,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  Gift,
  Globe,
  Handshake,
  HelpCircle,
  Image as ImageIcon,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  Moon,
  Newspaper,
  Scale,
  SearchCheck,
  Settings,
  Share2,
  Shield,
  Sun,
  Ticket,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

export type AdminSectionId =
  | 'dashboard'
  | 'leads'
  | 'contact-enquiries'
  | 'calculator-leads'
  | 'service-requests'
  | 'blogs'
  | 'blog-categories'
  | 'pages'
  | 'portfolio'
  | 'testimonials'
  | 'gallery'
  | 'faqs'
  | 'help-articles'
  | 'careers'
  | 'job-applications'
  | 'channel-partners'
  | 'referrals'
  | 'partners'
  | 'warranty-content'
  | 'legal-content'
  | 'seo-management'
  | 'website-settings'
  | 'calculator-settings'
  | 'social-settings'
  | 'contact-settings'
  | 'admin-users'
  | 'support-tickets'
  | 'media-awards'
  | 'newsletter';

export interface AdminNavGroup {
  group: string;
  items: { id: AdminSectionId; label: string; icon: React.ComponentType<{ className?: string }> }[];
}

export const ADMIN_NAV_GROUPS: AdminNavGroup[] = [
  {
    group: 'CRM & Intake',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'leads', label: 'Leads', icon: Users },
      { id: 'contact-enquiries', label: 'Contact Enquiries', icon: Mail },
      { id: 'calculator-leads', label: 'Calculator Leads', icon: Calculator },
      { id: 'service-requests', label: 'Service Requests', icon: Wrench },
      { id: 'support-tickets', label: 'Support Tickets', icon: Ticket },
    ],
  },
  {
    group: 'Content & Proof',
    items: [
      { id: 'blogs', label: 'Blog Management', icon: Newspaper },
      { id: 'blog-categories', label: 'Blog Categories', icon: BookOpen },
      { id: 'pages', label: 'Page Management', icon: FileText },
      { id: 'portfolio', label: 'Portfolio', icon: FolderKanban },
      { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
      { id: 'gallery', label: 'Gallery', icon: ImageIcon },
      { id: 'media-awards', label: 'Media & Awards', icon: Award },
      { id: 'faqs', label: 'FAQs', icon: HelpCircle },
      { id: 'help-articles', label: 'Help Center', icon: LifeBuoy },
    ],
  },
  {
    group: 'Growth & Ecosystem',
    items: [
      { id: 'careers', label: 'Careers', icon: Briefcase },
      { id: 'job-applications', label: 'Job Applications', icon: FileSpreadsheet },
      { id: 'channel-partners', label: 'Channel Partners', icon: Handshake },
      { id: 'referrals', label: 'Referral Management', icon: Gift },
      { id: 'partners', label: 'Partners', icon: Globe },
      { id: 'newsletter', label: 'Newsletter', icon: Mail },
    ],
  },
  {
    group: 'Compliance, SEO & Settings',
    items: [
      { id: 'warranty-content', label: 'Warranty Content', icon: FileCheck2 },
      { id: 'legal-content', label: 'Legal Content', icon: Scale },
      { id: 'seo-management', label: 'SEO Management', icon: SearchCheck },
      { id: 'website-settings', label: 'Website Settings', icon: Settings },
      { id: 'calculator-settings', label: 'Calculator Settings', icon: Calculator },
      { id: 'social-settings', label: 'Social Media Settings', icon: Share2 },
      { id: 'contact-settings', label: 'Contact Settings', icon: Contact },
      { id: 'admin-users', label: 'Admin Users', icon: Shield },
    ],
  },
];

interface AdminLayoutProps {
  activeSection: AdminSectionId;
  onSelectSection: (id: AdminSectionId) => void;
  children: React.ReactNode;
}

export function AdminLayout({ activeSection, onSelectSection, children }: AdminLayoutProps) {
  const { user, logout, authFetch } = useAdminAuth();
  const { settings } = useSiteSettings();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [pwdModal, setPwdModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwdStatus, setPwdStatus] = useState('');

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdStatus('');
    const res = await authFetch('/api/v1/admin/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setPwdStatus(data.message || 'Password update failed.');
      return;
    }
    setPwdStatus('Password updated successfully.');
    setCurrentPassword('');
    setNewPassword('');
  };

  const activeItemLabel =
    ADMIN_NAV_GROUPS.flatMap((g) => g.items).find((i) => i.id === activeSection)?.label || 'Dashboard';

  const sidebarContent = (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div>
          <p className="font-display font-extrabold text-base text-[#164059] dark:text-[#F9FAFB]">
            {settings.brandName}
          </p>
          <p className="text-[11px] font-semibold text-[#217B3F] dark:text-[#63A838]">
            Admin Console
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-5" aria-label="Admin navigation">
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.group}>
            <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400">
              {group.group}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectSection(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-100 dark:bg-[#263244] text-[#164059] dark:text-[#FBD40B] border border-[#FBD40B]/70'
                        : 'text-[#64748B] dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-[#1F2937] hover:text-[#164059] dark:hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-[#E5BE00] dark:text-[#FBD40B]' : 'text-[#217B3F] dark:text-[#63A838]'
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
        <div className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#1F2937]">
          <p className="font-bold text-[#164059] dark:text-[#F9FAFB] truncate">{user?.name}</p>
          <p className="text-[11px] text-[#64748B] dark:text-slate-400 truncate">{user?.email}</p>
          <p className="text-[10px] uppercase font-bold text-[#217B3F] dark:text-[#63A838] mt-0.5">
            Role: {user?.role}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPwdModal(true)}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[#164059] dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-[#1F2937] font-semibold cursor-pointer"
        >
          <KeyRound className="w-4 h-4" />
          <span>Change Password</span>
        </button>
        <button
          type="button"
          onClick={() => void logout()}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 font-semibold cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white dark:bg-[#111827] text-[#164059] dark:text-[#F9FAFB] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-[#111827] h-full shadow-2xl z-10">
            {sidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-700"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] truncate">
              {activeItemLabel}
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:border-[#FBD40B] cursor-pointer"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-[#FBD40B]" />}
            </button>
            <Link
              to="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#EAF5EE] dark:bg-[#1F2937] text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:opacity-90"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Password Change Modal */}
      {pwdModal ? (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white dark:bg-[#263244] rounded-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Change Admin Password</h2>
              <button
                type="button"
                onClick={() => {
                  setPwdModal(false);
                  setPwdStatus('');
                }}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {pwdStatus ? (
              <p className="p-3 rounded-lg bg-slate-100 dark:bg-[#1F2937] text-xs font-medium">
                {pwdStatus}
              </p>
            ) : null}
            <form onSubmit={handlePasswordChange} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">New Password (min 8 chars)</label>
                <input
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3 py-2 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#FBD40B] text-[#111827] font-bold text-sm hover:bg-[#E5BE00] cursor-pointer"
              >
                Update Password
              </button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
