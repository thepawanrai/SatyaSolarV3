import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Mail, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { PrimaryButton } from '../components/ui/Button';

export interface PolicySection {
  heading: string;
  body: string;
}

export function LegalOverviewPage() {
  const { settings } = useSiteSettings();
  const contactEmail = settings.contactEmail || BRAND_CONFIG.contact.email;

  return (
    <>
      <SeoMeta
        title="Legal Information"
        description={`Corporate legal information, privacy policy, terms & conditions, and cancellation policy for ${settings.brandName}.`}
      />
      <PageBanner
        breadcrumbs={[{ label: 'Legal' }]}
        kicker="Corporate Governance"
        title="Legal & Policy Center"
        subtitle={`Official corporate disclosures and policy documents for ${settings.brandName}.`}
      />
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-3 text-sm text-[#475569] dark:text-[#CBD5E1]">
            <h2 className="font-display text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB] pb-1">
              Registered Business Information
            </h2>
            <p>
              <strong className="text-[#164059] dark:text-white">Brand Name:</strong>{' '}
              {settings.brandName}
            </p>
            <p>
              <strong className="text-[#164059] dark:text-white">Registered Office:</strong>{' '}
              {settings.officeAddress}
            </p>
            <p>
              <strong className="text-[#164059] dark:text-white">Telephone:</strong>{' '}
              {settings.contactPhone}
            </p>
            <p>
              <strong className="text-[#164059] dark:text-white">Support &amp; Policy Email:</strong>{' '}
              {contactEmail}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              to="/privacy-policy"
              className="p-6 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 hover:border-[#217B3F] dark:hover:border-[#FBD40B] transition-colors space-y-2"
            >
              <ShieldCheck className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                Privacy Policy
              </h3>
              <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                How we collect, protect, and use your inquiry, rooftop assessment, and referral data.
              </p>
            </Link>

            <Link
              to="/terms-and-conditions"
              className="p-6 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 hover:border-[#217B3F] dark:hover:border-[#FBD40B] transition-colors space-y-2"
            >
              <FileText className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                Terms &amp; Conditions
              </h3>
              <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                Terms covering calculator estimates, subsidies, net metering, warranties, and EPC contracts.
              </p>
            </Link>

            <Link
              to="/cancellation-policy"
              className="p-6 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 hover:border-[#217B3F] dark:hover:border-[#FBD40B] transition-colors space-y-2"
            >
              <FileText className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                Cancellation Policy
              </h3>
              <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                Guidelines for rescheduling site visits, order cancellations, and refund timelines.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function LegalDocumentLayout({
  slug,
  title,
  description,
  defaultSections,
}: {
  slug: string;
  title: string;
  description: string;
  defaultSections: PolicySection[];
}) {
  const { settings, getPhoneHref } = useSiteSettings();
  const contactEmail = settings.contactEmail || BRAND_CONFIG.contact.email;
  const [sections, setSections] = useState<PolicySection[]>(defaultSections);

  useEffect(() => {
    setSections(defaultSections);
    fetch(`/api/v1/pages/${encodeURIComponent(slug)}`)
      .then((r) => r.json())
      .then((d) => {
        if (
          d.page &&
          Array.isArray(d.page.sections) &&
          d.page.sections.length >= defaultSections.length
        ) {
          setSections(d.page.sections);
        }
      })
      .catch(() => {});
  }, [slug, defaultSections]);

  return (
    <>
      <SeoMeta title={title} description={description} />
      <PageBanner
        breadcrumbs={[{ label: 'Legal', to: '/legal' }, { label: title }]}
        kicker="Policy Document"
        title={title}
        subtitle={description}
      />
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Clean Document Sections */}
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {sections.map((sec) => (
              <article key={sec.heading} className="py-6 first:pt-0 last:pb-0 space-y-2.5">
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-[#CBD5E1] whitespace-pre-line">
                  {sec.body}
                </p>
              </article>
            ))}
          </div>

          {/* Policy & Grievance Contact Card */}
          <div className="p-6 sm:p-7 rounded-2xl bg-[#102F42] dark:bg-[#0B1526] text-white border border-[#164059] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                Questions About This Policy?
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                For clarifications, data correction or deletion requests, or order-related
                grievances, reach out to our Lucknow office team.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#FBD40B] shrink-0" aria-hidden="true" />
                  <span>{settings.officeAddress}</span>
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
              <a
                href={getPhoneHref()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FBD40B] hover:bg-[#E5BE00] text-[#102F42] text-xs font-bold px-4 py-2.5 whitespace-nowrap transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="font-mono-tabular">{settings.contactPhone}</span>
              </a>
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-[#FBD40B] text-white text-xs font-semibold px-4 py-2.5 whitespace-nowrap transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#FBD40B]" aria-hidden="true" />
                <span>{contactEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export const PRIVACY_POLICY_SECTIONS: PolicySection[] = [
  {
    heading: '1. Introduction & Scope',
    body: 'Satya Solar Solution (“we”, “our”, “us”) operates from SF 003, Parsvnath Plaza, Vibhuti Khund, Near Summit Building, Lucknow, Uttar Pradesh 206010. This Privacy Policy describes how we collect, use, store, and safeguard personal and property information submitted through our website, solar calculators, consultation request forms, referral and channel partner portals, maintenance help desk, and career applications.',
  },
  {
    heading: '2. Information We Collect',
    body: 'We collect only information you voluntarily provide when interacting with our services:\n• Contact & Identity Details: Full name, 10-digit mobile number, email address, city/locality, and business details (for channel partners).\n• Property & Energy Information: Roof area estimates, residential or commercial connection type, monthly electricity bill range, DISCOM name (such as UPPCL / MVVNL), and consumer account details when shared for subsidy or net-metering guidance.\n• Support & Recruitment Submissions: Fault descriptions, site photographs, and resumes voluntarily uploaded through our maintenance or careers pages.\n• Device & Preference Data: Essential local storage preferences (such as dark/light theme selection and consent preferences) and basic non-intrusive analytics where permitted.',
  },
  {
    heading: '3. How We Use Your Information',
    body: 'Submitted details are processed strictly to fulfill your requested services, including:\n• Scheduling complimentary rooftop site visits and shadow assessments in Lucknow and Uttar Pradesh.\n• Preparing accurate system sizing recommendations, BOM proposals, PM Surya Ghar subsidy estimates, and financing eligibility evaluations.\n• Coordinating official portal filings, DISCOM net-metering approvals, and bank/JanSamarth loan documentation when authorized by you.\n• Resolving post-installation warranty, inverter diagnostics, and preventive maintenance requests.\n• Contacting referred friends (only to introduce the requested solar consultation) and reviewing channel partner or job applications.',
  },
  {
    heading: '4. Information Sharing & Confidentiality',
    body: 'Satya Solar Solution does not sell, rent, or trade your phone number, email address, or personal records to unrelated telemarketers or third-party data brokers. Information may be shared strictly on a need-to-know basis with:\n• Official government, utility, and financing portals (such as PM Surya Ghar National Portal, UPNEDA, UPPCL / MVVNL, or JanSamarth / lending banks) specifically when required to process your chosen solar application.\n• Authorized OEM manufacturer service teams for solar panel or inverter warranty registration and technical diagnostics.\n• Secure website hosting, database, and notification service providers operating under strict confidentiality obligations.',
  },
  {
    heading: '5. Cookies & Browser Storage',
    body: 'Our website uses essential browser storage to remember interface preferences such as light/dark mode and cookie consent choices. Optional analytics measurements help us understand page performance and calculator usefulness without identifying individual visitors by name. You may clear or block cookies through your browser settings at any time.',
  },
  {
    heading: '6. Data Security & Retention',
    body: 'All website form submissions are transmitted over HTTPS encryption and stored with access restricted to authorized engineering, support, and administrative staff. Enquiry records are retained only as long as necessary to complete quotations, fulfil active installation warranties/AMC commitments, or comply with applicable Indian tax and statutory regulations.',
  },
  {
    heading: '7. Your Rights & Choices',
    body: 'In accordance with applicable Indian data protection principles, you may at any time request:\n• Confirmation or a summary of personal contact details you submitted through our forms.\n• Correction or updating of an inaccurate mobile number, email address, or property location.\n• Withdrawal from promotional follow-ups or deletion of your enquiry record (subject to active warranty or contractual retention requirements).\nTo exercise any of these rights, contact our Lucknow support desk at support@satyasolarsolution.com or call +91 9889285285.',
  },
  {
    heading: '8. Policy Updates & Grievance Redressal',
    body: 'We may update this Privacy Policy periodically to reflect regulatory updates or service enhancements. The revised date at the top of this page indicates the latest version. Any privacy concern or complaint sent to support@satyasolarsolution.com is reviewed by our Lucknow compliance coordinator within 7 working days.',
  },
];

export const TERMS_AND_CONDITIONS_SECTIONS: PolicySection[] = [
  {
    heading: '1. Acceptance of Terms',
    body: 'By accessing or using the Satya Solar Solution website, solar subsidy and EMI calculators, consultation booking forms, or partner portals, you agree to comply with these Terms & Conditions. If you are submitting details on behalf of a household, firm, or commercial institution, you confirm you are authorized to do so.',
  },
  {
    heading: '2. Indicative Website Content & Calculator Outputs',
    body: 'All figures displayed across our website—including solar capacity calculators, estimated monthly kWh generation, UPPCL / MVVNL bill savings, project cost ranges, payback periods, and reducing-balance EMI tables—are indicative planning estimates only. Final engineering specifications, structural mounting designs, inverter sizing, and commercial pricing are governed exclusively by a signed written quotation or EPC contract issued after an on-site inspection.',
  },
  {
    heading: '3. Government Subsidies & DISCOM Net Metering',
    body: 'Residential central subsidies under PM Surya Ghar: Muft Bijli Yojana (currently ₹30,000 for 1 kW, ₹60,000 for 2 kW, and capped at ₹78,000 for 3 kW and above) and bidirectional net-metering connections remain strictly governed by active MNRE, UPNEDA, and local DISCOM (UPPCL / MVVNL) policies, technical feasibility approvals, and DCR module compliance at the time of application. Satya Solar Solution assists with portal registration and documentation but cannot be held liable for government policy revisions or portal disbursement timelines.',
  },
  {
    heading: '4. Solar Loans & Third-Party Financing',
    body: 'Financing rates, down-payment options, tenure schedules, and credit approvals via JanSamarth, public-sector banks, or private NBFCs are evaluated solely at the lending institution’s discretion based on applicant KYC, credit history, and income documentation. EMI figures displayed on our Finance page are illustrative examples.',
  },
  {
    heading: '5. Electricity Generation & Bill Savings Disclaimer',
    body: 'Actual energy yield and monthly bill savings depend on roof orientation, local shading, seasonal weather across Uttar Pradesh, grid voltage stability, routine panel cleaning, sanctioned load limits, and electricity tariff changes. Complete zero billing is not guaranteed where fixed utility connection charges or night-time grid usage exceed exported daytime solar units.',
  },
  {
    heading: '6. Payments, Handover & Warranties',
    body: 'Project milestones, payment schedules, GST invoicing, and handover checklists are defined in each customer’s written proposal. Solar PV modules and inverters carry manufacturer OEM warranties (subject to serial-number verification and non-tampering conditions), while workmanship coverage follows the terms stated on your commissioning certificate.',
  },
  {
    heading: '7. Acceptable Use & Intellectual Property',
    body: 'All original content, calculators, custom layouts, and branding on this site belong to Satya Solar Solution; manufacturer partner logos remain trademarks of their respective owners. Users agree not to submit false referrals, spam inquiries, automated scraping requests, or unauthorized uploads through any website form.',
  },
  {
    heading: '8. Limitation of Liability & Governing Law',
    body: 'Satya Solar Solution is not liable for indirect losses, utility grid downtime, DISCOM meter stock delays, or force majeure events beyond reasonable operational control. These Terms & Conditions are governed by the laws of India, with exclusive jurisdiction vested in the competent courts of Lucknow, Uttar Pradesh.',
  },
];

export const CANCELLATION_POLICY_SECTIONS: PolicySection[] = [
  {
    heading: '1. Free Site Visit & Consultation Appointments',
    body: 'Consultation requests and rooftop inspection appointments in Lucknow and surrounding districts are completely complimentary. You may reschedule or cancel an upcoming engineer visit at zero cost prior to dispatch by calling +91 9889285285 or emailing support@satyasolarsolution.com.',
  },
  {
    heading: '2. Cancellation Before Material Procurement or Dispatch',
    body: 'If a confirmed solar project booking is cancelled in writing before solar panels, inverters, or mounting structures are dispatched or custom-fabricated—and before portal registration fees are incurred—any refundable advance paid to Satya Solar Solution will be processed back after deducting only verifiable administrative, third-party survey, or statutory portal charges already paid on the customer’s behalf.',
  },
  {
    heading: '3. Cancellation After Equipment Procurement or Delivery',
    body: 'Once DCR modules, inverters, cables, or custom-sized hot-dip galvanized mounting structures have been specifically procured, dispatched, or delivered to your rooftop site, cancellations are subject to actual logistics, OEM restocking, custom fabrication, and site civil/electrical labour costs incurred up to the date we receive written stop-work notice.',
  },
  {
    heading: '4. Non-Refundable Utility, Portal & Financing Fees',
    body: 'Payments deposited directly with UPPCL, MVVNL, UPNEDA, the PM Surya Ghar portal, or lending banks (including load-enhancement fees, bidirectional net-meter charges, inspection fees, or bank loan processing charges) are governed by the respective government authority or bank’s policy and cannot be refunded by Satya Solar Solution.',
  },
  {
    heading: '5. Cancellation Due to Site or DISCOM Non-Feasibility',
    body: 'If a post-booking structural audit or DISCOM technical feasibility evaluation shows that safe solar installation or grid synchronization cannot proceed as planned, Satya Solar Solution will first recommend a compliant alternative system configuration. If no feasible alternative works, any unutilized customer booking balance will be refunded transparently per written project terms.',
  },
  {
    heading: '6. Refund Timeline & Payment Mode',
    body: 'Approved refunds are initiated within 7 to 14 business days from written cancellation confirmation and verification of customer bank details. Refunds are issued strictly via NEFT, RTGS, IMPS, UPI, or the original banking payment instrument to the contracting customer’s account—no cash refunds are issued.',
  },
  {
    heading: '7. How to Request a Cancellation or Reschedule',
    body: 'To cancel or reschedule a visit or project order, please send a written request from your registered email to support@satyasolarsolution.com (or call +91 9889285285 for immediate assistance) mentioning:\n• Customer / Applicant Full Name\n• Registered 10-Digit Mobile Number\n• Quotation or Project Reference Number\n• Reason for Rescheduling or Cancellation',
  },
];

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      slug="privacy-policy"
      title="Privacy Policy"
      description="How Satya Solar Solution collects, uses, safeguards, and respects enquiry and rooftop solar data submitted through our website."
      defaultSections={PRIVACY_POLICY_SECTIONS}
    />
  );
}

export function TermsPage() {
  return (
    <LegalDocumentLayout
      slug="terms-and-conditions"
      title="Terms & Conditions"
      description="Terms governing website calculators, indicative solar estimates, PM Surya Ghar subsidies, financing guidance, warranties, and EPC services."
      defaultSections={TERMS_AND_CONDITIONS_SECTIONS}
    />
  );
}

export function CancellationPolicyPage() {
  return (
    <LegalDocumentLayout
      slug="cancellation-policy"
      title="Cancellation Policy"
      description="Clear guidelines for rescheduling site visits, project order cancellations, non-refundable utility fees, and refund timelines."
      defaultSections={CANCELLATION_POLICY_SECTIONS}
    />
  );
}

export function NotFoundPage() {
  return (
    <>
      <SeoMeta
        title="Page Not Found"
        description="The requested page could not be found on Satya Solar Solution."
      />
      <section className="py-20 lg:py-28 text-center px-4">
        <div className="max-w-lg mx-auto space-y-5">
          <p className="font-mono-tabular text-sm font-bold text-[#217B3F] dark:text-[#63A838]">
            404
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
            Page Not Found
          </h1>
          <p className="text-base text-[#64748B] dark:text-[#CBD5E1]">
            The page you are looking for does not exist or may have moved.
          </p>
          <div className="pt-2">
            <PrimaryButton to="/">Return to Homepage</PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
}
