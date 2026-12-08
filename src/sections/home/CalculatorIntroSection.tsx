import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeIndianRupee,
  Calculator,
  CheckCircle2,
  Clock,
  Loader2,
  ShieldCheck,
  Sun,
  TrendingDown,
  Zap,
} from 'lucide-react';
import { Reveal } from '../../components/ui/Motion';
import { isValidTenDigitPhone, submitToWeb3Forms } from '../../utils/web3forms';
import { trackConversionEvent } from '../../utils/analytics';

const PRESET_CAPACITIES = [
  { kw: 3, label: '3 kW (Most Popular)' },
  { kw: 5, label: '5 kW' },
  { kw: 10, label: '10 kW' },
] as const;

function calculateSolarEconomics(kw: number) {
  const projectCost = kw === 1 ? 65000 : kw === 2 ? 125000 : kw * 60000;
  const subsidy = kw === 1 ? 30000 : kw === 2 ? 60000 : 78000;
  const netInvestment = Math.max(0, projectCost - subsidy);
  const monthlyUnits = kw * 140;
  const monthlySavings = Math.round((monthlyUnits * 8.2) / 50) * 50;
  const exactPaybackYears = netInvestment / Math.max(1, monthlySavings * 12);
  const lowYears = Math.max(2, Math.floor(exactPaybackYears));
  const highYears = lowYears + 1;

  return {
    projectCost,
    subsidy,
    netInvestment,
    monthlyUnits,
    monthlySavings,
    paybackLabel: `${lowYears}–${highYears} Yrs`,
  };
}

export function CalculatorIntroSection() {
  const [kw, setKw] = useState<number>(3);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const metrics = useMemo(() => calculateSolarEconomics(kw), [kw]);

  const handleCapacityChange = (nextKw: number) => {
    setKw(nextKw);
    trackConversionEvent('calculator_interaction', {
      calculator: 'home_subsidy_payback',
      capacity_kw: nextKw,
    });
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (fullName.trim().length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!isValidTenDigitPhone(phone)) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }

    const cleanLocality = locality.trim() || 'Lucknow';
    const customerCategory = kw >= 8 ? 'Commercial' : 'Residential';
    const interestedSolution = `${kw} kW Rooftop Solar (Subsidy Calculator)`;

    setSubmitting(true);

    try {
      const [backendResult, web3Result] = await Promise.all([
        fetch('/api/v1/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: fullName.trim(),
            phone: phone.trim(),
            city: cleanLocality,
            customerCategory,
            interestedSolution,
            source: 'calculator_installation',
            message: `Subsidy calculator quote request: ${kw} kW rooftop system, Est. Cost ₹${metrics.projectCost.toLocaleString('en-IN')}, Subsidy ₹${metrics.subsidy.toLocaleString('en-IN')}, Net Investment ₹${metrics.netInvestment.toLocaleString('en-IN')}, Est. Savings ₹${metrics.monthlySavings.toLocaleString('en-IN')}/month.`,
          }),
        })
          .then(async (res) => {
            const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
            return { ok: Boolean(res.ok && data.ok !== false), message: data.message };
          })
          .catch(() => ({ ok: false, message: '' })),
        submitToWeb3Forms({
          name: fullName.trim(),
          phone: phone.trim(),
          subject: `Solar Subsidy Calculator Quote (${kw} kW) — Satya Solar Solution`,
          message: `Locality: ${cleanLocality}\nSelected System: ${kw} kW Rooftop Solar\nEstimated Project Cost: ₹${metrics.projectCost.toLocaleString('en-IN')}\nPM Surya Ghar Subsidy: ₹${metrics.subsidy.toLocaleString('en-IN')}\nNet Investment: ₹${metrics.netInvestment.toLocaleString('en-IN')}\nEstimated Monthly Savings: ₹${metrics.monthlySavings.toLocaleString('en-IN')}/month`,
          city: cleanLocality,
          system_capacity_kw: kw,
          source: 'homepage_subsidy_calculator',
        }),
      ]);

      if (!backendResult.ok && !web3Result.ok) {
        setErrorMessage(
          web3Result.message ||
            backendResult.message ||
            'Unable to submit right now. Please call +91 9889285285.',
        );
        return;
      }

      trackConversionEvent('calculator_lead', {
        calculator: 'home_subsidy_payback',
        capacity_kw: kw,
        subsidy_inr: metrics.subsidy,
        locality: cleanLocality,
      });

      setSuccessMessage(
        `Thank you, ${fullName.trim()}! Your ${kw} kW subsidy quote & free Lucknow site survey request has been locked in. Our solar engineer will reach out shortly.`,
      );
      setFullName('');
      setPhone('');
      setLocality('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="solar-calculator-intro"
      className="py-12 sm:py-16 lg:py-20 overflow-x-clip bg-white dark:bg-[#0F172A] border-y border-slate-200/70 dark:border-slate-800"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal direction="up" className="max-w-3xl mx-auto text-center mb-10 sm:mb-12 space-y-3">
          <h2 className="font-display text-2xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-[#102F42] dark:text-white leading-tight">
            Calculate Your Solar Subsidy &amp; Monthly Payback
          </h2>

          <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Move the slider to see your live central government subsidy credit (up to ₹78,000) and
            estimated monthly UPPCL / MVVNL electricity bill savings for your Lucknow rooftop.
          </p>
        </Reveal>

        {/* Main 2-Column Calculator + Lead Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Interactive Slider + 6 Metric Cards */}
          <Reveal direction="left" className="lg:col-span-7">
            <div className="rounded-[24px] bg-white dark:bg-[#1E293B] border border-slate-200 dark:border-slate-700/80 shadow-xl shadow-slate-200/50 dark:shadow-black/25 p-5 sm:p-7 lg:p-8 space-y-6">
              {/* Top Controls Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    System Capacity
                  </span>
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-[#102F42] dark:text-white mt-0.5">
                    {kw} kW <span className="text-[#217B3F] dark:text-[#7CD14B]">Rooftop Solar</span>
                  </div>
                </div>

                {/* Preset Quick-Select Buttons */}
                <div className="flex flex-wrap gap-2" role="group" aria-label="Preset system capacities">
                  {PRESET_CAPACITIES.map((preset) => {
                    const active = kw === preset.kw;
                    return (
                      <button
                        key={preset.kw}
                        type="button"
                        onClick={() => handleCapacityChange(preset.kw)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer border ${
                          active
                            ? 'bg-[#102F42] dark:bg-[#FBD40B] text-white dark:text-[#102F42] border-[#102F42] dark:border-[#FBD40B] shadow-sm'
                            : 'bg-white dark:bg-[#0F172A] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#217B3F] dark:hover:border-[#FBD40B]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Capacity Slider */}
              <div className="space-y-2.5 pt-1">
                <label htmlFor="home-subsidy-kw-slider" className="sr-only">
                  Select solar system capacity in kW
                </label>
                <input
                  id="home-subsidy-kw-slider"
                  type="range"
                  min={1}
                  max={10}
                  step={1}
                  value={kw}
                  onChange={(e) => handleCapacityChange(Number(e.target.value))}
                  className="w-full h-2.5 rounded-lg appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 accent-[#217B3F] dark:accent-[#FBD40B]"
                />
                <div className="flex items-center justify-between text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>1 kW (Compact)</span>
                  <span>5 kW (Standard Home)</span>
                  <span>10 kW (Villa / Commercial)</span>
                </div>
              </div>

              {/* 6-Card Live Breakdown Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {/* 1. Estimated Project Cost */}
                <div className="rounded-2xl bg-white dark:bg-[#0F172A]/80 border border-slate-200/80 dark:border-slate-700/70 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <BadgeIndianRupee className="w-3.5 h-3.5 text-[#164059] dark:text-[#FDE45C] shrink-0" aria-hidden="true" />
                    <span>Est. Project Cost</span>
                  </div>
                  <div className="font-mono-tabular text-lg sm:text-xl font-extrabold text-[#102F42] dark:text-white">
                    ₹{metrics.projectCost.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Tier-1 DCR modules</p>
                </div>

                {/* 2. PM Surya Ghar Subsidy */}
                <div className="rounded-2xl bg-[#217B3F]/10 dark:bg-[#217B3F]/20 border border-[#217B3F]/25 dark:border-[#63A838]/40 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#217B3F] dark:text-[#7CD14B]">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>PM Surya Ghar Subsidy</span>
                  </div>
                  <div className="font-mono-tabular text-lg sm:text-xl font-extrabold text-[#217B3F] dark:text-[#7CD14B]">
                    ₹{metrics.subsidy.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-[#217B3F]/80 dark:text-[#7CD14B]/80">
                    Direct DBT bank credit
                  </p>
                </div>

                {/* 3. Net Investment */}
                <div className="rounded-2xl bg-[#102F42] dark:bg-[#0B1526] border border-[#164059] p-4 space-y-1 text-white">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FDE45C]">
                    <TrendingDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Net Investment</span>
                  </div>
                  <div className="font-mono-tabular text-lg sm:text-xl font-extrabold text-white">
                    ₹{metrics.netInvestment.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-300">After central subsidy</p>
                </div>

                {/* 4. Monthly Generation */}
                <div className="rounded-2xl bg-white dark:bg-[#0F172A]/80 border border-slate-200/80 dark:border-slate-700/70 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Sun className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBD40B] shrink-0" aria-hidden="true" />
                    <span>Monthly Generation</span>
                  </div>
                  <div className="font-mono-tabular text-lg sm:text-xl font-extrabold text-[#102F42] dark:text-white">
                    {metrics.monthlyUnits.toLocaleString('en-IN')} Units
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">kWh per month avg.</p>
                </div>

                {/* 5. Monthly Bill Savings */}
                <div className="rounded-2xl bg-white dark:bg-[#0F172A]/80 border border-slate-200/80 dark:border-slate-700/70 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Zap className="w-3.5 h-3.5 text-[#217B3F] dark:text-[#7CD14B] shrink-0" aria-hidden="true" />
                    <span>Monthly Bill Savings</span>
                  </div>
                  <div className="font-mono-tabular text-lg sm:text-xl font-extrabold text-[#217B3F] dark:text-[#7CD14B]">
                    ₹{metrics.monthlySavings.toLocaleString('en-IN')}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    @ ₹8.20/unit avg. UPPCL
                  </p>
                </div>

                {/* 6. Full Payback Period */}
                <div className="rounded-2xl bg-white dark:bg-[#0F172A]/80 border border-slate-200/80 dark:border-slate-700/70 p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-[#164059] dark:text-[#FDE45C] shrink-0" aria-hidden="true" />
                    <span>Full Payback Period</span>
                  </div>
                  <div className="font-mono-tabular text-lg sm:text-xl font-extrabold text-[#102F42] dark:text-white">
                    {metrics.paybackLabel}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    ROI 25–33% a year
                  </p>
                </div>
              </div>

              {/* Indicative Note & Helper Links */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-700/80 space-y-3">
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Figures reflect indicative residential MNRE PM Surya Ghar central subsidy slabs and
                  average Lucknow UPPCL / MVVNL tariff assumptions. Final project cost is confirmed after
                  roof inspection.
                </p>

                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs font-semibold">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <Link
                      to="/industries/housing"
                      className="text-[#164059] dark:text-[#FDE45C] hover:underline"
                    >
                      Home &amp; Villa Solar →
                    </Link>
                    <Link
                      to="/industries/commercial-buildings"
                      className="text-[#164059] dark:text-[#FDE45C] hover:underline"
                    >
                      Commercial &amp; Industrial Capacity →
                    </Link>
                  </div>
                  <Link
                    to="/calculators/solar-installation"
                    className="inline-flex items-center gap-1.5 text-[#217B3F] dark:text-[#7CD14B] hover:underline"
                  >
                    <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Detailed Bill &amp; Roof Area Calculator →</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Lead Capture Quote Card */}
          <Reveal direction="right" className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[24px] bg-[#102F42] dark:bg-[#1F2937] text-white border border-slate-800 shadow-2xl p-5 sm:p-7 lg:p-8">
              {/* Subtle Ambient Accent */}
              <div
                className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#FBD40B]/15 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-5">
                <div className="space-y-2">
                  <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#FDE45C]">
                    Free Rooftop Site Survey
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                    Lock Your ₹{metrics.subsidy.toLocaleString('en-IN')} Subsidy Quote
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Schedule a shadow-free rooftop assessment in Lucknow within 24–48 hours with zero
                    obligation.
                  </p>
                </div>

                {/* Selected System Summary Box */}
                <div className="rounded-xl bg-[#0B1E2B] dark:bg-[#111827] border border-white/10 px-4 py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-400">
                      Selected System
                    </div>
                    <div className="text-sm font-bold text-white">
                      {kw} kW Rooftop Solar
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] uppercase tracking-wider font-semibold text-[#7CD14B]">
                      Est. Savings
                    </div>
                    <div className="font-mono-tabular text-sm font-extrabold text-[#FDE45C]">
                      ₹{metrics.monthlySavings.toLocaleString('en-IN')}/mo
                    </div>
                  </div>
                </div>

                {successMessage ? (
                  <div className="rounded-2xl bg-[#217B3F]/20 border border-[#63A838]/40 p-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#7CD14B] shrink-0 mt-0.5" aria-hidden="true" />
                      <p className="text-sm text-white leading-relaxed">{successMessage}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSuccessMessage('')}
                      className="text-xs font-bold text-[#FDE45C] hover:underline cursor-pointer"
                    >
                      Calculate or request another capacity →
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-4" noValidate>
                    <div>
                      <label
                        htmlFor="calc-quote-name"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        Your Full Name *
                      </label>
                      <input
                        id="calc-quote-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Rajesh Verma"
                        className="w-full rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FBD40B] focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="calc-quote-phone"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        Mobile Number (For WhatsApp Report) *
                      </label>
                      <input
                        id="calc-quote-phone"
                        type="tel"
                        required
                        inputMode="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 9889285285"
                        className="w-full rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FBD40B] focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="calc-quote-locality"
                        className="block text-xs font-semibold text-slate-200 mb-1.5"
                      >
                        Lucknow Area / Locality
                      </label>
                      <input
                        id="calc-quote-locality"
                        type="text"
                        value={locality}
                        onChange={(e) => setLocality(e.target.value)}
                        placeholder="e.g. Gomti Nagar, Indira Nagar, Aliganj"
                        className="w-full rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FBD40B] focus:border-transparent"
                      />
                    </div>

                    {errorMessage && (
                      <p className="text-xs font-semibold text-rose-300 bg-rose-500/15 border border-rose-400/30 rounded-lg px-3 py-2">
                        {errorMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#FBD40B] hover:bg-[#FDE45C] disabled:opacity-70 text-[#102F42] font-extrabold text-sm py-3.5 px-5 transition-colors shadow-lg cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Locking Your Quote...</span>
                        </>
                      ) : (
                        <>
                          <span>Book Free Site Survey Now</span>
                          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </>
                      )}
                    </button>

                    <p className="text-[11px] text-center text-slate-400">
                      100% free consultation • Zero spam • UPPCL &amp; PM Surya Ghar assistance included
                    </p>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
