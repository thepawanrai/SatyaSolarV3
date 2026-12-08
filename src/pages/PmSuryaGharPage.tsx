import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck2,
  Home,
  Info,
  Leaf,
  PhoneCall,
  ShieldCheck,
  Sun,
  TrendingUp,
  Wrench,
  Zap,
} from 'lucide-react';
import { PM_SURYA_GHAR_FAQS } from '../data/siteContent';
import { BRAND_CONFIG } from '../config/brand';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { OutlineButton, PrimaryButton, SecondaryButton } from '../components/ui/Button';

interface SubsidyRow {
  capacity: string;
  indicativeCost: string;
  subsidyAmount: string;
  netCost: string;
  appliances: string;
  roofArea: string;
}

const SUBSIDY_TIERS: SubsidyRow[] = [
  {
    capacity: '1 kW',
    indicativeCost: '₹60,000 – ₹70,000',
    subsidyAmount: '₹30,000',
    netCost: '₹30,000 – ₹40,000',
    appliances: '4–5 LED Lights, 3 Ceiling Fans, 1 LED TV, 1 Refrigerator, Wi-Fi Router',
    roofArea: '100 sq ft',
  },
  {
    capacity: '2 kW',
    indicativeCost: '₹1,20,000 – ₹1,40,000',
    subsidyAmount: '₹60,000',
    netCost: '₹60,000 – ₹80,000',
    appliances: '6–8 Lights, 4 Fans, TV, Refrigerator, Washing Machine, Water Purifier',
    roofArea: '200 sq ft',
  },
  {
    capacity: '3 kW',
    indicativeCost: '₹1,80,000 – ₹2,00,000',
    subsidyAmount: '₹78,000',
    netCost: '₹1,02,000 – ₹1,22,000',
    appliances: '1 Split AC (1.5 Ton), Refrigerator, Washing Machine, Lights, Fans & Kitchen Loads',
    roofArea: '300 sq ft',
  },
  {
    capacity: '4 kW',
    indicativeCost: '₹2,40,000 – ₹2,65,000',
    subsidyAmount: '₹78,000',
    netCost: '₹1,62,000 – ₹1,87,000',
    appliances: '1–2 ACs, Refrigerator, Washing Machine, Geyser/Mixer & Complete 3BHK Home Load',
    roofArea: '400 sq ft',
  },
  {
    capacity: '5 kW',
    indicativeCost: '₹3,00,000 – ₹3,30,000',
    subsidyAmount: '₹78,000',
    netCost: '₹2,22,000 – ₹2,52,000',
    appliances: '2 ACs, Double-Door Fridge, Submersible Pump, Microwave & Full Household Load',
    roofArea: '500 sq ft',
  },
  {
    capacity: '6 kW',
    indicativeCost: '₹3,60,000 – ₹3,95,000',
    subsidyAmount: '₹78,000',
    netCost: '₹2,82,000 – ₹3,17,000',
    appliances: '2–3 ACs, Home Office Equipment, Heavy Kitchen Appliances & Water Motor',
    roofArea: '600 sq ft',
  },
  {
    capacity: '8 kW',
    indicativeCost: '₹4,80,000 – ₹5,20,000',
    subsidyAmount: '₹78,000',
    netCost: '₹4,02,000 – ₹4,42,000',
    appliances: '3–4 ACs, Large Duplex / Independent Bungalow & EV Home Charger Support',
    roofArea: '800 sq ft',
  },
];

const KEY_BENEFITS = [
  {
    icon: Banknote,
    title: 'Direct Subsidy up to ₹78,000',
    desc: 'Receive central financial assistance directly into your bank account via DBT for residential installations up to 3 kW and above.',
  },
  {
    icon: Zap,
    title: 'Sharp Drop in Monthly Power Bills',
    desc: 'Offset daytime electricity usage through solar generation and export surplus units to your DISCOM via net metering.',
  },
  {
    icon: ShieldCheck,
    title: '25+ Years Performance Life',
    desc: 'DCR-compliant Tier-1 solar modules deliver dependable generation across decades with long-term output warranties.',
  },
  {
    icon: TrendingUp,
    title: 'Protection Against Tariff Hikes',
    desc: 'Lock in predictable clean energy costs on your own roof instead of absorbing recurring utility rate increases.',
  },
  {
    icon: Home,
    title: 'Higher Property Value',
    desc: 'Modern, energy-independent homes with approved net-metered rooftop plants command stronger residential value.',
  },
  {
    icon: Leaf,
    title: 'Clean Energy for Lucknow',
    desc: 'Cut household carbon footprint every month using silent, low-maintenance rooftop solar generation.',
  },
];

const ELIGIBILITY_CRITERIA = [
  {
    title: 'Indian Residential Homeowners',
    desc: 'Available to Indian citizens installing grid-connected rooftop solar on residential properties.',
  },
  {
    title: 'Suitable Rooftop Ownership',
    desc: 'You must own a home with an unshaded, structurally sound roof space ready for panel mounting.',
  },
  {
    title: 'Active Domestic Grid Connection',
    desc: 'The property must hold a valid residential electricity connection in the applicant’s name.',
  },
  {
    title: 'Registered DISCOM Consumer',
    desc: 'Must be registered with your local electricity distribution company (such as UPPCL / MVVNL in Lucknow & UP).',
  },
];

const REQUIRED_DOCUMENTS = [
  {
    title: 'Aadhaar Card',
    desc: 'Identity verification matching the residential applicant details.',
  },
  {
    title: 'Latest Electricity Bill',
    desc: 'Recent UPPCL / MVVNL domestic bill showing Consumer Account Number & sanctioned load.',
  },
  {
    title: 'Bank Account / Cancelled Cheque',
    desc: 'Active savings bank details (IFSC & account number) for DBT subsidy transfer.',
  },
  {
    title: 'Address Proof',
    desc: 'Residential verification matching the rooftop installation address.',
  },
  {
    title: 'Active Mobile Number & Email',
    desc: 'Required for OTP verification and live status updates from the national portal.',
  },
  {
    title: 'Passport-Size Photograph',
    desc: 'Recent colour photograph of the primary electricity connection holder.',
  },
  {
    title: 'Rooftop Ownership Document',
    desc: 'House registry, tax receipt, or property ownership proof as requested by DISCOM.',
  },
];

const APPLICATION_STEPS = [
  {
    step: '01',
    title: 'Register on National Portal',
    timeline: '1–2 Days',
    desc: 'Create an account on the official PM Surya Ghar: Muft Bijli Yojana portal using your state, DISCOM (e.g., MVVNL / UPPCL), consumer number, and mobile OTP.',
  },
  {
    step: '02',
    title: 'Apply for Rooftop Feasibility',
    timeline: '3–5 Days',
    desc: 'Submit your residential solar capacity request and wait for technical feasibility approval from your local electricity distribution utility.',
  },
  {
    step: '03',
    title: 'Select Registered Vendor & Install',
    timeline: '5–10 Days',
    desc: 'Choose Satya Solar Solution to execute your site survey, structural design, and installation using ALMM & DCR-compliant solar modules and certified inverters.',
  },
  {
    step: '04',
    title: 'Upload Plant Details & Apply for Net Meter',
    timeline: '2–3 Days',
    desc: 'Submit module serial numbers, inverter specifications, plant photographs, and net-metering request on the portal after installation.',
  },
  {
    step: '05',
    title: 'DISCOM Inspection & Bidirectional Meter',
    timeline: '10–15 Days',
    desc: 'Utility engineers inspect earthing, safety gear, and module compliance before installing the bidirectional net meter.',
  },
  {
    step: '06',
    title: 'Commissioning Certificate Issued',
    timeline: '3–5 Days',
    desc: 'Once the net meter is active, the commissioning certificate is generated on the portal and you submit cancelled cheque / bank details.',
  },
  {
    step: '07',
    title: 'DBT Subsidy Credited to Bank',
    timeline: '30–45 Days',
    desc: 'After final portal verification, the eligible subsidy amount is transferred directly into your linked bank account.',
  },
];

const PRE_INSTALL_CHECKLIST = [
  'Ensure 100 sq ft per kW of unshaded, south-facing or shadow-free rooftop area free from parapet or tree shade.',
  'Review your existing sanctioned load on the electricity bill; load enhancement can be requested if installing higher kW capacity.',
  'Confirm only ALMM-approved and DCR (Domestic Content Requirement) solar modules are installed to qualify for residential subsidy.',
  'Verify bidirectional net-metering policy compatibility with your local UPPCL / MVVNL sub-station.',
  'Demand certified ACDB, DCDB, surge protection devices (SPD), and dedicated copper/chemical earthing for electrical safety.',
  'Choose hot-dip galvanized elevated or flush mounting structures engineered for wind loads and zero roof leakage.',
  'Work with an experienced Lucknow EPC team that handles engineering, documentation, and post-installation service locally.',
];

const NET_METERING_FLOW = [
  {
    phase: 'Daytime Generation',
    icon: Sun,
    desc: 'Your rooftop solar panels convert sunlight into electricity to power household appliances first.',
  },
  {
    phase: 'Surplus Grid Export',
    icon: ArrowRight,
    desc: 'Extra units generated during sunny afternoon hours automatically flow back into the DISCOM grid through your net meter.',
  },
  {
    phase: 'Night Draw & Net Billing',
    icon: Zap,
    desc: 'At night, your home draws grid electricity; the net meter bills you only for net units consumed minus exported solar units.',
  },
];

const SATYA_ADVANTAGES = [
  {
    icon: BadgeCheck,
    title: 'DCR & ALMM Compliant Hardware',
    desc: 'We supply genuine Tier-1 DCR solar panels and certified grid-tied inverters approved for PM Surya Ghar subsidy claims.',
  },
  {
    icon: FileCheck2,
    title: 'End-to-End Portal & DISCOM Guidance',
    desc: 'From national portal registration to MVVNL/UPPCL feasibility, net-metering paperwork, and commissioning uploads, we guide every step.',
  },
  {
    icon: Wrench,
    title: 'Leak-Proof Lucknow Engineering',
    desc: 'Precision-mounted hot-dip galvanized structures, proper chemical earthing, and neat DC/AC cabling built for UP weather.',
  },
  {
    icon: Clock,
    title: 'Dedicated Local Support Team',
    desc: 'Based right in Lucknow, our service engineers remain accessible long after commissioning for cleaning advice and inverter support.',
  },
];

export function PmSuryaGharPage() {
  const { openConsultation } = useConsultation();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      <SeoMeta
        title="PM Surya Ghar: Muft Bijli Yojana Lucknow - Subsidy, Eligibility & Process"
        description="Complete PM Surya Ghar: Muft Bijli Yojana guide for Lucknow homeowners. Check 1 kW–8 kW subsidy slabs up to ₹78,000, eligibility, required documents, 7-step application workflow, and net metering."
      />

      <PageBanner title="PM Surya Ghar: Muft Bijli Yojana" />

      {/* 1. Scheme Overview & Key Benefits */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#164059] dark:text-[#F9FAFB]">
                What is PM Surya Ghar: Muft Bijli Yojana?
              </h2>
              <p className="text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                PM Surya Ghar: Muft Bijli Yojana is a central government rooftop solar programme
                launched to help Indian residential households generate clean electricity from their
                own rooftops and bring down monthly power bills significantly.
              </p>
              <p className="text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                Under this scheme, eligible homeowners in Lucknow and across Uttar Pradesh receive
                direct bank transfer (DBT) financial subsidies of up to{' '}
                <strong className="text-[#164059] dark:text-[#FBD40B]">₹78,000</strong> when
                installing grid-connected residential solar systems using approved DCR solar modules
                and net metering.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <PrimaryButton onClick={() => openConsultation('PM Surya Ghar Yojana')}>
                  Apply with Satya Solar
                </PrimaryButton>
                <OutlineButton to="/#solar-calculator-intro">
                  <Calculator className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                  Calculate Your Subsidy
                </OutlineButton>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                  <Banknote className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Quick Subsidy Snapshot
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">1 kW System</div>
                  <div className="font-mono-tabular text-lg font-extrabold text-[#217B3F] dark:text-[#63A838] mt-1">
                    ₹30,000
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 text-center">
                  <div className="text-xs font-semibold text-[#64748B] dark:text-slate-400">2 kW System</div>
                  <div className="font-mono-tabular text-lg font-extrabold text-[#217B3F] dark:text-[#63A838] mt-1">
                    ₹60,000
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#EAF5EE] dark:bg-[#217B3F]/20 border border-[#217B3F]/30 text-center">
                  <div className="text-xs font-semibold text-[#164059] dark:text-slate-200">3 kW & Above</div>
                  <div className="font-mono-tabular text-lg font-extrabold text-[#217B3F] dark:text-[#FBD40B] mt-1">
                    ₹78,000
                  </div>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                Subsidy is capped at ₹78,000 for residential rooftop plants of 3 kW and higher
                capacities, transferred directly to the homeowner’s linked bank account after
                DISCOM commissioning.
              </p>
            </div>
          </div>

          {/* Key Benefits Grid */}
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              Key Benefits of Going Solar Under the Scheme
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {KEY_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700/80 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who Can Apply? Eligibility */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#1F2937]/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              Who Can Apply for PM Surya Ghar Yojana?
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1]">
              Homeowners meeting the following residential requirements qualify to register on the
              official national portal.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ELIGIBILITY_CRITERIA.map((criteria) => (
              <div
                key={criteria.title}
                className="p-5 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-2"
              >
                <CheckCircle2 className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                  {criteria.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {criteria.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
            <Building2 className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-amber-950 dark:text-amber-100">
              <strong>Important Note on Commercial Connections:</strong> Commercial, industrial, and
              institutional properties are <strong>not eligible</strong> for PM Surya Ghar residential
              subsidy. For businesses in Lucknow, Satya Solar Solution offers dedicated{' '}
              <Link
                to="/solar-solutions/commercial"
                className="font-semibold underline hover:text-[#217B3F] dark:hover:text-[#FBD40B]"
              >
                Commercial & Industrial Solar Solutions
              </Link>{' '}
              with accelerated depreciation tax benefits.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Comprehensive Subsidy & Capacity Guide (1 kW - 8 kW) */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Subsidy Structure, Roof Space & Load Guide (1 kW – 8 kW)
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1]">
                Compare indicative system costs, central subsidy slabs, net homeowner outlay,
                typical home appliances supported, and shadow-free rooftop space needed.
              </p>
            </div>
            <Link
              to="/calculators/solar-installation"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#217B3F] dark:text-[#FBD40B] hover:underline shrink-0"
            >
              Open Full Capacity Calculator
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            <table className="w-full min-w-[820px] text-left border-collapse">
              <thead>
                <tr className="bg-[#102F42] text-white text-xs sm:text-sm">
                  <th className="py-3.5 px-4 font-bold">System Size</th>
                  <th className="py-3.5 px-4 font-bold">Indicative System Cost</th>
                  <th className="py-3.5 px-4 font-bold">Central Subsidy</th>
                  <th className="py-3.5 px-4 font-bold">Net Cost After Subsidy</th>
                  <th className="py-3.5 px-4 font-bold">Typical Appliances Powered</th>
                  <th className="py-3.5 px-4 font-bold">Shadow-Free Roof Area</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700 text-sm">
                {SUBSIDY_TIERS.map((row, idx) => (
                  <tr
                    key={row.capacity}
                    className={
                      idx % 2 === 0
                        ? 'bg-white dark:bg-[#1F2937]'
                        : 'bg-white dark:bg-[#263244]/70'
                    }
                  >
                    <td className="py-3.5 px-4 font-bold text-[#164059] dark:text-[#F9FAFB] whitespace-nowrap">
                      {row.capacity}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-[#475569] dark:text-[#CBD5E1] whitespace-nowrap">
                      {row.indicativeCost}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular font-bold text-[#217B3F] dark:text-[#63A838] whitespace-nowrap">
                      {row.subsidyAmount}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular font-semibold text-[#164059] dark:text-[#FBD40B] whitespace-nowrap">
                      {row.netCost}
                    </td>
                    <td className="py-3.5 px-4 text-[#475569] dark:text-[#CBD5E1] leading-snug max-w-xs">
                      {row.appliances}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tabular text-[#475569] dark:text-[#CBD5E1] whitespace-nowrap">
                      {row.roofArea}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#64748B] dark:text-slate-400">
            Note: Indicative system prices depend on module technology (Mono PERC / TOPCon Bifacial),
            structure height (flush vs elevated), inverter selection, and site wiring distance. Final
            quote is provided after a free rooftop inspection in Lucknow.
          </p>
        </div>
      </section>

      {/* 4. Documents Required */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#1F2937]/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              Documents Required for Subsidy Registration
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1]">
              Keep clear digital copies of these records ready for smooth verification on the PM
              Surya Ghar national portal and with your DISCOM.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {REQUIRED_DOCUMENTS.map((doc) => (
              <div
                key={doc.title}
                className="p-4 rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 flex items-start gap-3"
              >
                <FileCheck2
                  className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {doc.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {doc.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 7-Step Application Process & Processing Timeline */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Step-by-Step Application Process & Timeline
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1]">
                From online portal signup to direct bank subsidy credit—typical end-to-end cycle
                takes 30 to 60 days depending on DISCOM inspection scheduling.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EAF5EE] dark:bg-[#217B3F]/20 border border-[#217B3F]/25 text-xs sm:text-sm font-semibold text-[#164059] dark:text-[#F9FAFB] shrink-0">
              <Clock className="w-4 h-4 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              Typical Overall Cycle: 30–60 Days
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {APPLICATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs font-extrabold px-2.5 py-1 rounded bg-[#102F42] text-[#FBD40B]">
                      Step {item.step}
                    </span>
                    <span className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                      {item.timeline}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Pre-Installation Checklist & How Net Metering Works */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#1F2937]/60 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-5">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
              7 Things to Check Before Installing Solar
            </h2>
            <ul className="space-y-3">
              {PRE_INSTALL_CHECKLIST.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-5">
            <div className="space-y-1.5">
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                How Net Metering Lowers Your Bill
              </h2>
              <p className="text-sm text-[#64748B] dark:text-[#CBD5E1]">
                A bidirectional net meter tracks both energy imported from your DISCOM and surplus
                clean solar energy exported by your home.
              </p>
            </div>

            <div className="space-y-3.5">
              {NET_METERING_FLOW.map((stage, i) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.phase}
                    className="p-4 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 flex items-start gap-3.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838] shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {i + 1}. {stage.phase}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1] mt-1">
                        {stage.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Why Choose Satya Solar Solution + Consultation CTA + Transparency Notice */}
      <section className="py-12 lg:py-16 bg-white dark:bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                Why Homeowners in Lucknow Choose Satya Solar Solution
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] dark:text-[#CBD5E1]">
                Built for long-term reliability, clean cabling, and stress-free subsidy
                coordination across Lucknow and Uttar Pradesh.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SATYA_ADVANTAGES.map((adv) => {
                const Icon = adv.icon;
                return (
                  <div
                    key={adv.title}
                    className="p-5 rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#EAF5EE] dark:bg-[#217B3F]/20 flex items-center justify-center text-[#217B3F] dark:text-[#63A838]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                      {adv.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                      {adv.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Card */}
          <div className="rounded-2xl bg-[#102F42] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Ready to Switch Your Home to Subsidised Rooftop Solar?
              </h2>
              <p className="text-sm sm:text-base text-slate-200">
                Book a free Lucknow rooftop inspection with Satya Solar Solution. We assess your
                electricity bill, roof space, and eligibility with zero obligation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <PrimaryButton onClick={() => openConsultation('PM Surya Ghar Yojana')}>
                Book Free Roof Survey
              </PrimaryButton>
              <SecondaryButton href={BRAND_CONFIG.contact.phoneHref}>
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                {BRAND_CONFIG.contact.phoneDisplay}
              </SecondaryButton>
            </div>
          </div>

          {/* Transparency Notice */}
          <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/25 dark:border-slate-700 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#217B3F] dark:text-[#63A838] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-xs sm:text-sm leading-relaxed text-[#164059]/90 dark:text-[#CBD5E1]">
              <strong>Transparency Notice:</strong> Subsidy slabs, portal workflows, and
              disbursement timelines are governed strictly by official MNRE, UPNEDA, and local
              DISCOM (UPPCL / MVVNL) guidelines active at the time of your application. Final
              subsidy credit is processed directly by the government portal after successful
              inspection and commissioning.
            </div>
          </div>

          {/* Interactive FAQs */}
          <div className="pt-4 space-y-6">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-[#164059] dark:text-[#F9FAFB]">
                PM Surya Ghar Yojana — Frequently Asked Questions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PM_SURYA_GHAR_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl bg-white dark:bg-[#1F2937] border border-slate-200 dark:border-slate-700 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-bold text-[#164059] dark:text-[#F9FAFB]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#64748B] dark:text-slate-300 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] border-t border-slate-200/70 dark:border-slate-700/70 pt-3">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
