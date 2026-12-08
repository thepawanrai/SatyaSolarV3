import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  BadgeIndianRupee,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  Info,
  Landmark,
  PhoneCall,
  ShieldCheck,
  TrendingDown,
  Wallet,
} from 'lucide-react';
import { FINANCE_PARTNERS } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { OutlineButton, PrimaryButton, SecondaryButton } from '../components/ui/Button';

const STATES_LIST = [
  'Uttar Pradesh',
  'Delhi',
  'Uttarakhand',
  'Bihar',
  'Madhya Pradesh',
  'Maharashtra',
  'Karnataka',
  'Other Indian State',
];

const LOAN_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Survey & Official Quote',
    desc: 'Our Lucknow engineers assess your rooftop and prepare a compliant BOM quotation matched to your sanctioned electricity load.',
  },
  {
    step: '02',
    title: 'JanSamarth / Bank Submission',
    desc: 'We assist with digital KYC, electricity bill verification, and uploading your solar loan application on JanSamarth or partner bank desks.',
  },
  {
    step: '03',
    title: 'Fast Approval & Installation',
    desc: 'Upon sanction, we complete DCR-compliant rooftop installation and bidirectional net metering without delays.',
  },
  {
    step: '04',
    title: 'DBT Subsidy Loan Adjustment',
    desc: 'Your PM Surya Ghar subsidy (up to ₹78,000) can offset principal or reimburse directly, keeping EMIs comfortable.',
  },
];

const LOAN_DOCS = [
  {
    title: 'Aadhaar & PAN Card',
    desc: 'Standard KYC verification matching your electricity bill holder details.',
  },
  {
    title: 'Latest Electricity Bill',
    desc: 'Recent UPPCL / MVVNL / DISCOM bill displaying consumer number & sanctioned load.',
  },
  {
    title: 'Bank Statement (6 Months)',
    desc: 'Recent account statement or salary/ITR proof as required by your lender.',
  },
  {
    title: 'Rooftop Ownership & Quote',
    desc: 'Property ownership proof alongside Satya Solar Solution’s system quotation.',
  },
];

function formatInr(value: number): string {
  return Math.round(value).toLocaleString('en-IN');
}

function getResidentialSubsidy(kw: number): number {
  if (kw <= 0) return 0;
  if (kw === 1) return 30000;
  if (kw === 2) return 60000;
  return 78000;
}

interface RangeSliderFieldProps {
  id: string;
  label: string;
  valueLabel: string;
  min: number;
  max: number;
  step: number;
  value: number;
  leftLabel: string;
  rightLabel: string;
  onChange: (next: number) => void;
}

function RangeSliderField({
  id,
  label,
  valueLabel,
  min,
  max,
  step,
  value,
  leftLabel,
  rightLabel,
  onChange,
}: RangeSliderFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-[#164059] dark:text-[#F9FAFB]">
          {label}
        </label>
        <span className="font-mono-tabular text-sm font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
          {valueLabel}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2.5 rounded-lg appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-[#217B3F] dark:accent-[#FBD40B]"
      />
      <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
}

export function FinancePage() {
  const { openConsultation } = useConsultation();
  const { settings, getPhoneHref } = useSiteSettings();

  // Check Your Subsidy Eligibility state
  const [selectedState, setSelectedState] = useState('Uttar Pradesh');
  const [connectionType, setConnectionType] = useState<'Residential' | 'Commercial'>('Residential');
  const [rooftopArea, setRooftopArea] = useState('500');
  const [eligibilityFeedback, setEligibilityFeedback] = useState('');

  const eligibilityResult = useMemo(() => {
    const areaNum = Number(rooftopArea.replace(/[^\d.]/g, ''));
    if (!selectedState || !Number.isFinite(areaNum) || areaNum < 100) {
      return null;
    }
    const approxKw = Math.min(10, Math.max(1, Math.floor(areaNum / 100)));
    const subsidyAmount = connectionType === 'Residential' ? getResidentialSubsidy(approxKw) : 0;
    return {
      approxKw,
      subsidyAmount,
      isResidential: connectionType === 'Residential',
    };
  }, [selectedState, connectionType, rooftopArea]);

  const handleCheckEligibility = () => {
    const areaNum = Number(rooftopArea.replace(/[^\d.]/g, ''));
    if (!selectedState) {
      setEligibilityFeedback('Please select your state first.');
      return;
    }
    if (!Number.isFinite(areaNum) || areaNum < 100) {
      setEligibilityFeedback('Please enter at least 100 sq ft of shadow-free rooftop area (100 sq ft per kW).');
      return;
    }
    setEligibilityFeedback('');
  };

  // Easy EMI Options state
  const [systemCost, setSystemCost] = useState(200000);
  const [downPayment, setDownPayment] = useState(0);
  const [tenureYears, setTenureYears] = useState(5);
  const [interestRate, setInterestRate] = useState(7);
  const [avgMonthlyBillSavings, setAvgMonthlyBillSavings] = useState(7500);

  const handleSystemCostChange = (nextCost: number) => {
    setSystemCost(nextCost);
    if (downPayment > nextCost) {
      setDownPayment(nextCost);
    }
  };

  const emiMetrics = useMemo(() => {
    const principal = Math.max(0, systemCost - downPayment);
    const monthlyRate = interestRate / 100 / 12;
    const months = Math.max(1, tenureYears * 12);

    if (principal === 0) {
      return {
        emi: 0,
        principal: 0,
        totalInterest: 0,
        totalPayable: 0,
      };
    }

    const rawEmi =
      monthlyRate === 0
        ? principal / months
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);

    const emi = Math.round(rawEmi);
    const totalPayable = emi * months;
    const totalInterest = Math.max(0, totalPayable - principal);

    return {
      emi,
      principal,
      totalInterest,
      totalPayable,
    };
  }, [systemCost, downPayment, tenureYears, interestRate]);

  const netMonthlySavings = avgMonthlyBillSavings - emiMetrics.emi;

  return (
    <>
      <SeoMeta
        title="Solar Finance, Subsidy Eligibility & Easy EMI Options Lucknow"
        description="Explore solar loans via JanSamarth and leading banks, check your PM Surya Ghar subsidy eligibility, and calculate monthly solar EMIs with Satya Solar Solution in Lucknow."
      />

      <PageBanner title="Solar Finance, Subsidy & Easy EMI" />

      {/* 1. Overview & Financing Programs */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#164059] dark:text-[#F9FAFB]">
                Switch to Solar Without Heavy Upfront Cost
              </h2>
              <p className="text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                Satya Solar Solution coordinates end-to-end solar financing across public-sector
                banks, the national JanSamarth portal, and trusted NBFC lenders in Lucknow and Uttar
                Pradesh—so your monthly power bill savings help pay off your rooftop solar system.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <PrimaryButton href="#check-subsidy-eligibility">
                  Check Subsidy Eligibility
                </PrimaryButton>
                <OutlineButton href="#easy-emi-options">
                  Calculate Easy EMI
                </OutlineButton>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-1.5">
                <Wallet className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <div className="font-mono-tabular text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Zero / Low
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                  Down-payment solar loan options available
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-1.5">
                <Landmark className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <div className="font-mono-tabular text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  5.75% – 7.5%
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                  Indicative JanSamarth residential rates
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-1.5">
                <Clock className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <div className="font-mono-tabular text-xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  1 – 10 Years
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                  Flexible monthly EMI repayment tenures
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/25 dark:border-slate-700 space-y-1.5">
                <ShieldCheck className="w-5 h-5 text-[#217B3F] dark:text-[#FBD40B]" aria-hidden="true" />
                <div className="font-mono-tabular text-xl font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
                  Up to ₹78,000
                </div>
                <p className="text-xs text-[#164059]/85 dark:text-[#CBD5E1]">
                  PM Surya Ghar central residential subsidy
                </p>
              </div>
            </div>
          </div>

          {/* Financing Programs */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {FINANCE_PARTNERS.map((program) => (
              <div
                key={program.id}
                className="rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="w-10 h-10 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#164059] dark:text-[#FBD40B]">
                      <Landmark className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#217B3F] dark:text-[#63A838]">
                      {program.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {program.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {program.summary}
                  </p>
                </div>

                <ul className="pt-4 border-t border-slate-200/80 dark:border-slate-700 space-y-2">
                  {program.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-[#164059]/90 dark:text-[#CBD5E1]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Check Your Subsidy Eligibility */}
      <section
        id="check-subsidy-eligibility"
        className="py-12 lg:py-16 bg-white dark:bg-[#1F2937]/60 border-y border-slate-200/80 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#FBD40B]">
              <BadgeCheck className="w-4 h-4" aria-hidden="true" />
              <span>Government Subsidy</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#164059] dark:text-[#F9FAFB]">
              Check Your Subsidy Eligibility
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1]">
              Find out how much government subsidy you can get for your solar installation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Card: Enter Your Details */}
            <div className="rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <h3 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Enter Your Details
                </h3>

                <div>
                  <label
                    htmlFor="sub-state"
                    className="block text-sm font-semibold text-[#164059] dark:text-[#CBD5E1] mb-2"
                  >
                    Select Your State
                  </label>
                  <select
                    id="sub-state"
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-4 py-3 text-sm sm:text-base text-[#164059] dark:text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#FBD40B]"
                  >
                    {STATES_LIST.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#164059] dark:text-[#CBD5E1] mb-2">
                    Connection Type
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Residential', 'Commercial'] as const).map((type) => {
                      const active = connectionType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setConnectionType(type)}
                          className={`px-4 py-3 rounded-xl text-sm font-bold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#102F42] dark:bg-[#FBD40B] text-white dark:text-[#102F42] border-[#102F42] dark:border-[#FBD40B]'
                              : 'bg-white dark:bg-[#1F2937] text-[#164059] dark:text-[#CBD5E1] border-slate-200 dark:border-slate-600 hover:border-[#217B3F]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="sub-area"
                    className="block text-sm font-semibold text-[#164059] dark:text-[#CBD5E1] mb-2"
                  >
                    Available Rooftop Area (sq ft)
                  </label>
                  <input
                    id="sub-area"
                    type="number"
                    min={100}
                    step={50}
                    value={rooftopArea}
                    onChange={(e) => setRooftopArea(e.target.value)}
                    placeholder="500"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-4 py-3 text-sm sm:text-base text-[#164059] dark:text-[#F9FAFB] focus:outline-none focus:ring-2 focus:ring-[#FBD40B]"
                  />
                  <p className="mt-1.5 text-xs text-[#64748B] dark:text-slate-400">
                    100 sq ft of shadow-free roof space required per kW
                  </p>
                </div>

                {eligibilityFeedback ? (
                  <p className="text-xs font-semibold text-red-600 dark:text-red-300">
                    {eligibilityFeedback}
                  </p>
                ) : null}

                <PrimaryButton type="button" onClick={handleCheckEligibility} className="w-full">
                  Check Eligibility
                </PrimaryButton>
              </div>

              <div className="rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 p-4 flex items-start gap-3">
                <Info
                  className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                    End-to-End Subsidy Assistance
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    “We don’t just inform you about subsidies — we assist with end-to-end
                    documentation, portal filing, and DISCOM approvals as part of our service
                    commitment.”
                  </p>
                </div>
              </div>
            </div>

            {/* Right Card: Eligibility Result */}
            <div className="rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 p-6 sm:p-8 flex flex-col justify-between">
              {!eligibilityResult ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#EAF5EE] dark:bg-[#1F2937] flex items-center justify-center text-[#217B3F] dark:text-[#FBD40B]">
                    <BadgeCheck className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                    Enter at least 100 sq ft to check eligibility
                  </h3>
                  <p className="text-sm text-[#64748B] dark:text-[#CBD5E1] max-w-sm">
                    Adjust your state, connection type, and rooftop area to view your estimated
                    system capacity and central government subsidy.
                  </p>
                </div>
              ) : !eligibilityResult.isResidential ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-5">
                  <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <Building2 className="w-8 h-8" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                      Residential Subsidy Not Applicable
                    </h3>
                    <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1] max-w-md mx-auto">
                      For {selectedState} commercial connections, PM Surya Ghar residential subsidy
                      does not apply. Instead, commercial installations up to{' '}
                      <strong className="text-[#164059] dark:text-white">
                        {eligibilityResult.approxKw} kW+
                      </strong>{' '}
                      qualify for <strong className="text-[#217B3F] dark:text-[#FBD40B]">40% Accelerated Depreciation</strong>{' '}
                      tax benefits and MSME equipment loans.
                    </p>
                  </div>
                  <PrimaryButton onClick={() => openConsultation('Commercial Solar Finance')}>
                    Explore Commercial Solar Finance
                  </PrimaryButton>
                </div>
              ) : (
                <div className="h-full flex flex-col justify-between space-y-6">
                  <div className="space-y-6">
                    <div className="flex items-center gap-3">
                      <CheckCircle2
                        className="w-8 h-8 text-[#217B3F] dark:text-[#63A838] shrink-0"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                          You’re Eligible!
                        </h3>
                        <p className="text-xs text-[#64748B] dark:text-slate-400">
                          {selectedState} · Domestic Residential Connection
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700">
                        <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">
                          Recommended System Size
                        </div>
                        <div className="mt-1 font-mono-tabular text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                          {eligibilityResult.approxKw} kW
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#EAF5EE] dark:bg-[#217B3F]/20 border border-[#217B3F]/25">
                        <div className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                          Central Subsidy Amount
                        </div>
                        <div className="mt-1 font-mono-tabular text-3xl font-extrabold text-[#217B3F] dark:text-[#FBD40B]">
                          ₹{formatInr(eligibilityResult.subsidyAmount)}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] p-4 text-xs sm:text-sm leading-relaxed text-[#164059] dark:text-[#CBD5E1]">
                      Central Government subsidy under PM Surya Ghar: Muft Bijli Yojana provides
                      ₹30,000 for 1 kW, ₹60,000 for 2 kW, and is capped at ₹78,000 for residential
                      rooftop solar systems of 3 kW and above.
                    </div>

                    <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 space-y-2.5">
                      <div className="flex items-center gap-2 text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                        <FileCheck2 className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                        <span>Required Documents for Subsidy</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-[#475569] dark:text-[#CBD5E1]">
                        {['Electricity Bill', 'Aadhaar Card', 'Bank / Cancelled Cheque', 'Rooftop Ownership Proof'].map(
                          (doc) => (
                            <div key={doc} className="flex items-center gap-1.5">
                              <CheckCircle2
                                className="w-3.5 h-3.5 text-[#217B3F] dark:text-[#63A838] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{doc}</span>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <p className="text-xs text-[#64748B] dark:text-slate-400">
                      Our team handles your portal registration, DISCOM feasibility, and DBT
                      subsidy submission end-to-end.
                    </p>
                    <SecondaryButton
                      onClick={() => openConsultation('PM Surya Ghar Subsidy & Solar Loan')}
                      className="w-full"
                    >
                      Apply for Subsidy &amp; Survey
                    </SecondaryButton>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Easy EMI Options */}
      <section id="easy-emi-options" className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#FBD40B]">
              <CreditCard className="w-4 h-4" aria-hidden="true" />
              <span>Flexible Financing</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#164059] dark:text-[#F9FAFB]">
              Easy EMI Options
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1]">
              Go solar with zero down payment. Your monthly EMI can be lower than your current
              electricity bill!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left Card: Calculate Your EMI Sliders */}
            <div className="rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 p-6 sm:p-8 space-y-6">
              <h3 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                Calculate Your EMI
              </h3>

              <div className="space-y-6">
                <RangeSliderField
                  id="emi-system-cost"
                  label="System Cost (₹)"
                  valueLabel={`₹${formatInr(systemCost)}`}
                  min={100000}
                  max={1000000}
                  step={10000}
                  value={systemCost}
                  leftLabel="₹1L"
                  rightLabel="₹10L"
                  onChange={handleSystemCostChange}
                />

                <RangeSliderField
                  id="emi-down-payment"
                  label="Down Payment (₹)"
                  valueLabel={`₹${formatInr(downPayment)}`}
                  min={0}
                  max={systemCost}
                  step={5000}
                  value={downPayment}
                  leftLabel="₹0 (Zero Down Payment)"
                  rightLabel={`₹${formatInr(systemCost)}`}
                  onChange={setDownPayment}
                />

                <RangeSliderField
                  id="emi-tenure"
                  label="Loan Tenure (Years)"
                  valueLabel={`${tenureYears} ${tenureYears === 1 ? 'year' : 'years'}`}
                  min={1}
                  max={10}
                  step={1}
                  value={tenureYears}
                  leftLabel="1 year"
                  rightLabel="10 years"
                  onChange={setTenureYears}
                />

                <RangeSliderField
                  id="emi-interest"
                  label="Interest Rate (% p.a.)"
                  valueLabel={`${interestRate}% p.a.`}
                  min={5.75}
                  max={15}
                  step={0.25}
                  value={interestRate}
                  leftLabel="5.75%"
                  rightLabel="15%"
                  onChange={setInterestRate}
                />

                <RangeSliderField
                  id="emi-monthly-savings"
                  label="Estimated Monthly Electricity Savings (₹)"
                  valueLabel={`₹${formatInr(avgMonthlyBillSavings)}/mo`}
                  min={1500}
                  max={25000}
                  step={500}
                  value={avgMonthlyBillSavings}
                  leftLabel="₹1,500"
                  rightLabel="₹25,000"
                  onChange={setAvgMonthlyBillSavings}
                />
              </div>

              <p className="pt-4 border-t border-slate-200 dark:border-slate-700 text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
                The figures above are for illustrative purposes only, calculated at {interestRate}%
                p.a. on a reducing balance. Actual loan terms, interest rates, approval, processing
                fees, and energy savings are subject to bank/lender discretion and site conditions.
              </p>
            </div>

            {/* Right Column: Monthly EMI Card + Net Savings Card */}
            <div className="space-y-6">
              <div className="rounded-2xl bg-[#102F42] dark:bg-[#0B1526] text-white p-6 sm:p-8 border border-[#164059]">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-white">Your Monthly EMI</h3>
                  <BadgeIndianRupee className="w-5 h-5 text-[#FBD40B]" aria-hidden="true" />
                </div>

                <div className="my-6 text-center">
                  <div className="font-mono-tabular text-4xl sm:text-5xl font-extrabold text-[#FBD40B]">
                    ₹{formatInr(emiMetrics.emi)}
                  </div>
                  <div className="mt-1.5 text-sm text-slate-200">
                    per month for {tenureYears} {tenureYears === 1 ? 'year' : 'years'}
                  </div>
                </div>

                <div className="space-y-3 text-sm pt-4 border-t border-white/15">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Principal Loan Amount</span>
                    <span className="font-mono-tabular font-semibold text-white">
                      ₹{formatInr(emiMetrics.principal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Total Interest Payable</span>
                    <span className="font-mono-tabular font-semibold text-white">
                      ₹{formatInr(emiMetrics.totalInterest)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <span className="font-semibold text-white">Total Amount Payable</span>
                    <span className="font-mono-tabular font-bold text-[#FDE45C]">
                      ₹{formatInr(emiMetrics.totalPayable)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                  <TrendingDown className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                  <span>Your Net Monthly Comparison</span>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#64748B] dark:text-[#CBD5E1]">
                      Avg. Monthly Electricity Savings
                    </span>
                    <span className="font-mono-tabular font-bold text-[#217B3F] dark:text-[#63A838]">
                      ₹{formatInr(avgMonthlyBillSavings)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#64748B] dark:text-[#CBD5E1]">Monthly EMI Payment</span>
                    <span className="font-mono-tabular font-bold text-[#164059] dark:text-[#F9FAFB]">
                      - ₹{formatInr(emiMetrics.emi)}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                    Net Monthly Savings
                  </span>
                  <span
                    className={`font-mono-tabular text-2xl font-extrabold ${
                      netMonthlySavings >= 0
                        ? 'text-[#217B3F] dark:text-[#63A838]'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {netMonthlySavings >= 0 ? '+' : '-'} ₹{formatInr(Math.abs(netMonthlySavings))}
                  </span>
                </div>

                <div
                  className={`rounded-xl px-4 py-3.5 text-xs sm:text-sm leading-relaxed ${
                    netMonthlySavings >= 0
                      ? 'bg-[#EAF5EE] dark:bg-[#217B3F]/20 text-[#175E2E] dark:text-[#A7F3D0]'
                      : 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-200'
                  }`}
                >
                  {netMonthlySavings >= 0
                    ? `You'll still save ₹${formatInr(netMonthlySavings)} per month even while paying your solar EMI!`
                    : `Your EMI is higher than monthly savings by ₹${formatInr(Math.abs(netMonthlySavings))}. Try increasing your down payment or choosing a longer tenure.`}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <PrimaryButton
                    onClick={() => openConsultation('Solar Loan / Easy EMI')}
                    className="flex-1"
                  >
                    Apply for Easy Solar EMI
                  </PrimaryButton>
                  <OutlineButton href={getPhoneHref()}>
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    {settings.contactPhone}
                  </OutlineButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Loan Documents & 4-Step Financing Workflow */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#1F2937]/60 border-t border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-1.5">
                <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                  Documents &amp; Simple 4-Step Loan Approval
                </h2>
                <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                  Minimal documentation with coordinated guidance from our Lucknow finance desk.
                </p>
              </div>
              <Link
                to="/pm-surya-ghar-yojana"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#FBD40B] hover:underline shrink-0"
              >
                <span>View Complete PM Surya Ghar Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {LOAN_DOCS.map((doc) => (
                <div
                  key={doc.title}
                  className="p-4 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 flex items-start gap-3"
                >
                  <FileCheck2
                    className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {doc.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mt-1">
                      {doc.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {LOAN_PROCESS_STEPS.map((item) => (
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
