import React, { useEffect, useState } from 'react';
import { Calculator, Leaf, Sun, Zap } from 'lucide-react';
import { useSiteSettings } from '../contexts/SiteSettingsContext';
import { useConsultation } from '../contexts/ConsultationContext';
import { trackConversionEvent } from '../utils/analytics';
import { submitToWeb3Forms } from '../utils/web3forms';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { OutlineButton, PrimaryButton, SecondaryButton } from '../components/ui/Button';
import { WhatsAppIcon } from '../components/ui/WhatsAppIcon';

interface CalculatorConfig {
  defaultTariffInrPerUnit: number;
  avgDailyGenerationPerKw: number;
  defaultSystemEfficiency: number;
  defaultPerformanceRatio: number;
  rooftopSqFtPerKw: number;
  assumptionNotes: string;
  verifiedSubsidyNote: string;
}

interface InstallResults {
  recommendedCapacityKw: number;
  estimatedMonthlyGenerationKwh: number;
  estimatedAnnualGenerationKwh: number;
  estimatedMonthlySavingsInr: number;
  estimatedAnnualSavingsInr: number;
  estimatedInstallationCostInr: number | null;
  requiresCustomQuote: boolean;
  estimatedPaybackYears: number | null;
  subsidyStatus: string;
  estimatedNetInvestmentInr: number | null;
}

export function SolarInstallationCalculatorPage() {
  const { getWhatsappHref } = useSiteSettings();
  const { openConsultation } = useConsultation();
  const [config, setConfig] = useState<CalculatorConfig | null>(null);

  const [monthlyBill, setMonthlyBill] = useState('5000');
  const [monthlyUnits, setMonthlyUnits] = useState('');
  const [tariff, setTariff] = useState('7.5');
  const [customerCategory, setCustomerCategory] = useState('Residential');
  const [stateName, setStateName] = useState('Uttar Pradesh');
  const [city, setCity] = useState('Lucknow');
  const [rooftopArea, setRooftopArea] = useState('500');
  const [preferredSystem, setPreferredSystem] = useState<'On-Grid' | 'Off-Grid' | 'Hybrid'>('On-Grid');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<InstallResults | null>(null);
  const [savedFlag, setSavedFlag] = useState(false);

  useEffect(() => {
    fetch('/api/v1/calculators/settings')
      .then((r) => r.json())
      .then((d) => {
        if (d.settings) {
          setConfig(d.settings);
          setTariff(String(d.settings.defaultTariffInrPerUnit || 7.5));
        }
      })
      .catch(() => {});
  }, []);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    trackConversionEvent('calculator_interaction', { type: 'installation' });

    try {
      const res = await fetch('/api/v1/calculators/installation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          monthlyBill: Number(monthlyBill || 0),
          monthlyUnits: Number(monthlyUnits || 0),
          tariff: Number(tariff || 7.5),
          customerCategory,
          state: stateName,
          city,
          rooftopArea: Number(rooftopArea || 0),
          preferredSystem,
          name,
          phone,
          email,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message || 'Please check your calculator inputs.');
        return;
      }
      setResults(data.results);
      let web3Saved = false;
      if (name.trim().length >= 2 && (phone.trim().length >= 10 || email.trim())) {
        const w3 = await submitToWeb3Forms({
          name,
          phone: phone || undefined,
          email: email || undefined,
          city,
          state: stateName,
          customerCategory,
          preferredSystem,
          subject: `Solar Installation Calculator Estimate - ${name.trim()} (${data.results.recommendedCapacityKw} kW)`,
          message: [
            `Solar Installation Calculator Estimate Submitted:`,
            `Recommended Capacity: ${data.results.recommendedCapacityKw} kW`,
            `Monthly Bill: ₹${monthlyBill} | Tariff: ₹${tariff}/unit`,
            `Location: ${city}, ${stateName} (${customerCategory})`,
            `Preferred System: ${preferredSystem}`,
            `Mobile: ${phone || 'Not provided'}`,
          ].join('\n'),
        });
        web3Saved = w3.ok;
        trackConversionEvent('calculator_lead', { type: 'installation', category: customerCategory });
      }
      setSavedFlag(Boolean(data.savedToDb || web3Saved));
    } catch {
      setError('Unable to compute right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 py-2.5 text-sm text-[#164059] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FBD40B]';
  const labelClass = 'block text-xs font-semibold text-[#164059] dark:text-[#CBD5E1] mb-1.5';

  return (
    <>
      <SeoMeta
        title="Solar Installation Calculator Lucknow"
        description="Estimate recommended solar kW capacity, monthly generation, savings, and system requirements for Lucknow homes and businesses."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Solar Installation Calculator' }]}
        kicker="Sizing & Savings Estimator"
        title="Solar Installation Calculator"
        subtitle="Estimate your recommended solar capacity and indicative generation based on your electricity bill, rooftop space, and tariff."
      />

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleCalculate}
            className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-5"
          >
            <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
              1. Enter Consumption & Roof Parameters
            </h2>

            {error ? (
              <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                {error}
              </p>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="calc-bill" className={labelClass}>
                  Monthly Bill (INR)
                </label>
                <input
                  id="calc-bill"
                  type="number"
                  min="0"
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="calc-units" className={labelClass}>
                  Monthly Units (kWh)
                </label>
                <input
                  id="calc-units"
                  type="number"
                  min="0"
                  placeholder="Optional"
                  value={monthlyUnits}
                  onChange={(e) => setMonthlyUnits(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="calc-tariff" className={labelClass}>
                  Tariff (INR/Unit)
                </label>
                <input
                  id="calc-tariff"
                  type="number"
                  step="0.1"
                  min="1"
                  value={tariff}
                  onChange={(e) => setTariff(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="calc-cat" className={labelClass}>
                  Customer Category
                </label>
                <select
                  id="calc-cat"
                  value={customerCategory}
                  onChange={(e) => setCustomerCategory(e.target.value)}
                  className={inputClass}
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                  <option value="Agricultural">Agricultural</option>
                  <option value="Institutional">Institutional</option>
                  <option value="Government">Government</option>
                </select>
              </div>
              <div>
                <label htmlFor="calc-sys" className={labelClass}>
                  Preferred Solar System
                </label>
                <select
                  id="calc-sys"
                  value={preferredSystem}
                  onChange={(e) =>
                    setPreferredSystem(e.target.value as 'On-Grid' | 'Off-Grid' | 'Hybrid')
                  }
                  className={inputClass}
                >
                  <option value="On-Grid">On-Grid</option>
                  <option value="Off-Grid">Off-Grid</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="calc-state" className={labelClass}>
                  State
                </label>
                <input
                  id="calc-state"
                  type="text"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="calc-city" className={labelClass}>
                  City
                </label>
                <input
                  id="calc-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="calc-area" className={labelClass}>
                  Rooftop Area (Sq. Ft.)
                </label>
                <input
                  id="calc-area"
                  type="number"
                  min="0"
                  value={rooftopArea}
                  onChange={(e) => setRooftopArea(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <p className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                Optional - Save Estimate & Request Customized Quote
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={inputClass}
                />
                <input
                  type="email"
                  placeholder="Email (optional)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <PrimaryButton type="submit" disabled={loading} className="w-full">
              <Calculator className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? 'Calculating...' : 'Calculate Solar Installation'}</span>
            </PrimaryButton>
          </form>

          {/* Results Column */}
          <div className="lg:col-span-6 space-y-6">
            {results ? (
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-4">
                  <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                    Indicative Solar Assessment
                  </h2>
                  {savedFlag ? (
                    <span className="text-xs font-semibold text-[#217B3F] dark:text-[#63A838]">
                      Saved to Records
                    </span>
                  ) : null}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937]">
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                      Recommended Capacity
                    </p>
                    <p className="mt-1 font-mono-tabular text-2xl font-extrabold text-[#164059] dark:text-[#FBD40B]">
                      {results.recommendedCapacityKw} kW
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937]">
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                      Est. Annual Generation
                    </p>
                    <p className="mt-1 font-mono-tabular text-2xl font-extrabold text-[#217B3F] dark:text-[#63A838]">
                      {results.estimatedAnnualGenerationKwh.toLocaleString()} kWh
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937]">
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                      Est. Monthly Generation
                    </p>
                    <p className="mt-1 font-mono-tabular text-lg font-bold text-[#164059] dark:text-white">
                      {results.estimatedMonthlyGenerationKwh.toLocaleString()} kWh
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937]">
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                      Est. Monthly / Annual Savings
                    </p>
                    <p className="mt-1 font-mono-tabular text-lg font-bold text-[#164059] dark:text-white">
                      ₹{results.estimatedMonthlySavingsInr.toLocaleString()} / ₹
                      {results.estimatedAnnualSavingsInr.toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2 text-sm">
                  <p className="text-[#164059] dark:text-[#F9FAFB]">
                    <strong>Estimated Installation Cost:</strong>{' '}
                    {results.requiresCustomQuote || !results.estimatedInstallationCostInr
                      ? 'Customized quotation required after physical site survey'
                      : `₹${results.estimatedInstallationCostInr.toLocaleString()}`}
                  </p>
                  <p className="text-[#164059] dark:text-[#F9FAFB]">
                    <strong>Estimated Payback Period:</strong>{' '}
                    {results.estimatedPaybackYears
                      ? `${results.estimatedPaybackYears} Years (Indicative)`
                      : 'Determined upon formal quotation'}
                  </p>
                  <p className="text-[#64748B] dark:text-[#CBD5E1] text-xs">
                    <strong>Subsidy Guidance:</strong> {results.subsidyStatus}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <PrimaryButton onClick={() => openConsultation(customerCategory)} className="w-full sm:w-auto">
                    Get a Free Solar Site Visit
                  </PrimaryButton>
                  <SecondaryButton
                    href={getWhatsappHref(
                      `Hello Satya Solar Solution, I calculated a ${results.recommendedCapacityKw} kW ${preferredSystem} solar system in ${city}. Please share a custom quote.`,
                    )}
                    className="w-full sm:w-auto"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Our Solar Expert</span>
                  </SecondaryButton>
                  <OutlineButton to="/contact" className="w-full sm:w-auto">Request a Custom Quote</OutlineButton>
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-4">
                <Sun className="w-8 h-8 text-[#FBD40B]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  How Your Estimate Is Computed
                </h2>
                <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {config?.assumptionNotes ||
                    'Our installation estimator compares your monthly electricity consumption against configurable solar irradiation yields and roof area limits.'}
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
                  Actual electricity bills and savings depend on electricity consumption, system
                  capacity, tariffs, applicable regulations and other factors. Zero billing is not
                  guaranteed.
                </p>
                <div className="pt-2">
                  <OutlineButton to="/calculators/solar-energy">
                    Try Solar Energy Yield Calculator
                  </OutlineButton>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export function SolarEnergyCalculatorPage() {
  const { openConsultation } = useConsultation();
  const [capacityKw, setCapacityKw] = useState('5');
  const [location, setLocation] = useState('Lucknow, Uttar Pradesh');
  const [irradiation, setIrradiation] = useState('5.1');
  const [systemEfficiency, setSystemEfficiency] = useState('0.85');
  const [performanceRatio, setPerformanceRatio] = useState('0.78');
  const [periodYears, setPeriodYears] = useState('5');
  const [tariff, setTariff] = useState('7.5');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState<{
    dailyGenerationKwh: number;
    monthlyGenerationKwh: number;
    annualGenerationKwh: number;
    periodGenerationKwh: number;
    estimatedPeriodSavingsInr: number;
    co2MitigatedTons: number;
    equivalentTrees: number;
    disclaimer: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    trackConversionEvent('calculator_interaction', { type: 'energy' });

    try {
      const res = await fetch('/api/v1/calculators/energy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          capacityKw: Number(capacityKw),
          location,
          irradiation: Number(irradiation),
          systemEfficiency: Number(systemEfficiency),
          performanceRatio: Number(performanceRatio),
          periodYears: Number(periodYears),
          tariff: Number(tariff),
          name,
          phone,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.message || 'Invalid inputs.');
        return;
      }
      setResults(data.results);
      if (name.trim().length >= 2 && phone.trim().length >= 10) {
        await submitToWeb3Forms({
          name,
          phone,
          location,
          capacityKw: Number(capacityKw),
          subject: `Solar Energy Calculator Estimate - ${name.trim()} (${capacityKw} kW)`,
          message: [
            `Solar Energy Yield Estimate Submitted:`,
            `Capacity: ${capacityKw} kW | Location: ${location}`,
            `Annual Generation: ${data.results.annualGenerationKwh} kWh`,
            `Period (${periodYears} yrs) Savings: ₹${data.results.estimatedPeriodSavingsInr}`,
            `Mobile: ${phone}`,
          ].join('\n'),
        });
        trackConversionEvent('calculator_lead', { type: 'energy' });
      }
    } catch {
      setError('Unable to calculate energy output right now.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 py-2.5 text-sm text-[#164059] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FBD40B]';
  const labelClass = 'block text-xs font-semibold text-[#164059] dark:text-[#CBD5E1] mb-1.5';

  return (
    <>
      <SeoMeta
        title="Solar Energy Yield Calculator"
        description="Compute indicative daily, monthly, and annual solar energy generation and environmental impact estimates based on kW capacity and irradiation."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Solar Energy Calculator' }]}
        kicker="Technical Generation Estimator"
        title="Solar Energy Calculator"
        subtitle="Evaluate expected kilowatt-hour generation and carbon mitigation for a specific solar capacity and site performance assumptions."
      />

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-5"
          >
            <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
              Engineering Generation Inputs
            </h2>
            {error ? (
              <p className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-xs text-red-700 dark:text-red-200">
                {error}
              </p>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="energy-kw" className={labelClass}>
                  Solar System Capacity (kW)
                </label>
                <input
                  id="energy-kw"
                  type="number"
                  step="0.5"
                  min="0.5"
                  value={capacityKw}
                  onChange={(e) => setCapacityKw(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="energy-loc" className={labelClass}>
                  Location
                </label>
                <input
                  id="energy-loc"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="energy-irr" className={labelClass}>
                  Irradiation (kWh/m²/day)
                </label>
                <input
                  id="energy-irr"
                  type="number"
                  step="0.1"
                  min="1"
                  value={irradiation}
                  onChange={(e) => setIrradiation(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="energy-eff" className={labelClass}>
                  System Efficiency (0.5–1)
                </label>
                <input
                  id="energy-eff"
                  type="number"
                  step="0.01"
                  min="0.5"
                  max="1"
                  value={systemEfficiency}
                  onChange={(e) => setSystemEfficiency(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="energy-pr" className={labelClass}>
                  Performance Ratio (0.5–1)
                </label>
                <input
                  id="energy-pr"
                  type="number"
                  step="0.01"
                  min="0.5"
                  max="1"
                  value={performanceRatio}
                  onChange={(e) => setPerformanceRatio(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="energy-years" className={labelClass}>
                  Calculation Period (Years)
                </label>
                <input
                  id="energy-years"
                  type="number"
                  min="1"
                  max="25"
                  value={periodYears}
                  onChange={(e) => setPeriodYears(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="energy-tariff" className={labelClass}>
                  Reference Tariff (INR/kWh)
                </label>
                <input
                  id="energy-tariff"
                  type="number"
                  step="0.1"
                  min="1"
                  value={tariff}
                  onChange={(e) => setTariff(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-700">
              <input
                type="text"
                placeholder="Your Name (optional)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
              <input
                type="tel"
                placeholder="Mobile Number (optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={inputClass}
              />
            </div>

            <PrimaryButton type="submit" disabled={loading} className="w-full">
              <Zap className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? 'Calculating...' : 'Compute Energy Generation'}</span>
            </PrimaryButton>
          </form>

          <div className="lg:col-span-6 space-y-6">
            {results ? (
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-6">
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Energy Yield & Environmental Estimates
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937]">
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">Daily Output</p>
                    <p className="mt-1 font-mono-tabular text-lg font-extrabold text-[#164059] dark:text-[#FBD40B]">
                      {results.dailyGenerationKwh} kWh
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white border border-slate-200 dark:border-slate-700 dark:bg-[#1F2937]">
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">Monthly Output</p>
                    <p className="mt-1 font-mono-tabular text-lg font-extrabold text-[#164059] dark:text-[#FBD40B]">
                      {results.monthlyGenerationKwh.toLocaleString()} kWh
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937]">
                    <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">Annual Output</p>
                    <p className="mt-1 font-mono-tabular text-lg font-extrabold text-[#217B3F] dark:text-[#63A838]">
                      {results.annualGenerationKwh.toLocaleString()} kWh
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#EAF5EE] dark:bg-[#1F2937] space-y-2">
                  <div className="flex items-center gap-2 font-bold text-sm text-[#217B3F] dark:text-[#63A838]">
                    <Leaf className="w-4 h-4" aria-hidden="true" />
                    <span>Indicative Impact Over {periodYears} Year(s)</span>
                  </div>
                  <p className="text-sm text-[#164059] dark:text-slate-200">
                    Total Generation:{' '}
                    <strong className="font-mono-tabular">
                      {results.periodGenerationKwh.toLocaleString()} kWh
                    </strong>{' '}
                    · Est. Bill Offset Value:{' '}
                    <strong className="font-mono-tabular">
                      ₹{results.estimatedPeriodSavingsInr.toLocaleString()}
                    </strong>
                  </p>
                  <p className="text-sm text-[#164059] dark:text-slate-200">
                    Est. CO₂ Avoided:{' '}
                    <strong className="font-mono-tabular">{results.co2MitigatedTons} Tons</strong> ·
                    Equivalent Trees:{' '}
                    <strong className="font-mono-tabular">{results.equivalentTrees}</strong>
                  </p>
                </div>

                <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  {results.disclaimer}
                </p>

                <PrimaryButton onClick={() => openConsultation('Residential Solar')}>
                  Request Site Shading & Yield Audit
                </PrimaryButton>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-4">
                <Leaf className="w-8 h-8 text-[#217B3F] dark:text-[#63A838]" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                  Transparent Formula Assumptions
                </h2>
                <p className="text-sm leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
                  Daily energy generation is modeled as{' '}
                  <code className="font-mono-tabular break-words">
                    Capacity (kW) × Irradiation × Efficiency × Performance Ratio
                  </code>
                  . Results are indicative estimates and not guaranteed generation commitments.
                </p>
                <OutlineButton to="/calculators/solar-installation" className="w-full sm:w-auto">
                  Open Solar Installation Calculator
                </OutlineButton>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
