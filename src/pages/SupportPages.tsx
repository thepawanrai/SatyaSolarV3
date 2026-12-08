import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck2,
  Gift,
  Handshake,
  HelpCircle,
  Home,
  Layers,
  LifeBuoy,
  Mail,
  MapPin,
  MessageSquarePlus,
  PhoneCall,
  Search,
  ShieldCheck,
  Sun,
  Ticket,
  TrendingUp,
  Upload,
  UserPlus,
  Users,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { GENERAL_FAQS } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { trackConversionEvent } from '../utils/analytics';
import { isValidTenDigitPhone, submitToWeb3Forms } from '../utils/web3forms';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { PrimaryButton } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';

const inputClass =
  'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 py-2.5 text-sm text-[#164059] dark:text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#FBD40B]';
const labelClass = 'block text-xs font-semibold text-[#164059] dark:text-[#CBD5E1] mb-1.5';

export function MaintenanceSupportPage() {
  // Service Request Form
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [systemType, setSystemType] = useState('On-Grid');
  const [issueCategory, setIssueCategory] = useState('Inverter Alert / Fault');
  const [description, setDescription] = useState('');
  const [callbackTime, setCallbackTime] = useState('');
  const [photos, setPhotos] = useState<FileList | null>(null);
  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message: string;
    requestId?: string;
  }>({ status: 'idle', message: '' });

  // Customer Tracking
  const [trackId, setTrackId] = useState('');
  const [trackLast4, setTrackLast4] = useState('');
  const [trackResult, setTrackResult] = useState<{
    loading: boolean;
    error: string;
    data: {
      requestId: string;
      systemType: string;
      issueCategory: string;
      status: string;
      assignedTechnician: string;
      updatedAt: string;
    } | null;
  }>({ loading: false, error: '', data: null });

  const handleSubmitRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !isValidTenDigitPhone(mobile) || !address.trim() || !description.trim()) {
      setSubmitState({
        status: 'error',
        message: 'Please complete your name, valid 10-digit mobile number, address, and issue description.',
      });
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('mobile', mobile);
      formData.append('email', email);
      formData.append('installationAddress', address);
      formData.append('systemType', systemType);
      formData.append('issueCategory', issueCategory);
      formData.append('description', description);
      formData.append('preferredCallbackTime', callbackTime);
      const photoNames = photos ? Array.from(photos).slice(0, 3).map((f) => f.name) : [];
      if (photos) {
        Array.from(photos).slice(0, 3).forEach((file) => formData.append('photos', file));
      }

      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name,
          email: email || undefined,
          phone: mobile,
          systemType,
          issueCategory,
          installationAddress: address,
          preferredCallbackTime: callbackTime || undefined,
          subject: `Maintenance Request - ${issueCategory} (${name.trim()})`,
          message: [
            `Issue Category: ${issueCategory}`,
            `System Type: ${systemType}`,
            `Mobile: ${mobile.trim()}`,
            `Address: ${address.trim()}`,
            callbackTime.trim() ? `Preferred Callback: ${callbackTime.trim()}` : '',
            photoNames.length > 0 ? `Attached Photos: ${photoNames.join(', ')}` : '',
            `Description: ${description.trim()}`,
          ]
            .filter(Boolean)
            .join('\n'),
        }),
        fetch('/api/v1/services/requests', {
          method: 'POST',
          body: formData,
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return {
              ok: Boolean(res.ok && d.ok),
              message: d.message as string | undefined,
              requestId: d.requestId as string | undefined,
            };
          })
          .catch(() => ({ ok: false, message: undefined, requestId: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setSubmitState({
          status: 'error',
          message: web3Result.message || dbResult.message || 'Unable to submit service request.',
        });
        return;
      }

      const referenceId =
        dbResult.requestId || `SR-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

      setSubmitState({
        status: 'success',
        message:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : `Service request ${referenceId} submitted successfully. Our maintenance desk will reach out shortly.`,
        requestId: referenceId,
      });
      setName('');
      setMobile('');
      setEmail('');
      setAddress('');
      setDescription('');
      setPhotos(null);
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Network error. Please call +91 9889285285 for urgent maintenance.',
      });
    }
  };

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackResult({ loading: true, error: '', data: null });
    try {
      const res = await fetch(
        `/api/v1/services/requests/track/${encodeURIComponent(trackId.trim())}?phoneLast4=${encodeURIComponent(trackLast4.trim())}`,
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setTrackResult({
          loading: false,
          error: data.message || 'Request not found.',
          data: null,
        });
        return;
      }
      setTrackResult({ loading: false, error: '', data: data.request });
    } catch {
      setTrackResult({
        loading: false,
        error: 'Unable to check status right now.',
        data: null,
      });
    }
  };

  return (
    <>
      <SeoMeta
        title="Solar Maintenance & Support in Lucknow"
        description="Log a solar maintenance or repair service request with photo uploads and track service progress by Request ID."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Maintenance & Support' }]}
        kicker="Lifecycle Care & Tracking"
        title="Maintenance & Support"
        subtitle="Submit a solar service request with diagnostic photos or track an existing ticket using your Service Request ID."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Submit Service Request */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-4">
              <Wrench className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                Log a Maintenance / Repair Request
              </h2>
            </div>

            {submitState.status === 'success' ? (
              <div className="p-6 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/30 space-y-2">
                <div className="flex items-center gap-2 font-bold text-[#217B3F] dark:text-[#63A838]">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Request Logged: {submitState.requestId}</span>
                </div>
                <p className="text-sm text-[#164059] dark:text-[#CBD5E1]">{submitState.message}</p>
                <button
                  type="button"
                  onClick={() => setSubmitState({ status: 'idle', message: '' })}
                  className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
                >
                  Log another service request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitRequest} className="space-y-4">
                {submitState.status === 'error' ? (
                  <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                    {submitState.message}
                  </p>
                ) : null}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sr-name" className={labelClass}>
                      Full Name *
                    </label>
                    <input
                      id="sr-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="sr-mobile" className={labelClass}>
                      Mobile Number *
                    </label>
                    <input
                      id="sr-mobile"
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sr-email" className={labelClass}>
                      Email Address
                    </label>
                    <input
                      id="sr-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="sr-callback" className={labelClass}>
                      Preferred Callback Time
                    </label>
                    <input
                      id="sr-callback"
                      type="text"
                      placeholder="e.g. 10:00 AM – 1:00 PM"
                      value={callbackTime}
                      onChange={(e) => setCallbackTime(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sr-address" className={labelClass}>
                    Installation Address *
                  </label>
                  <input
                    id="sr-address"
                    type="text"
                    required
                    placeholder="Locality, City (e.g. Gomti Nagar, Lucknow)"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sr-type" className={labelClass}>
                      System Type
                    </label>
                    <select
                      id="sr-type"
                      value={systemType}
                      onChange={(e) => setSystemType(e.target.value)}
                      className={inputClass}
                    >
                      <option value="On-Grid">On-Grid</option>
                      <option value="Off-Grid">Off-Grid</option>
                      <option value="Hybrid">Hybrid</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="sr-issue" className={labelClass}>
                      Issue Category *
                    </label>
                    <select
                      id="sr-issue"
                      value={issueCategory}
                      onChange={(e) => setIssueCategory(e.target.value)}
                      className={inputClass}
                    >
                      <option value="Inverter Alert / Fault">Inverter Alert / Fault</option>
                      <option value="Low Energy Generation">Low Energy Generation</option>
                      <option value="Preventive Inspection & Cleaning">
                        Preventive Inspection & Cleaning
                      </option>
                      <option value="Battery Backup Issue">Battery Backup Issue</option>
                      <option value="Wiring / Earthing / Net Meter">
                        Wiring / Earthing / Net Meter
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="sr-desc" className={labelClass}>
                    Issue Description *
                  </label>
                  <textarea
                    id="sr-desc"
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe inverter codes, symptoms, or maintenance needs."
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="sr-photos" className={labelClass}>
                    Upload Diagnostic Photos (JPG/PNG/WebP, max 3 files)
                  </label>
                  <input
                    id="sr-photos"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={(e) => setPhotos(e.target.files)}
                    className="block w-full text-xs text-[#64748B] dark:text-[#CBD5E1] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#EAF5EE] file:text-[#217B3F] cursor-pointer"
                  />
                </div>

                <PrimaryButton
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                >
                  {submitState.status === 'submitting'
                    ? 'Submitting Request...'
                    : 'Submit Service Request'}
                </PrimaryButton>
              </form>
            )}
          </div>

          {/* Customer Request Tracking */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-[#FBD40B]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Track Your Service Request
                </h2>
              </div>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Enter your Service Request ID (e.g. <code className="font-mono-tabular">SR-1234-AB12</code>) and the last 4 digits of your mobile number.
              </p>

              <form onSubmit={handleTrack} className="space-y-3">
                <div>
                  <label htmlFor="track-id" className={labelClass}>
                    Service Request ID
                  </label>
                  <input
                    id="track-id"
                    type="text"
                    required
                    placeholder="SR-XXXX-XXXXXX"
                    value={trackId}
                    onChange={(e) => setTrackId(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="track-digits" className={labelClass}>
                    Last 4 Digits of Registered Mobile
                  </label>
                  <input
                    id="track-digits"
                    type="text"
                    required
                    maxLength={4}
                    placeholder="e.g. 5285"
                    value={trackLast4}
                    onChange={(e) => setTrackLast4(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <PrimaryButton type="submit" disabled={trackResult.loading} className="w-full">
                  {trackResult.loading ? 'Checking...' : 'Check Request Status'}
                </PrimaryButton>
              </form>

              {trackResult.error ? (
                <p className="text-xs text-red-600 dark:text-red-300">{trackResult.error}</p>
              ) : null}

              {trackResult.data ? (
                <div className="p-4 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 space-y-1.5 text-sm">
                  <p className="font-bold text-[#164059] dark:text-white">
                    {trackResult.data.requestId} - {trackResult.data.status}
                  </p>
                  <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                    System: {trackResult.data.systemType} · {trackResult.data.issueCategory}
                  </p>
                  <p className="text-xs text-[#217B3F] dark:text-[#63A838] font-semibold">
                    Technician: {trackResult.data.assignedTechnician}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

interface CareerOpening {
  _id: string;
  title: string;
  slug: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  description: string;
  requirements: string[];
}

const DEFAULT_CAREER_OPENINGS: CareerOpening[] = [
  {
    _id: 'default-bde',
    title: 'Business Development Executive',
    slug: 'business-development-executive',
    department: 'Sales & Growth',
    location: 'Lucknow & Nearby Districts, UP',
    employmentType: 'Full-Time',
    experience: '1–3 Years (Freshers with strong communication welcome)',
    description:
      'Drive residential and commercial rooftop solar inquiries across Lucknow. Educate homeowners and business owners on PM Surya Ghar subsidy slabs, EMI plans, and electricity bill savings to convert site surveys into installations.',
    requirements: [
      'Strong consultative communication in Hindi & English',
      'Lead follow-up via field visits, WhatsApp, and phone calls',
      'Two-wheeler with valid licence preferred for Lucknow client meetings',
    ],
  },
  {
    _id: 'default-rm',
    title: 'Relationship Manager',
    slug: 'relationship-manager',
    department: 'Client Relations & Onboarding',
    location: 'Vibhuti Khand, Gomti Nagar, Lucknow',
    employmentType: 'Full-Time',
    experience: '1–4 Years',
    description:
      'Serve as the dedicated single point of contact for booked solar customers—coordinating PM Surya Ghar portal filings, JanSamarth bank loan documentation, UPPCL / MVVNL net-metering updates, and post-installation referrals.',
    requirements: [
      'Organized documentation & milestone coordination skills',
      'Empathetic phone and in-office customer handling',
      'Prior experience in solar, banking, finance, or real estate client care is a plus',
    ],
  },
  {
    _id: 'default-fo',
    title: 'Field Officer',
    slug: 'field-officer',
    department: 'Site Survey & Field Operations',
    location: 'Lucknow, Barabanki & Adjacent Districts',
    employmentType: 'Full-Time',
    experience: '1–3 Years',
    description:
      'Perform on-site rooftop feasibility surveys, roof shadow measurements, earthing/electrical load inspections, material delivery verification, and DISCOM net-meter inspection coordination alongside our installation crews.',
    requirements: [
      'ITI / Diploma / Graduate in Electrical, Civil, or technical stream preferred',
      'Comfortable inspecting rooftops and recording accurate site measurements',
      'Own two-wheeler with valid driving licence for daily field travel',
    ],
  },
];

const CAREER_BENEFITS = [
  {
    icon: TrendingUp,
    title: 'High-Growth Solar Industry',
    desc: 'Build long-term experience in India’s rapidly expanding residential PM Surya Ghar and C&I solar sector.',
  },
  {
    icon: Briefcase,
    title: 'Structured Technical Training',
    desc: 'Hands-on orientation on solar kW sizing, subsidy rules, DISCOM net metering, and consultative customer guidance.',
  },
  {
    icon: Gift,
    title: 'Fixed Pay + Performance Incentives',
    desc: 'Competitive base salary paired with transparent monthly incentives for field milestones and closures.',
  },
  {
    icon: Users,
    title: 'Supportive Lucknow Team',
    desc: 'Work directly with engineers, project coordinators, and leadership from our Vibhuti Khand office.',
  },
];

const HIRING_PROCESS = [
  {
    step: '01',
    title: 'Submit Your Application',
    desc: 'Pick your preferred opening and upload your latest resume or share your field experience.',
  },
  {
    step: '02',
    title: 'Shortlisting & Phone Screening',
    desc: 'Our Lucknow HR and operations lead connects within 2–3 working days for an introductory discussion.',
  },
  {
    step: '03',
    title: 'In-Person Interview & Onboarding',
    desc: 'Meet our team at Parsvnath Plaza, Vibhuti Khand for role alignment and start your solar career.',
  },
];

export function CareersPage() {
  const [cmsJobs, setCmsJobs] = useState<CareerOpening[]>([]);
  const [selectedJob, setSelectedJob] = useState<{ _id?: string; title: string }>({
    _id: DEFAULT_CAREER_OPENINGS[0]._id,
    title: DEFAULT_CAREER_OPENINGS[0].title,
  });
  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lucknow');
  const [experienceYears, setExperienceYears] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [resume, setResume] = useState<File | null>(null);
  const [state, setState] = useState<{ status: 'idle' | 'submitting' | 'success' | 'error'; msg: string }>({
    status: 'idle',
    msg: '',
  });

  useEffect(() => {
    fetch('/api/v1/careers')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setCmsJobs(d.items);
      })
      .catch(() => {});
  }, []);

  // Merge CMS-published openings with our core active openings without duplicates
  const jobs: CareerOpening[] = [
    ...cmsJobs,
    ...DEFAULT_CAREER_OPENINGS.filter(
      (def) => !cmsJobs.some((c) => c.title.toLowerCase() === def.title.toLowerCase()),
    ),
  ];

  const handleSelectRole = (job: CareerOpening) => {
    setSelectedJob({ _id: job._id, title: job.title });
    const formEl = document.getElementById('career-application-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (applicantName.trim().length < 2 || !email.trim() || !isValidTenDigitPhone(phone)) {
      setState({ status: 'error', msg: 'Please provide your name, email address, and valid 10-digit mobile number.' });
      return;
    }

    setState({ status: 'submitting', msg: '' });
    try {
      const fd = new FormData();
      if (selectedJob._id && !selectedJob._id.startsWith('default-')) {
        fd.append('careerId', selectedJob._id);
      }
      fd.append('jobTitle', selectedJob.title);
      fd.append('applicantName', applicantName);
      fd.append('email', email);
      fd.append('phone', phone);
      fd.append('city', city);
      fd.append('experienceYears', experienceYears);
      fd.append('coverNote', coverNote);
      if (resume) fd.append('resume', resume);

      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: applicantName,
          email,
          phone,
          city,
          jobTitle: selectedJob.title,
          experienceYears: experienceYears || undefined,
          resumeFilename: resume?.name || undefined,
          subject: `Job Application (${selectedJob.title}) - ${applicantName.trim()}`,
          message: [
            `Role Applied: ${selectedJob.title}`,
            `Applicant: ${applicantName.trim()}`,
            `Mobile: ${phone.trim()}`,
            `Email: ${email.trim()}`,
            `City: ${city.trim() || 'Lucknow'}`,
            experienceYears.trim() ? `Experience: ${experienceYears.trim()}` : '',
            resume ? `Resume File Selected: ${resume.name}` : '',
            coverNote.trim() ? `Cover Note: ${coverNote.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        }),
        fetch('/api/v1/careers/apply', { method: 'POST', body: fd })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setState({ status: 'error', msg: web3Result.message || dbResult.message || 'Submission failed.' });
        return;
      }

      setState({
        status: 'success',
        msg:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : 'Thank you! Your job application has been submitted to Satya Solar Solution.',
      });
      setApplicantName('');
      setEmail('');
      setPhone('');
      setExperienceYears('');
      setCoverNote('');
      setResume(null);
    } catch {
      setState({ status: 'error', msg: 'Unable to submit application right now.' });
    }
  };

  return (
    <>
      <SeoMeta
        title="Careers & Hiring - Satya Solar Solution Lucknow"
        description="We are hiring Business Development Executives, Relationship Managers, and Field Officers in Lucknow & Uttar Pradesh. Apply online with Satya Solar Solution."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Careers / Hiring' }]}
        kicker="Join Our Team"
        title="Careers at Satya Solar Solution"
        subtitle="Explore active openings in Business Development, Client Relations, and Field Operations across Lucknow & Uttar Pradesh."
      />

      {/* Section 1: Why Work With Us */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2.5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#164059] dark:text-[#F9FAFB]">
              Grow Your Career in Uttar Pradesh’s Clean Energy Sector
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              We are expanding our Lucknow and regional teams to bring dependable rooftop solar
              solutions to more homes and businesses. If you enjoy meeting people, solving real
              energy needs, and taking pride in clean field execution, we would love to hear from
              you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAREER_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Section 2: Current Openings + Application Form */}
          <div className="pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Current Openings ({jobs.length})
                </h2>
                <span className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#FBD40B]">
                  Actively Hiring · Lucknow
                </span>
              </div>

              <div className="space-y-4">
                {jobs.map((job) => {
                  const isSelected = selectedJob.title === job.title;
                  return (
                    <article
                      key={job._id}
                      className={`p-6 rounded-2xl border transition-colors space-y-3 ${
                        isSelected
                          ? 'bg-[#EAF5EE]/60 dark:bg-[#1F2937] border-[#217B3F] dark:border-[#FBD40B]'
                          : 'bg-white dark:bg-[#1F2937] border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                            {job.department} · {job.employmentType}
                          </p>
                          <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB] mt-0.5">
                            {job.title}
                          </h3>
                          <p className="text-xs text-[#64748B] dark:text-[#CBD5E1] mt-0.5">
                            {job.location} {job.experience ? `· ${job.experience}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSelectRole(job)}
                          className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[#102F42] dark:bg-[#FBD40B] text-white dark:text-[#102F42]'
                              : 'bg-[#FBD40B] hover:bg-[#E5BE00] text-[#111827]'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Apply Now'}
                        </button>
                      </div>

                      <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                        {job.description}
                      </p>

                      {Array.isArray(job.requirements) && job.requirements.length > 0 ? (
                        <ul className="pt-2 border-t border-slate-200/70 dark:border-slate-700/70 space-y-1.5">
                          {job.requirements.map((req) => (
                            <li
                              key={req}
                              className="flex items-start gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]"
                            >
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </div>

            <div
              id="career-application-form"
              className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700"
            >
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB] mb-1">
                Apply: {selectedJob.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1] mb-5">
                Fill in your contact information and attach your PDF or Word resume (up to 5 MB).
              </p>

              {state.status === 'success' ? (
                <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#263244] border border-[#217B3F]/25 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[#217B3F] dark:text-[#63A838] font-semibold">
                      {state.msg}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setState({ status: 'idle', msg: '' })}
                    className="text-xs font-bold text-[#164059] dark:text-[#FBD40B] hover:underline cursor-pointer"
                  >
                    Submit another application →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  {state.status === 'error' ? (
                    <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                      {state.msg}
                    </p>
                  ) : null}

                  <div>
                    <label htmlFor="job-role" className={labelClass}>
                      Position Applying For *
                    </label>
                    <select
                      id="job-role"
                      value={selectedJob.title}
                      onChange={(e) => {
                        const match = jobs.find((j) => j.title === e.target.value);
                        setSelectedJob({ _id: match?._id, title: e.target.value });
                      }}
                      className={inputClass}
                    >
                      {jobs.map((j) => (
                        <option key={j._id} value={j.title}>
                          {j.title}
                        </option>
                      ))}
                      <option value="General Application">General Application</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="job-name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="job-name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="job-phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="job-phone"
                        type="tel"
                        required
                        placeholder="10-digit mobile"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="job-email" className={labelClass}>
                        Email Address *
                      </label>
                      <input
                        id="job-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="job-exp" className={labelClass}>
                        Experience (Years)
                      </label>
                      <input
                        id="job-exp"
                        type="text"
                        placeholder="e.g. 2 years / Fresher"
                        value={experienceYears}
                        onChange={(e) => setExperienceYears(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="job-city" className={labelClass}>
                      Current City
                    </label>
                    <input
                      id="job-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="job-resume" className={labelClass}>
                      Resume Upload (PDF, DOC, DOCX)
                    </label>
                    <div className="flex items-center gap-2">
                      <Upload className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                      <input
                        id="job-resume"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setResume(e.target.files?.[0] || null)}
                        className="text-xs text-[#64748B] dark:text-[#CBD5E1]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="job-note" className={labelClass}>
                      Cover Note
                    </label>
                    <textarea
                      id="job-note"
                      rows={3}
                      placeholder="Briefly mention your sales, customer care, or field experience..."
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <PrimaryButton type="submit" disabled={state.status === 'submitting'}>
                    {state.status === 'submitting' ? 'Submitting...' : 'Submit Job Application'}
                  </PrimaryButton>
                </form>
              )}
            </div>
          </div>

          {/* Section 3: Hiring Process */}
          <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Our Hiring Process
              </h2>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Quick, transparent evaluation right here at our Lucknow office.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HIRING_PROCESS.map((step) => (
                <div
                  key={step.step}
                  className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <span className="font-mono-tabular text-xs font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
                    Step {step.step}
                  </span>
                  <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const REFERRAL_BENEFITS = [
  {
    icon: ShieldCheck,
    number: '01',
    title: 'PM Surya Ghar Subsidy Support',
    desc: 'Your friends receive full assistance with up to ₹78,000 central subsidy registration and UPPCL / MVVNL net-metering paperwork.',
  },
  {
    icon: Sun,
    number: '02',
    title: 'Free Rooftop Survey & Quotation',
    desc: 'Every referred homeowner or business gets a complimentary Lucknow site visit, shadow evaluation, and payback estimate.',
  },
  {
    icon: Layers,
    number: '03',
    title: 'Tier-1 ALMM & DCR Solar Systems',
    desc: 'Installations use trusted panels and inverters from Tata Power Solar, Waaree, Adani Solar, Luminous, UTL, and Polycab.',
  },
  {
    icon: Gift,
    number: '04',
    title: 'Tracked Referral ID & Reward',
    desc: 'Each referral receives a unique tracking ID so your reward or service benefit is processed transparently after commissioning.',
  },
];

const REFERRAL_STEPS = [
  {
    step: '01',
    title: 'Register Your Friend',
    desc: 'Enter your contact information and your friend’s details in the form to generate a unique Referral ID.',
  },
  {
    step: '02',
    title: 'Complimentary Consultation',
    desc: 'Our Lucknow solar advisor reaches out within 24 hours to understand their electricity bill and roof space.',
  },
  {
    step: '03',
    title: 'Site Survey & Installation',
    desc: 'We design, supply, and install a compliant On-Grid, Off-Grid, or Hybrid solar system tailored to their property.',
  },
  {
    step: '04',
    title: 'Commissioning & Reward',
    desc: 'Once the rooftop solar plant is commissioned and handed over, your referral reward is released cleanly.',
  },
];

const QUALIFYING_REFERRALS = [
  {
    icon: Home,
    title: 'Homeowners & Independent Houses',
    desc: 'Friends, family, and neighbours looking to slash monthly UPPCL / MVVNL household electricity bills.',
  },
  {
    icon: Building2,
    title: 'Shops, Clinics & Offices',
    desc: 'Commercial buildings, diagnostic centres, schools, and showrooms shifting daytime loads to solar.',
  },
  {
    icon: UserPlus,
    title: 'Apartment RWAs & Builders',
    desc: 'Residential societies, new constructions, and duplex communities installing common-area or rooftop plants.',
  },
  {
    icon: MapPin,
    title: 'Lucknow & Nearby UP Districts',
    desc: 'Properties across Lucknow, Barabanki, Ayodhya, Kanpur, Sitapur, Rae Bareli, and surrounding regions.',
  },
];

export function ReferAndEarnPage() {
  const { settings, getPhoneHref } = useSiteSettings();
  const [referrerName, setReferrerName] = useState('');
  const [referrerPhone, setReferrerPhone] = useState('');
  const [referrerEmail, setReferrerEmail] = useState('');
  const [friendName, setFriendName] = useState('');
  const [friendPhone, setFriendPhone] = useState('');
  const [friendCity, setFriendCity] = useState('Lucknow');
  const [notes, setNotes] = useState('');
  const [state, setState] = useState<{ status: 'idle' | 'submitting' | 'success' | 'error'; msg: string; refId?: string }>({
    status: 'idle',
    msg: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      referrerName.trim().length < 2 ||
      !isValidTenDigitPhone(referrerPhone) ||
      friendName.trim().length < 2 ||
      !isValidTenDigitPhone(friendPhone)
    ) {
      setState({ status: 'error', msg: 'Please enter valid names and 10-digit mobile numbers for both you and your friend.' });
      return;
    }

    setState({ status: 'submitting', msg: '' });
    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: referrerName,
          email: referrerEmail || undefined,
          phone: referrerPhone,
          friendName,
          friendPhone,
          friendCity,
          subject: `Solar Referral - ${referrerName.trim()} referred ${friendName.trim()}`,
          message: [
            `Referrer: ${referrerName.trim()} (${referrerPhone.trim()})`,
            referrerEmail.trim() ? `Referrer Email: ${referrerEmail.trim()}` : '',
            `Referred Friend: ${friendName.trim()} (${friendPhone.trim()})`,
            `City: ${friendCity.trim() || 'Lucknow'}`,
            notes.trim() ? `Notes: ${notes.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        }),
        fetch('/api/v1/referrals', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            referrerName,
            referrerPhone,
            referrerEmail,
            friendName,
            friendPhone,
            friendCity,
            notes,
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return {
              ok: Boolean(res.ok && d.ok),
              message: d.message as string | undefined,
              referralId: d.referralId as string | undefined,
            };
          })
          .catch(() => ({ ok: false, message: undefined, referralId: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setState({ status: 'error', msg: web3Result.message || dbResult.message || 'Could not register referral.' });
        return;
      }

      const refId =
        dbResult.referralId || `REF-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

      setState({
        status: 'success',
        msg:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : 'Thank you! Your solar referral has been submitted to our Lucknow team.',
        refId,
      });
      trackConversionEvent('referral_application');
      setReferrerName('');
      setReferrerPhone('');
      setReferrerEmail('');
      setFriendName('');
      setFriendPhone('');
      setNotes('');
    } catch {
      setState({ status: 'error', msg: 'Unable to submit referral right now.' });
    }
  };

  return (
    <>
      <SeoMeta
        title="Refer a Friend - Solar Referral Program | Satya Solar Solution"
        description="Refer friends, neighbours, and businesses in Lucknow for rooftop solar with Satya Solar Solution. Generate a tracked Referral ID and earn rewards after installation."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Refer a Friend / Refer & Earn' }]}
        kicker="Referral Program"
        title="Refer a Friend & Earn"
        subtitle={settings.referralProgram.rewardSummary}
      />

      {/* Section 1: Program Value Proposition + Referral Registration Split */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Why Refer */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#164059] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Help Your Circle Save on Electricity &amp; Get Rewarded
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {settings.referralProgram.rewardSummary ||
                    'Know someone planning to install rooftop solar in Lucknow or Uttar Pradesh? Introduce them to Satya Solar Solution—every successful referral brings them clean energy savings and unlocks rewards for you.'}
                </p>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                {REFERRAL_BENEFITS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.number} className="py-4 flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#1F2937] flex items-center justify-center text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm sm:text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                          {item.number}. {item.title}
                        </h3>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                    Referral Support · Lucknow
                  </p>
                  <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mt-0.5">
                    Want to check an existing Referral ID? Call us directly.
                  </p>
                </div>
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#102F42] hover:bg-[#164059] text-white text-xs font-bold px-4 py-2.5 min-h-[40px] whitespace-nowrap shrink-0 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#FBD40B]" aria-hidden="true" />
                  <span className="font-mono-tabular">{settings.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Registration Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Register a Solar Referral
                </h2>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  Submit your details along with your friend’s contact info to lock your referral
                  under your name.
                </p>
              </div>

              {state.status === 'success' ? (
                <div className="p-6 rounded-xl bg-[#EAF5EE] dark:bg-[#263244] border border-[#217B3F]/25 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="font-bold text-[#217B3F] dark:text-[#63A838]">
                        Referral Registered — {state.refId}
                      </p>
                      <p className="text-sm text-[#164059] dark:text-[#CBD5E1]">{state.msg}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setState({ status: 'idle', msg: '' })}
                    className="text-xs font-bold text-[#164059] dark:text-[#FBD40B] hover:underline cursor-pointer"
                  >
                    Refer another friend →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {state.status === 'error' ? (
                    <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                      {state.msg}
                    </p>
                  ) : null}

                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                      Your Details (Referrer)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="ref-your-name" className={labelClass}>
                          Your Name *
                        </label>
                        <input
                          id="ref-your-name"
                          type="text"
                          required
                          placeholder="Full name"
                          value={referrerName}
                          onChange={(e) => setReferrerName(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="ref-your-phone" className={labelClass}>
                          Your Mobile *
                        </label>
                        <input
                          id="ref-your-phone"
                          type="tel"
                          required
                          placeholder="10-digit mobile"
                          value={referrerPhone}
                          onChange={(e) => setReferrerPhone(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="ref-your-email" className={labelClass}>
                          Your Email
                        </label>
                        <input
                          id="ref-your-email"
                          type="email"
                          placeholder="Optional"
                          value={referrerEmail}
                          onChange={(e) => setReferrerEmail(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                      Friend / Contact Details
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label htmlFor="ref-friend-name" className={labelClass}>
                          Friend’s Name *
                        </label>
                        <input
                          id="ref-friend-name"
                          type="text"
                          required
                          placeholder="Full name"
                          value={friendName}
                          onChange={(e) => setFriendName(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="ref-friend-phone" className={labelClass}>
                          Friend’s Mobile *
                        </label>
                        <input
                          id="ref-friend-phone"
                          type="tel"
                          required
                          placeholder="10-digit mobile"
                          value={friendPhone}
                          onChange={(e) => setFriendPhone(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="ref-friend-city" className={labelClass}>
                          City
                        </label>
                        <input
                          id="ref-friend-city"
                          type="text"
                          placeholder="e.g. Lucknow"
                          value={friendCity}
                          onChange={(e) => setFriendCity(e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ref-notes" className={labelClass}>
                      Property Type or Notes
                    </label>
                    <textarea
                      id="ref-notes"
                      rows={3}
                      placeholder="e.g. Independent house in Gomti Nagar, looking for 3 kW on-grid solar"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <PrimaryButton type="submit" disabled={state.status === 'submitting'}>
                    {state.status === 'submitting' ? 'Registering...' : 'Register Referral'}
                  </PrimaryButton>
                </form>
              )}
            </div>
          </div>

          {/* Section 2: How Refer & Earn Works */}
          <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                How Our Referral Program Works
              </h2>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Four simple steps from introducing a contact to seeing them power up with clean
                solar energy.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {REFERRAL_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <span className="font-mono-tabular text-xs font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
                    Step {item.step}
                  </span>
                  <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Who Can You Refer? + Guidelines */}
          <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Who Can You Refer?
              </h2>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Anyone with an unshaded rooftop or high daytime electricity bill is a great fit for
                solar.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {QUALIFYING_REFERRALS.map((profile) => {
                const Icon = profile.icon;
                return (
                  <div
                    key={profile.title}
                    className="p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {profile.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {profile.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 text-xs sm:text-sm leading-relaxed text-[#164059]/90 dark:text-[#CBD5E1]">
              <strong>Referral Program Guidelines:</strong> Please share contact details only with
              your friend’s knowledge and permission. Rewards apply to new customer inquiries in
              Lucknow and Uttar Pradesh upon full system installation and commissioning. There is
              no cap on the number of friends or businesses you can refer.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const PARTNER_BENEFITS = [
  {
    icon: Layers,
    number: '01',
    title: 'Tier-1 ALMM & DCR Hardware Access',
    desc: 'Source modules, inverters, cables, and mounting structures from trusted brands including Tata Power Solar, Waaree, Adani Solar, Luminous, UTL, and Polycab at partner pricing.',
  },
  {
    icon: FileCheck2,
    number: '02',
    title: 'Engineering & Subsidy Documentation',
    desc: 'Our Lucknow technical desk assists with system sizing, roof layout drawings, PM Surya Ghar portal guidance, and UPPCL / MVVNL net-metering paperwork.',
  },
  {
    icon: ShieldCheck,
    number: '03',
    title: 'Quality Execution & Warranty Backing',
    desc: 'Deliver every rooftop and commercial plant with standardized earthing, ACDB/DCDB safety protection, and dependable manufacturer warranty coordination.',
  },
  {
    icon: TrendingUp,
    number: '04',
    title: 'Transparent Margins & Faster Turnaround',
    desc: 'Clear project commercials, predictable material dispatch from Lucknow, and dedicated coordination across residential, commercial, and agricultural leads.',
  },
];

const PARTNER_PROFILES = [
  {
    icon: Wrench,
    title: 'Electrical & EPC Contractors',
    desc: 'Licensed electrical firms and solar installers expanding residential and C&I execution capacity across UP districts.',
  },
  {
    icon: Building2,
    title: 'Hardware & Electrical Dealers',
    desc: 'Established retail distributors of wires, inverters, batteries, and building materials adding rooftop solar to their portfolio.',
  },
  {
    icon: MapPin,
    title: 'Builders, Architects & Consultants',
    desc: 'Construction professionals and real-estate developers integrating grid-tied and hybrid solar into new residential and commercial builds.',
  },
  {
    icon: Handshake,
    title: 'Solar Sales & Referral Associates',
    desc: 'Motivated entrepreneurs and energy advisors generating qualified rooftop inquiries in Lucknow and neighbouring cities.',
  },
];

const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Submit Partner Profile',
    desc: 'Share your business details, service city, and industry background using the application form.',
  },
  {
    step: '02',
    title: 'Territory & Capability Review',
    desc: 'Our channel desk connects within 24–48 hours to understand your district reach and customer segments.',
  },
  {
    step: '03',
    title: 'Pricing & Technical Orientation',
    desc: 'Receive partner rate cards, approved BOM specifications, and PM Surya Ghar workflow training.',
  },
  {
    step: '04',
    title: 'Start Closing & Executing Projects',
    desc: 'Work together on residential, commercial, and institutional installations with full Lucknow backend support.',
  },
];

export function ChannelPartnerPage() {
  const { settings, getPhoneHref } = useSiteSettings();
  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lucknow');
  const [stateName, setStateName] = useState('Uttar Pradesh');
  const [businessType, setBusinessType] = useState('Electrical / EPC Contractor');
  const [experience, setExperience] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'idle' | 'submitting' | 'success' | 'error'; msg: string }>({
    type: 'idle',
    msg: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      businessName.trim().length < 2 ||
      contactPerson.trim().length < 2 ||
      !isValidTenDigitPhone(phone) ||
      !email.trim()
    ) {
      setStatus({ type: 'error', msg: 'Please fill in business name, contact person, valid mobile number, and email.' });
      return;
    }

    setStatus({ type: 'submitting', msg: '' });
    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: contactPerson,
          email,
          phone,
          businessName,
          city,
          state: stateName,
          businessType,
          experience: experience || undefined,
          subject: `Channel Partner Application - ${businessName.trim()} (${city.trim()})`,
          message: [
            `Business Name: ${businessName.trim()}`,
            `Contact Person: ${contactPerson.trim()}`,
            `Phone: ${phone.trim()}`,
            `Email: ${email.trim()}`,
            `Location: ${city.trim()}, ${stateName.trim()}`,
            `Business Type: ${businessType.trim()}`,
            experience.trim() ? `Experience: ${experience.trim()}` : '',
            message.trim() ? `Message: ${message.trim()}` : '',
          ]
            .filter(Boolean)
            .join('\n'),
        }),
        fetch('/api/v1/partners/apply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            businessName,
            contactPerson,
            phone,
            email,
            city,
            state: stateName,
            businessType,
            experience,
            message,
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setStatus({ type: 'error', msg: web3Result.message || dbResult.message || 'Could not submit application.' });
        return;
      }

      setStatus({
        type: 'success',
        msg:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : 'Thank you! Your channel partner application has been submitted to Satya Solar Solution.',
      });
      trackConversionEvent('channel_partner_application', { city });
      setBusinessName('');
      setContactPerson('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus({ type: 'error', msg: 'Unable to submit right now.' });
    }
  };

  return (
    <>
      <SeoMeta
        title="Become a Channel Partner - Satya Solar Solution"
        description="Partner with Satya Solar Solution across Lucknow and Uttar Pradesh. Access Tier-1 solar hardware, engineering support, and PM Surya Ghar project guidance."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Become a Channel Partner' }]}
        kicker="Partner Network"
        title="Become a Channel Partner"
        subtitle="Collaborate with Satya Solar Solution across residential, commercial, and agricultural solar territories."
      />

      {/* Section 1: Value Proposition + Partner Application Split */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Why Partner With Us */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#164059] dark:text-[#F9FAFB] [text-wrap:balance]">
                  Grow Your Solar Business Across Lucknow &amp; Uttar Pradesh
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  Join Satya Solar Solution’s authorized channel network. Whether you manage local
                  electrical contracts, run a hardware distribution outlet, or advise homeowners on
                  PM Surya Ghar rooftop systems, our Lucknow engineering and supply team backs
                  every project you bring in.
                </p>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                {PARTNER_BENEFITS.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={benefit.number} className="py-4 flex items-start gap-3.5">
                      <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#1F2937] flex items-center justify-center text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm sm:text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                          {benefit.number}. {benefit.title}
                        </h3>
                        <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                          {benefit.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                    Partner Desk · Lucknow Office
                  </p>
                  <p className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB] mt-0.5">
                    Questions before applying? Speak directly with our team.
                  </p>
                </div>
                <a
                  href={getPhoneHref()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#102F42] hover:bg-[#164059] text-white text-xs font-bold px-4 py-2.5 min-h-[40px] whitespace-nowrap shrink-0 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#FBD40B]" aria-hidden="true" />
                  <span className="font-mono-tabular">{settings.contactPhone}</span>
                </a>
              </div>
            </div>

            {/* Right Column: Application Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-5">
              <div className="space-y-1">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Channel Partner Application
                </h2>
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  Complete your business profile below and our partnership coordinator will reach out
                  within 24–48 business hours.
                </p>
              </div>

              {status.type === 'success' ? (
                <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#263244] border border-[#217B3F]/25 text-sm font-semibold text-[#217B3F] dark:text-[#63A838] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{status.msg}</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {status.type === 'error' ? (
                    <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                      {status.msg}
                    </p>
                  ) : null}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cp-biz" className={labelClass}>
                        Business Name *
                      </label>
                      <input
                        id="cp-biz"
                        type="text"
                        required
                        placeholder="e.g. Verma Electricals & Traders"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="cp-person" className={labelClass}>
                        Contact Person *
                      </label>
                      <input
                        id="cp-person"
                        type="text"
                        required
                        placeholder="Full name"
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cp-phone" className={labelClass}>
                        Phone *
                      </label>
                      <input
                        id="cp-phone"
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="cp-email" className={labelClass}>
                        Email *
                      </label>
                      <input
                        id="cp-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="cp-city" className={labelClass}>
                        City *
                      </label>
                      <input
                        id="cp-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="cp-state" className={labelClass}>
                        State *
                      </label>
                      <input
                        id="cp-state"
                        type="text"
                        required
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="cp-type" className={labelClass}>
                        Business Type *
                      </label>
                      <input
                        id="cp-type"
                        type="text"
                        required
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="cp-exp" className={labelClass}>
                      Industry Experience
                    </label>
                    <input
                      id="cp-exp"
                      type="text"
                      placeholder="e.g. 4 years in electrical distribution / solar sales"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="cp-msg" className={labelClass}>
                      Message / Coverage Area
                    </label>
                    <textarea
                      id="cp-msg"
                      rows={3}
                      placeholder="Tell us the districts you cover and expected monthly project volume..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <PrimaryButton type="submit" disabled={status.type === 'submitting'}>
                    {status.type === 'submitting' ? 'Submitting...' : 'Submit Partner Application'}
                  </PrimaryButton>
                </form>
              )}
            </div>
          </div>

          {/* Section 2: Who Can Partner With Us */}
          <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Who Can Become a Channel Partner?
              </h2>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                We welcome local businesses and independent solar professionals serving residential,
                commercial, and agricultural customers across Uttar Pradesh.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PARTNER_PROFILES.map((profile) => {
                const Icon = profile.icon;
                return (
                  <div
                    key={profile.title}
                    className="p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {profile.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {profile.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 3: 4-Step Onboarding Workflow */}
          <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Simple 4-Step Partner Onboarding
              </h2>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Fast verification and clear commercial terms so you can start delivering solar
                projects without delays.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ONBOARDING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <span className="font-mono-tabular text-xs font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
                    Step {item.step}
                  </span>
                  <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

interface HelpGuideItem {
  _id: string;
  category: string;
  title: string;
  summary: string;
  content: string;
}

const HELP_CATEGORIES = [
  'All Guides',
  'Subsidy & Portal',
  'Net Metering',
  'Maintenance & Cleaning',
  'Inverter & Troubleshooting',
  'Financing & Site Survey',
] as const;

const HELP_KNOWLEDGE_BASE: HelpGuideItem[] = [
  {
    _id: 'kb-subsidy-dbt',
    category: 'Subsidy & Portal',
    title: 'How PM Surya Ghar DBT Subsidy Disbursement Works in UP',
    summary: 'Step-by-step overview from portal registration to direct bank credit.',
    content:
      'After your DCR-compliant rooftop plant is installed and your UPPCL / MVVNL bidirectional net meter is commissioned, the Commissioning Certificate is uploaded on the national portal along with a copy of your cancelled cheque or bank passbook. Following DISCOM verification, the eligible subsidy (₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW and above) is credited directly to your bank account via DBT, typically within 30 to 45 days.',
  },
  {
    _id: 'kb-sanctioned-load',
    category: 'Subsidy & Portal',
    title: 'Checking Sanctioned Load Before Installing 3 kW–8 kW Solar',
    summary: 'How your UPPCL / MVVNL bill sanctioned load impacts permitted solar size.',
    content:
      'In Uttar Pradesh residential connections, your grid-connected rooftop solar system capacity generally aligns with your sanctioned electricity load on the UPPCL / MVVNL bill. If your home currently has a 2 kW connection and you plan to install a 4 kW or 5 kW rooftop system for AC loads, our team guides you on requesting online load enhancement before final net-meter commissioning.',
  },
  {
    _id: 'kb-net-metering-bill',
    category: 'Net Metering',
    title: 'Reading Your UPPCL / MVVNL Bidirectional Net-Meter Electricity Bill',
    summary: 'How daytime solar export adjusts your nighttime grid import units.',
    content:
      'A bidirectional net meter separately records Import kWh (electricity drawn from the grid at night or on cloudy days) and Export kWh (surplus daytime solar power sent back to the grid). During monthly billing, exported units offset imported units so you pay only for net consumption plus applicable fixed meter charges.',
  },
  {
    _id: 'kb-net-meter-timeline',
    category: 'Net Metering',
    title: 'DISCOM Technical Feasibility & Net-Meter Inspection Timeline',
    summary: 'What happens during utility engineer inspection in Lucknow.',
    content:
      'After installation, DISCOM engineers verify DCR panel serial numbers, earthing pits, ACDB/DCDB surge protection, and anti-islanding compliance before installing or programming the bidirectional meter. Typical Lucknow DISCOM inspection and metering turnaround takes 10 to 15 working days depending on subdivision schedules.',
  },
  {
    _id: 'kb-panel-cleaning',
    category: 'Maintenance & Cleaning',
    title: 'Recommended Solar Panel Cleaning Schedule for Lucknow Weather',
    summary: 'Simple cleaning habits that restore 10–18% lost dust generation.',
    content:
      'Lucknow dust and dry summer winds can coat module glass and reduce daytime generation. Clean panels every 10 to 15 days during dry summer and winter months, and once a month during monsoon. Always clean early morning (before 8:30 AM) or after sunset using plain water and a soft microfibre mop—never spray cold water onto hot midday panels or use abrasive detergents.',
  },
  {
    _id: 'kb-inverter-alerts',
    category: 'Inverter & Troubleshooting',
    title: 'Common On-Grid Inverter Alerts & Anti-Islanding Safety Explained',
    summary: 'Why on-grid inverters pause during power cuts or high grid voltage.',
    content:
      'Standard On-Grid solar inverters automatically disconnect within seconds if UPPCL grid power goes out or grid voltage fluctuates outside safe bounds. This mandatory anti-islanding protection keeps utility line technicians safe. Once stable grid power returns, the inverter restarts automatically within 60–180 seconds. For continuous backup during outages, a Hybrid solar system with battery storage is required.',
  },
  {
    _id: 'kb-site-survey',
    category: 'Financing & Site Survey',
    title: 'How to Prepare for Your Free Lucknow Rooftop Site Survey',
    summary: 'Checklist of electricity bills, roof access, and future floor plans.',
    content:
      'Keep your latest 3 months of UPPCL / MVVNL electricity bills handy so our engineer can check your average unit consumption and sanctioned load. Ensure safe access to the terrace and let our survey engineer know about any upcoming water-tank shifts, mumty construction, or shade from neighbouring trees.',
  },
  {
    _id: 'kb-loan-docs',
    category: 'Financing & Site Survey',
    title: 'Documents Needed for JanSamarth & Easy Solar EMI Loans',
    summary: 'Standard KYC and utility papers required by PSU banks and NBFCs.',
    content:
      'To apply for low-interest residential solar loans via the JanSamarth portal or partner banks, keep your Aadhaar card, PAN card, latest electricity bill, 6-month bank account statement or income proof, and Satya Solar Solution’s formal system quotation ready. Our finance desk assists with uploading and verification.',
  },
];

const QUICK_CHECKS = [
  {
    title: 'Verify ACDB / DCDB Switches',
    desc: 'Check if the AC MCB or DC isolator tripped after a local thunderstorm or voltage surge.',
  },
  {
    title: 'Confirm Grid Supply Status',
    desc: 'On-grid systems automatically pause generation when utility grid power is off.',
  },
  {
    title: 'Inspect for Shade or Heavy Dust',
    desc: 'Bird droppings, fallen leaves, or wet construction dust on even one panel can dip string output.',
  },
  {
    title: 'Check Monitoring Wi-Fi Signal',
    desc: 'Inverter data loggers need stable home Wi-Fi; solar generation continues even if Wi-Fi drops.',
  },
];

const SUPPORT_SHORTCUTS = [
  {
    icon: ShieldCheck,
    title: 'PM Surya Ghar Guide',
    desc: 'Check ₹30k–₹78k subsidy slabs, documents, and 7-step portal process.',
    to: '/pm-surya-ghar-yojana',
  },
  {
    icon: TrendingUp,
    title: 'Finance & EMI Calculator',
    desc: 'Check subsidy eligibility and compute monthly EMIs vs electricity bills.',
    to: '/finance',
  },
  {
    icon: Wrench,
    title: 'Maintenance & Service',
    desc: 'Log a rooftop maintenance issue with photo upload or track status.',
    to: '/maintenance-support',
  },
  {
    icon: FileCheck2,
    title: 'Warranty & Guarantee',
    desc: 'Review OEM panel/inverter warranties and claim procedures.',
    to: '/warranty-guarantee',
  },
];

export function HelpCenterPage() {
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All Guides');
  const [expandedId, setExpandedId] = useState<string | null>(HELP_KNOWLEDGE_BASE[0]._id);
  const [cmsArticles, setCmsArticles] = useState<HelpGuideItem[]>([]);
  const [ticketName, setTicketName] = useState('');
  const [ticketPhone, setTicketPhone] = useState('');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketState, setTicketState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    msg: string;
  }>({ status: 'idle', msg: '' });

  useEffect(() => {
    fetch(`/api/v1/help?q=${encodeURIComponent(query)}`)
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items)) setCmsArticles(d.items);
      })
      .catch(() => {});
  }, [query]);

  const combinedArticles: HelpGuideItem[] = [
    ...cmsArticles,
    ...HELP_KNOWLEDGE_BASE.filter(
      (kb) => !cmsArticles.some((c) => c.title.toLowerCase() === kb.title.toLowerCase()),
    ),
  ];

  const filteredArticles = combinedArticles.filter((article) => {
    const matchesCategory =
      activeCategory === 'All Guides' ||
      article.category.toLowerCase() === activeCategory.toLowerCase();
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      article.title.toLowerCase().includes(q) ||
      article.category.toLowerCase().includes(q) ||
      article.summary.toLowerCase().includes(q) ||
      article.content.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const submitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      ticketName.trim().length < 2 ||
      !isValidTenDigitPhone(ticketPhone) ||
      !ticketSubject.trim() ||
      !ticketMessage.trim()
    ) {
      setTicketState({
        status: 'error',
        msg: 'Please enter your name, valid 10-digit phone number, subject, and message.',
      });
      return;
    }

    setTicketState({ status: 'submitting', msg: '' });
    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: ticketName,
          phone: ticketPhone,
          subject: `Support Ticket: ${ticketSubject.trim()} - ${ticketName.trim()}`,
          message: [
            `Subject: ${ticketSubject.trim()}`,
            `Mobile: ${ticketPhone.trim()}`,
            `Details: ${ticketMessage.trim()}`,
          ].join('\n'),
        }),
        fetch('/api/v1/support/tickets', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: ticketName,
            phone: ticketPhone,
            subject: ticketSubject,
            message: ticketMessage,
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setTicketState({
          status: 'error',
          msg: web3Result.message || dbResult.message || 'Could not submit ticket.',
        });
        return;
      }

      setTicketState({
        status: 'success',
        msg:
          dbResult.ok && dbResult.message
            ? dbResult.message
            : 'Support ticket submitted! Our Lucknow help desk will reach out shortly.',
      });
      setTicketName('');
      setTicketPhone('');
      setTicketSubject('');
      setTicketMessage('');
    } catch {
      setTicketState({ status: 'error', msg: 'Unable to submit support ticket right now.' });
    }
  };

  return (
    <>
      <SeoMeta
        title="Solar Help Center & Support Desk - Satya Solar Solution Lucknow"
        description="Browse detailed guides on PM Surya Ghar subsidies, UPPCL net metering, solar panel cleaning, inverter alerts, and submit a support ticket with Satya Solar Solution."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Help Center' }]}
        kicker="Customer Support"
        title="Help Center & Solar Knowledge Base"
        subtitle="Practical answers on PM Surya Ghar subsidies, UPPCL net metering, maintenance care, and fast Lucknow customer support."
      />

      {/* Section 1: Quick Resource Links */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPORT_SHORTCUTS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group p-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 hover:border-[#217B3F] dark:hover:border-[#FBD40B] transition-colors space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB] group-hover:text-[#217B3F] dark:group-hover:text-[#FBD40B] transition-colors">
                    {card.title}
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {card.desc}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* Section 2: Searchable Knowledge Base */}
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div className="max-w-2xl space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#FBD40B]">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Solar Knowledge Base</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Search Guides &amp; Troubleshooting Articles
                </h2>
              </div>

              <div className="w-full lg:w-96 relative">
                <label htmlFor="help-search" className="sr-only">
                  Search Help Articles
                </label>
                <Search
                  className="w-4 h-4 text-[#64748B] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="help-search"
                  type="search"
                  placeholder="Search net metering, cleaning, inverter, subsidy..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Help article categories">
              {HELP_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                      active
                        ? 'bg-[#102F42] dark:bg-[#FBD40B] text-white dark:text-[#102F42] border-[#102F42] dark:border-[#FBD40B]'
                        : 'bg-white dark:bg-[#1F2937] text-[#475569] dark:text-[#CBD5E1] border-slate-200 dark:border-slate-700 hover:border-[#217B3F]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Filtered Knowledge Base List */}
            {filteredArticles.length === 0 ? (
              <div className="p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 text-center space-y-2">
                <HelpCircle className="w-8 h-8 text-[#64748B] mx-auto" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]">
                  No help articles matched “{query}”.
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                  Try clearing your search or submit your question directly in the support ticket
                  form below.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredArticles.map((article) => {
                  const isOpen = expandedId === article._id;
                  return (
                    <article
                      key={article._id}
                      className="rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col justify-between"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : article._id)}
                        aria-expanded={isOpen}
                        className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-1.5">
                          <span className="block text-xs font-bold text-[#217B3F] dark:text-[#63A838]">
                            {article.category}
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-[#164059] dark:text-[#F9FAFB] leading-snug">
                            {article.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
                            {article.summary}
                          </p>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#64748B] dark:text-slate-300 shrink-0 mt-1 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen ? (
                        <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-slate-200/80 dark:border-slate-700/80 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                          {article.content}
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section 3: Quick Self-Check Before Raising a Technical Ticket */}
          <div className="p-6 sm:p-8 rounded-2xl bg-[#EAF5EE]/70 dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 space-y-5">
            <div className="flex items-center gap-2.5">
              <Zap className="w-5 h-5 text-[#217B3F] dark:text-[#FBD40B]" aria-hidden="true" />
              <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                4 Quick Self-Checks Before Raising a Technical Ticket
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {QUICK_CHECKS.map((chk, i) => (
                <div
                  key={chk.title}
                  className="p-4 rounded-xl bg-white dark:bg-[#263244] border border-slate-200/80 dark:border-slate-700 space-y-1.5"
                >
                  <span className="font-mono-tabular text-xs font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
                    0{i + 1}
                  </span>
                  <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {chk.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {chk.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Direct Lucknow Support Desk + Open a Support Ticket */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 border-t border-slate-200 dark:border-slate-800 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#FBD40B]">
                  <LifeBuoy className="w-4 h-4" aria-hidden="true" />
                  <span>Lucknow Support Desk</span>
                </div>
                <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Open a Support Ticket
                </h2>
                <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  Can’t find what you need? Submit a ticket and our Lucknow coordination team will
                  call you back. For inverter faults or site technician dispatch, you can also{' '}
                  <Link
                    to="/maintenance-support"
                    className="font-semibold text-[#217B3F] dark:text-[#63A838] underline"
                  >
                    log a Maintenance Service Request
                  </Link>
                  .
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-3 text-sm">
                <div className="flex items-center gap-2.5 text-[#164059] dark:text-[#F9FAFB]">
                  <Clock className="w-4 h-4 text-[#217B3F] dark:text-[#FBD40B] shrink-0" aria-hidden="true" />
                  <span>
                    <strong>Support Hours:</strong> Mon–Sat, 9:30 AM – 6:30 PM
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-[#164059] dark:text-[#F9FAFB]">
                  <PhoneCall className="w-4 h-4 text-[#217B3F] dark:text-[#FBD40B] shrink-0" aria-hidden="true" />
                  <a href={getPhoneHref()} className="font-mono-tabular font-semibold hover:underline">
                    {settings.contactPhone}
                  </a>
                </div>
                <div className="flex items-center gap-2.5 text-[#164059] dark:text-[#F9FAFB]">
                  <Mail className="w-4 h-4 text-[#217B3F] dark:text-[#FBD40B] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${settings.contactEmail || 'support@satyasolarsolution.com'}`}
                    className="font-semibold hover:underline break-all"
                  >
                    {settings.contactEmail || 'support@satyasolarsolution.com'}
                  </a>
                </div>
                <div className="pt-2">
                  <a
                    href={getWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#217B3F] dark:text-[#63A838] hover:underline"
                  >
                    <span>Message Support Desk on WhatsApp →</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-4">
              <div className="flex items-center gap-2">
                <Ticket className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Submit Your Support Query
                </h3>
              </div>

              {ticketState.status === 'success' ? (
                <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#263244] border border-[#217B3F]/25 space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-semibold text-[#217B3F] dark:text-[#63A838]">
                      {ticketState.msg}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setTicketState({ status: 'idle', msg: '' })}
                    className="text-xs font-bold text-[#164059] dark:text-[#FBD40B] hover:underline cursor-pointer"
                  >
                    Submit another support query →
                  </button>
                </div>
              ) : (
                <form onSubmit={submitTicket} className="space-y-4">
                  {ticketState.status === 'error' ? (
                    <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                      {ticketState.msg}
                    </p>
                  ) : null}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="help-ticket-name" className={labelClass}>
                        Your Name *
                      </label>
                      <input
                        id="help-ticket-name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={ticketName}
                        onChange={(e) => setTicketName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="help-ticket-phone" className={labelClass}>
                        Phone Number *
                      </label>
                      <input
                        id="help-ticket-phone"
                        type="tel"
                        required
                        placeholder="10-digit mobile"
                        value={ticketPhone}
                        onChange={(e) => setTicketPhone(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="help-ticket-subject" className={labelClass}>
                      Topic / Subject *
                    </label>
                    <input
                      id="help-ticket-subject"
                      type="text"
                      required
                      placeholder="e.g. UPPCL net meter update, PM Surya Ghar portal question"
                      value={ticketSubject}
                      onChange={(e) => setTicketSubject(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="help-ticket-msg" className={labelClass}>
                      How Can Our Team Help? *
                    </label>
                    <textarea
                      id="help-ticket-msg"
                      rows={3}
                      required
                      placeholder="Describe your question or installation details..."
                      value={ticketMessage}
                      onChange={(e) => setTicketMessage(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                  <PrimaryButton type="submit" disabled={ticketState.status === 'submitting'}>
                    {ticketState.status === 'submitting' ? 'Submitting...' : 'Submit Support Ticket'}
                  </PrimaryButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function WarrantyPage() {
  const [sections, setSections] = useState<Array<{ heading: string; body: string }>>([
    {
      heading: 'Solar Panel Warranty',
      body: 'Solar PV module product and linear performance warranties follow official manufacturer terms specified per selected panel model in your signed proposal.',
    },
    {
      heading: 'Inverter Warranty',
      body: 'On-Grid, Off-Grid, and Hybrid inverter warranties are governed by the respective inverter OEM schedule documented upon handover.',
    },
    {
      heading: 'Product Warranty & Installation Workmanship',
      body: 'Mounting hardware, balance-of-system components, and installation workmanship coverage are itemized in every formal project contract.',
    },
    {
      heading: 'Maintenance Terms, Claim Procedure & Exclusions',
      body: 'Warranty claims require valid serial logs and adherence to recommended cleaning and safety practices. Physical damage, unauthorized alterations, and force majeure events are excluded.',
    },
  ]);

  useEffect(() => {
    fetch('/api/v1/pages/warranty-guarantee')
      .then((r) => r.json())
      .then((d) => {
        if (d.page?.sections?.length) setSections(d.page.sections);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SeoMeta
        title="Warranty & Guarantee Information"
        description="Editable warranty coverage details for solar panels, inverters, installation workmanship, maintenance terms, and claim procedures."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Warranty & Guarantee' }]}
        kicker="Quality Assurance"
        title="Warranty & Guarantee"
        subtitle="Clear separation between OEM component warranties and installation workmanship support."
      />
      <section className="py-14 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {sections.map((sec) => (
            <div
              key={sec.heading}
              className="p-6 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
            >
              <h2 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                {sec.heading}
              </h2>
              <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                {sec.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

interface DetailedFaqItem {
  question: string;
  answer: string;
  category: string;
  relatedLink?: {
    label: string;
    to: string;
  };
}

const FAQ_CATEGORIES = [
  'All Questions',
  'System & Sizing',
  'PM Surya Ghar & Subsidy',
  'UPPCL Net Metering',
  'Finance, Warranty & Maintenance',
] as const;

const DETAILED_SOLAR_FAQS: DetailedFaqItem[] = [
  {
    category: 'System & Sizing',
    question: 'Which areas in Lucknow and Uttar Pradesh do you serve?',
    answer:
      'Satya Solar Solution is based in Lucknow and completes rooftop installations across Gomti Nagar, Indira Nagar, Alambagh, Aliganj, Jankipuram, Hazratganj, Rajajipuram, Mahanagar, Vrindavan Yojana, Shaheed Path, and Sushant Golf City. We also serve surrounding Uttar Pradesh districts including Barabanki, Unnao, Sitapur, Rae Bareli, Kanpur, and Ayodhya for residential, commercial, and industrial plants.',
    relatedLink: { label: 'Book a Free Lucknow Site Survey', to: '/contact' },
  },
  {
    category: 'System & Sizing',
    question: 'Should I choose On-Grid, Off-Grid, or Hybrid solar for my home?',
    answer:
      'Choose On-Grid solar if your area gets reliable grid power and your main goal is maximum electricity bill reduction plus PM Surya Ghar subsidy (from ₹30,000 up to ₹78,000). Choose Hybrid solar if your locality experiences power cuts and you want battery backup alongside net metering. Choose Off-Grid only at remote farmhouses or sites without reliable UPPCL grid access.',
    relatedLink: { label: 'Compare On-Grid, Off-Grid & Hybrid', to: '/solar-solutions' },
  },
  {
    category: 'System & Sizing',
    question: 'How much terrace or roof area is required per kW of solar?',
    answer:
      'A standard Mono-PERC or TOPCon solar system typically needs 80 to 100 sq. ft. of shadow-free roof area per kW. For example, a 3 kW home plant fits comfortably in roughly 250–300 sq. ft., while a 5 kW setup needs around 420–500 sq. ft. If you use your terrace for family evening seating or drying clothes, we also offer elevated GI/hot-dip galvanized structures so usable floor space remains open underneath.',
    relatedLink: { label: 'Calculate kW & Roof Area Needed', to: '/solar-installation-calculator' },
  },
  {
    category: 'System & Sizing',
    question: 'Can rooftop solar run ACs, refrigerators, and water pumps—and what happens on cloudy days?',
    answer:
      'Yes. A properly sized 3 kW to 5 kW system comfortably offsets daytime inverter AC, refrigerator, lighting, and domestic water pump loads. On average in Uttar Pradesh, 1 kW generates roughly 4 units (kWh) per day across the year (about 120 units/month). During monsoon or winter fog, panels still produce diffused-light electricity, and any shortfall is seamlessly covered by the UPPCL grid (On-Grid/Hybrid) or battery bank (Off-Grid/Hybrid).',
  },
  {
    category: 'PM Surya Ghar & Subsidy',
    question: 'How much subsidy is available under PM Surya Ghar: Muft Bijli Yojana in Lucknow?',
    answer:
      'For eligible residential On-Grid rooftop connections using DCR-compliant solar panels, central subsidy is ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW and above. Even if you install a 4 kW, 5 kW, or 8 kW residential plant, the subsidy amount is ₹78,000 (the maximum residential cap).',
    relatedLink: { label: 'View Complete PM Surya Ghar Guide', to: '/pm-surya-ghar-yojana' },
  },
  {
    category: 'PM Surya Ghar & Subsidy',
    question: 'How and when is the subsidy credited, and what documents do I need?',
    answer:
      'Subsidy is credited directly into the electricity consumer’s bank account via Direct Benefit Transfer (DBT)—never deducted illegally up front without portal registration. Keep your latest UPPCL / MVVNL electricity bill, Aadhaar-linked active mobile number, Aadhaar card, bank passbook or cancelled cheque, and roof ownership detail ready. After net-meter installation and portal verification, DBT disbursement typically completes in 30 to 45 days.',
  },
  {
    category: 'PM Surya Ghar & Subsidy',
    question: 'Why are DCR solar panels mandatory for subsidy projects?',
    answer:
      'Under MNRE PM Surya Ghar rules, both the solar photovoltaic cells and the finished modules must be manufactured in India (Domestic Content Requirement — DCR) and ALMM-listed to qualify for government subsidy. We provide valid OEM DCR serial certificates and barcode logs during commissioning so your subsidy approval never gets rejected. Commercial and industrial buyers without residential subsidy can use either DCR or Non-DCR high-wattage modules.',
  },
  {
    category: 'PM Surya Ghar & Subsidy',
    question: 'Are shops, factories, offices, or Off-Grid systems eligible for PM Surya Ghar subsidy?',
    answer:
      'No. PM Surya Ghar central subsidy applies strictly to residential domestic electricity connections with grid-connected rooftop systems (On-Grid or grid-tied Hybrid using DCR panels). Commercial shops, hospitals, schools, hotels, and factories do not receive residential subsidy—instead, businesses can claim up to 40% Accelerated Depreciation tax benefits and save against higher commercial power tariffs.',
    relatedLink: { label: 'Explore Commercial & Industry Solar', to: '/industries' },
  },
  {
    category: 'UPPCL Net Metering',
    question: 'Will my monthly electricity bill become exactly ₹0 after installing solar?',
    answer:
      'Solar significantly lowers the per-unit energy charges on your monthly electricity bill by offsetting daytime consumption and exporting surplus power to the UPPCL grid. However, monthly utility fixed charges based on your sanctioned load (kW) and minimum regulatory levies still appear on bills as per UPPCL tariff orders.',
    relatedLink: { label: 'Estimate Monthly Bill Savings', to: '/solar-installation-calculator' },
  },
  {
    category: 'UPPCL Net Metering',
    question: 'What if my UPPCL sanctioned load is lower than the solar capacity I want to install?',
    answer:
      'In Uttar Pradesh, your permitted residential rooftop solar capacity generally cannot exceed your sanctioned electricity load on the UPPCL / MVVNL bill. For instance, if you have a 2 kW meter but want a 4 kW solar system to cover AC usage, our team guides you through requesting an online sanctioned-load enhancement before net-meter inspection.',
  },
  {
    category: 'UPPCL Net Metering',
    question: 'How does bidirectional net metering handle surplus daytime units?',
    answer:
      'After commissioning, UPPCL replaces or configures your meter as a bidirectional net meter that separately tracks daytime Export kWh and evening/night Import kWh. Surplus daytime electricity exported to the grid automatically offsets the units you draw at night, and excess net-exported units roll forward into subsequent billing cycles within the annual UPPCL settlement period.',
  },
  {
    category: 'UPPCL Net Metering',
    question: 'How long does complete solar installation and UPPCL net metering take?',
    answer:
      'Physical rooftop structure mounting, wiring, earthing, and inverter commissioning for a 2 kW–10 kW home plant usually takes 2 to 4 days. Portal registration, UPPCL / MVVNL technical feasibility verification, inspection, and bidirectional net-meter installation typically complete within 10 to 20 working days end to end.',
  },
  {
    category: 'Finance, Warranty & Maintenance',
    question: 'Can I finance my solar installation with low-interest EMIs or JanSamarth solar loans?',
    answer:
      'Yes. Residential buyers can apply for low-interest solar loans through the national JanSamarth portal and leading PSU/private banks—often without heavy collateral for systems up to 10 kW. Our finance desk helps prepare your formal quotation and KYC documents so monthly EMIs remain close to or lower than your previous power bill.',
    relatedLink: { label: 'Check Finance & EMI Calculator', to: '/finance' },
  },
  {
    category: 'Finance, Warranty & Maintenance',
    question: 'What warranties cover solar panels, inverters, and installation workmanship?',
    answer:
      'Tier-1 Mono-PERC and TOPCon solar modules carry OEM performance warranties of up to 25 years (typically 10–12 years product warranty + 25–30 years linear output warranty). String and hybrid inverters carry 5 to 10 years OEM warranty depending on the selected model, while mounting structures, DCDB/ACDB protection, and installation workmanship are documented at project handover.',
    relatedLink: { label: 'Read Warranty & Guarantee Terms', to: '/warranty-guarantee' },
  },
  {
    category: 'Finance, Warranty & Maintenance',
    question: 'How often should solar panels be cleaned in Lucknow, and what maintenance is needed?',
    answer:
      'Because solar plants have no moving mechanical parts, maintenance is minimal. In Lucknow dust conditions, gently rinsing panel glass every 10 to 15 days during dry months with plain water and a soft microfibre mop restores 10–18% dust loss. Always clean early morning (before 8:30 AM) or after sunset—never pour cold water on hot midday panels. We also provide Preventive Maintenance & AMC checks.',
    relatedLink: { label: 'Request Maintenance or AMC Support', to: '/maintenance-support' },
  },
  {
    category: 'Finance, Warranty & Maintenance',
    question: 'What happens during Satya Solar Solution’s free site survey and quote process?',
    answer:
      'Our Lucknow solar engineer inspects your terrace dimensions, shading angles (water tanks, trees, neighbouring walls), earthing space, and last 3 months of UPPCL bills. You receive an honest kW recommendation, clear DCR vs Non-DCR equipment options, itemized costing, expected generation estimates, and zero high-pressure sales tactics.',
  },
];

function inferFaqCategory(question: string, existingCategory?: string): string {
  if (existingCategory && FAQ_CATEGORIES.includes(existingCategory as (typeof FAQ_CATEGORIES)[number])) {
    return existingCategory;
  }
  const q = question.toLowerCase();
  if (q.includes('subsidy') || q.includes('surya ghar') || q.includes('dbt') || q.includes('dcr')) {
    return 'PM Surya Ghar & Subsidy';
  }
  if (
    q.includes('net meter') ||
    q.includes('uppcl') ||
    q.includes('bill') ||
    q.includes('sanctioned') ||
    q.includes('₹0')
  ) {
    return 'UPPCL Net Metering';
  }
  if (
    q.includes('loan') ||
    q.includes('emi') ||
    q.includes('finance') ||
    q.includes('warranty') ||
    q.includes('clean') ||
    q.includes('maintenance') ||
    q.includes('survey')
  ) {
    return 'Finance, Warranty & Maintenance';
  }
  return 'System & Sizing';
}

const FAQ_QUICK_TOOLS = [
  {
    icon: Calculator,
    title: 'Solar Size & Cost Calculator',
    desc: 'Estimate required kW, terrace area, and indicative pricing from your bill.',
    to: '/solar-installation-calculator',
  },
  {
    icon: ShieldCheck,
    title: 'PM Surya Ghar Guide',
    desc: 'Check ₹30k–₹78k subsidy eligibility and portal steps.',
    to: '/pm-surya-ghar-yojana',
  },
  {
    icon: TrendingUp,
    title: 'Solar Finance & EMI Desk',
    desc: 'Explore JanSamarth & bank loan EMI options for homes and businesses.',
    to: '/finance',
  },
  {
    icon: LifeBuoy,
    title: 'Help Center & Tickets',
    desc: 'Read troubleshooting checklists or log a service request.',
    to: '/help-center',
  },
];

export function FaqsPage() {
  const { openConsultation } = useConsultation();
  const { settings, getPhoneHref, getWhatsappHref } = useSiteSettings();
  const [cmsFaqs, setCmsFaqs] = useState<Array<{ question: string; answer: string; category?: string }>>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Questions');
  const [openQuestions, setOpenQuestions] = useState<string[]>([
    DETAILED_SOLAR_FAQS[0].question,
    DETAILED_SOLAR_FAQS[4].question,
  ]);

  // Interactive Ask a Question mini-form
  const [askName, setAskName] = useState('');
  const [askPhone, setAskPhone] = useState('');
  const [askTopic, setAskTopic] = useState('System Sizing & Quote');
  const [askQuestion, setAskQuestion] = useState('');
  const [askStatus, setAskStatus] = useState<{
    type: 'idle' | 'submitting' | 'success' | 'error';
    message: string;
  }>({ type: 'idle', message: '' });

  useEffect(() => {
    fetch('/api/v1/faqs')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d.items) && d.items.length > 0) setCmsFaqs(d.items);
      })
      .catch(() => {});
  }, []);

  // Combine detailed knowledge bank + any custom CMS FAQs + GENERAL_FAQS fallback without duplicates
  const allFaqs: DetailedFaqItem[] = [
    ...DETAILED_SOLAR_FAQS,
    ...cmsFaqs
      .filter(
        (cms) =>
          !DETAILED_SOLAR_FAQS.some(
            (det) => det.question.toLowerCase() === cms.question.toLowerCase(),
          ) &&
          !GENERAL_FAQS.some(
            (gen) => gen.question.toLowerCase() === cms.question.toLowerCase(),
          ),
      )
      .map((cms) => ({
        question: cms.question,
        answer: cms.answer,
        category: inferFaqCategory(cms.question, cms.category),
      })),
  ];

  const getCategoryCount = (cat: string) => {
    if (cat === 'All Questions') return allFaqs.length;
    return allFaqs.filter((item) => item.category === cat).length;
  };

  const filteredFaqs = allFaqs.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All Questions' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const toggleQuestion = (questionText: string) => {
    setOpenQuestions((prev) =>
      prev.includes(questionText)
        ? prev.filter((item) => item !== questionText)
        : [...prev, questionText],
    );
  };

  const expandAllFiltered = () => {
    setOpenQuestions(filteredFaqs.map((item) => item.question));
  };

  const collapseAll = () => {
    setOpenQuestions([]);
  };

  const handleAskSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (askName.trim().length < 2 || !isValidTenDigitPhone(askPhone) || askQuestion.trim().length < 6) {
      setAskStatus({
        type: 'error',
        message: 'Please enter your name, a valid 10-digit mobile number, and your question.',
      });
      return;
    }

    setAskStatus({ type: 'submitting', message: '' });
    try {
      const [web3Result, dbResult] = await Promise.all([
        submitToWeb3Forms({
          name: askName,
          phone: askPhone,
          subject: `FAQ Question (${askTopic}) - ${askName.trim()}`,
          message: [
            `Topic: ${askTopic}`,
            `Mobile: ${askPhone.trim()}`,
            `Question: ${askQuestion.trim()}`,
          ].join('\n'),
        }),
        fetch('/api/v1/support/tickets', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: askName,
            phone: askPhone,
            subject: `FAQ Question: ${askTopic}`,
            message: askQuestion,
          }),
        })
          .then(async (res) => {
            const d = await res.json().catch(() => ({}));
            return { ok: Boolean(res.ok && d.ok), message: d.message as string | undefined };
          })
          .catch(() => ({ ok: false, message: undefined })),
      ]);

      if (!web3Result.ok && !dbResult.ok) {
        setAskStatus({
          type: 'error',
          message: web3Result.message || dbResult.message || 'Unable to send your question right now.',
        });
        return;
      }

      trackConversionEvent('contact_submission', { form: 'faq_ask_question', topic: askTopic });
      setAskStatus({
        type: 'success',
        message: 'Question received! Our Lucknow solar advisor will reply to you shortly.',
      });
      setAskName('');
      setAskPhone('');
      setAskQuestion('');
    } catch {
      setAskStatus({
        type: 'error',
        message: 'Unable to send your question right now. Please call us directly.',
      });
    }
  };

  return (
    <>
      <SeoMeta
        title="Solar FAQs Lucknow — Subsidy, Net Metering & Sizing | Satya Solar Solution"
        description="Interactive answers on rooftop solar in Lucknow, On-Grid vs Hybrid vs Off-Grid sizing, PM Surya Ghar ₹78,000 subsidy, UPPCL net metering, loans, and warranties."
      />
      <PageBanner
        breadcrumbs={[{ label: 'FAQs' }]}
        kicker="Common Questions"
        title="Frequently Asked Questions"
        subtitle="Clear, practical answers on system sizing, PM Surya Ghar subsidies, UPPCL net metering, financing, and maintenance—with zero exaggerated claims."
      />

      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Quick Resource Shortcuts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FAQ_QUICK_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.to}
                  to={tool.to}
                  className="group p-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 hover:border-[#217B3F] dark:hover:border-[#FBD40B] transition-colors space-y-2"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h2 className="text-sm sm:text-base font-bold text-[#164059] dark:text-[#F9FAFB] group-hover:text-[#217B3F] dark:group-hover:text-[#FBD40B] transition-colors">
                    {tool.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {tool.desc}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* Search & Interactive Category Filters */}
          <div className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#FBD40B]">
                  <HelpCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Interactive Solar FAQ Explorer</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Filter by Topic or Search Any Question
                </h2>
              </div>

              <div className="w-full lg:w-[400px] relative">
                <label htmlFor="faq-search" className="sr-only">
                  Search Frequently Asked Questions
                </label>
                <Search
                  className="w-4 h-4 text-[#64748B] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="faq-search"
                  type="text"
                  placeholder="Search subsidy, UPPCL, AC load, cleaning, loan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`${inputClass} pl-10 pr-10`}
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#164059] dark:text-slate-400 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="FAQ categories"
            >
              {FAQ_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                const count = getCategoryCount(category);
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#102F42] dark:bg-[#FBD40B] text-white dark:text-[#102F42] border-[#102F42] dark:border-[#FBD40B]'
                        : 'bg-white dark:bg-[#263244] text-[#475569] dark:text-[#CBD5E1] border-slate-200 dark:border-slate-700 hover:border-[#217B3F]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`font-mono-tabular text-[11px] px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-white/20 text-white dark:bg-[#102F42]/15 dark:text-[#102F42]'
                          : 'bg-white dark:bg-[#1F2937] text-[#64748B] dark:text-slate-300 border border-slate-200 dark:border-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main 2-Column Layout: Accordions + Ask Your Question Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-1">
                <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  Showing{' '}
                  <strong className="text-[#164059] dark:text-[#F9FAFB] font-mono-tabular">
                    {filteredFaqs.length}
                  </strong>{' '}
                  of{' '}
                  <span className="font-mono-tabular">{allFaqs.length}</span>{' '}
                  questions
                  {selectedCategory !== 'All Questions' ? ` in ${selectedCategory}` : ''}
                </p>

                {filteredFaqs.length > 0 ? (
                  <div className="flex items-center gap-3 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={expandAllFiltered}
                      className="text-[#217B3F] dark:text-[#63A838] hover:underline cursor-pointer"
                    >
                      Expand All
                    </button>
                    <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                      |
                    </span>
                    <button
                      type="button"
                      onClick={collapseAll}
                      className="text-[#64748B] dark:text-[#CBD5E1] hover:underline cursor-pointer"
                    >
                      Collapse All
                    </button>
                  </div>
                ) : null}
              </div>

              {filteredFaqs.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 text-center space-y-3">
                  <HelpCircle className="w-8 h-8 text-[#64748B] mx-auto" aria-hidden="true" />
                  <p className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                    No questions matched “{searchQuery}”.
                  </p>
                  <p className="text-xs sm:text-sm text-[#64748B] dark:text-[#CBD5E1] max-w-md mx-auto">
                    Clear your search or use the form on this page to ask our Lucknow solar desk directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All Questions');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#102F42] text-white dark:bg-[#FBD40B] dark:text-[#102F42] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {filteredFaqs.map((faq) => {
                    const isOpen = openQuestions.includes(faq.question);
                    return (
                      <article
                        key={faq.question}
                        className={`rounded-2xl bg-white dark:bg-[#1F2937] border transition-colors overflow-hidden ${
                          isOpen
                            ? 'border-[#217B3F]/45 dark:border-[#FBD40B]/50'
                            : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleQuestion(faq.question)}
                          aria-expanded={isOpen}
                          className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                        >
                          <div className="space-y-1.5">
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#63A838]">
                              {faq.category}
                            </span>
                            <h3 className="text-base sm:text-lg font-bold text-[#164059] dark:text-[#F9FAFB] leading-snug">
                              {faq.question}
                            </h3>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 text-[#64748B] dark:text-slate-300 shrink-0 mt-1 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-[#217B3F] dark:text-[#FBD40B]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        {isOpen ? (
                          <div className="px-5 sm:px-6 pb-6 pt-3.5 border-t border-slate-200/80 dark:border-slate-700/80 space-y-3">
                            <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                              {faq.answer}
                            </p>
                            {faq.relatedLink ? (
                              <div>
                                <Link
                                  to={faq.relatedLink.to}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#217B3F] dark:text-[#FBD40B] hover:underline"
                                >
                                  <span>{faq.relatedLink.label} →</span>
                                </Link>
                              </div>
                            ) : null}
                          </div>
                        ) : null}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Sidebar: Ask Your Question + Direct Lucknow Advisor */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="flex items-center gap-2 text-[#164059] dark:text-[#F9FAFB]">
                  <MessageSquarePlus
                    className="w-5 h-5 text-[#217B3F] dark:text-[#FBD40B]"
                    aria-hidden="true"
                  />
                  <h2 className="text-lg font-bold">Still Have a Question?</h2>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  Ask anything about your terrace size, UPPCL bill, or subsidy eligibility and our
                  Lucknow solar advisor will reply.
                </p>

                {askStatus.type === 'success' ? (
                  <div className="p-4 rounded-xl bg-[#EAF5EE] dark:bg-[#263244] border border-[#217B3F]/25 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="text-xs sm:text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]">
                        {askStatus.message}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAskStatus({ type: 'idle', message: '' })}
                      className="text-xs font-bold text-[#217B3F] dark:text-[#FBD40B] underline cursor-pointer"
                    >
                      Ask another question
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleAskSubmit} className="space-y-3.5">
                    {askStatus.type === 'error' ? (
                      <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300">
                        {askStatus.message}
                      </div>
                    ) : null}
                    <div>
                      <label htmlFor="faq-ask-name" className={labelClass}>
                        Your Name *
                      </label>
                      <input
                        id="faq-ask-name"
                        type="text"
                        required
                        placeholder="Full name"
                        value={askName}
                        onChange={(e) => setAskName(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="faq-ask-phone" className={labelClass}>
                        10-Digit Mobile / WhatsApp *
                      </label>
                      <input
                        id="faq-ask-phone"
                        type="tel"
                        required
                        placeholder="e.g. 9889285285"
                        value={askPhone}
                        onChange={(e) => setAskPhone(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="faq-ask-topic" className={labelClass}>
                        Topic
                      </label>
                      <select
                        id="faq-ask-topic"
                        value={askTopic}
                        onChange={(e) => setAskTopic(e.target.value)}
                        className={inputClass}
                      >
                        <option value="System Sizing & Quote">System Sizing &amp; Quote</option>
                        <option value="PM Surya Ghar Subsidy">PM Surya Ghar Subsidy</option>
                        <option value="UPPCL Net Metering">UPPCL Net Metering</option>
                        <option value="Solar Loan & EMI">Solar Loan &amp; EMI</option>
                        <option value="Commercial / Industrial Solar">
                          Commercial / Industrial Solar
                        </option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="faq-ask-question" className={labelClass}>
                        Your Question *
                      </label>
                      <textarea
                        id="faq-ask-question"
                        rows={3}
                        required
                        placeholder="Example: My monthly UPPCL bill is ₹4,500 in Gomti Nagar. Is 3 kW enough?"
                        value={askQuestion}
                        onChange={(e) => setAskQuestion(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <PrimaryButton
                      type="submit"
                      disabled={askStatus.type === 'submitting'}
                      className="w-full"
                    >
                      {askStatus.type === 'submitting' ? 'Sending...' : 'Send Question'}
                    </PrimaryButton>
                  </form>
                )}
              </div>

              <div className="p-6 rounded-2xl bg-[#102F42] text-white space-y-4">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#FBD40B]">
                  Direct Consultation
                </span>
                <h3 className="font-display text-xl font-extrabold">
                  Want Exact Roof Sizing?
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  Book a free rooftop assessment in Lucknow or chat directly with our engineers.
                </p>
                <div className="space-y-2.5 pt-1">
                  <PrimaryButton
                    onClick={() => openConsultation('Residential Solar')}
                    className="w-full"
                  >
                    Book Free Site Visit
                  </PrimaryButton>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={getPhoneHref()}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 px-3 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-[#FBD40B]" aria-hidden="true" />
                      <span>Call Us</span>
                    </a>
                    <a
                      href={getWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#217B3F] hover:bg-[#196332] px-3 py-2.5 text-xs font-semibold text-white transition-colors"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
                <p className="text-[11px] text-slate-300 pt-1">
                  Lucknow Support Hours: Mon–Sat, 9:30 AM – 6:30 PM ({settings.contactPhone})
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
