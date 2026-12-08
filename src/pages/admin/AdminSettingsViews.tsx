import React, { useEffect, useState } from 'react';
import { CheckCircle2, Save, Upload } from 'lucide-react';
import { useAdminAuth } from '../../contexts/AdminAuthContext';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';

export type SettingsMode =
  | 'website'
  | 'social'
  | 'contact'
  | 'seo'
  | 'calculator';

interface WebsiteSettingsPayload {
  brandName: string;
  tagline: string;
  positioning: string;
  logoPath: string;
  contactPhone: string;
  contactEmail?: string;
  whatsappNumber: string;
  defaultWhatsappMessage: string;
  officeAddress: string;
  footerDescription: string;
  googleMapsEmbedQuery: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
    googleBusiness: string;
    linkedin: string;
  };
  analytics: {
    ga4MeasurementId: string;
    gtmContainerId: string;
    searchConsoleVerification: string;
    metaPixelId: string;
    requireConsent: boolean;
  };
  exitIntentPopup: {
    enabled: boolean;
    cooldownHours: number;
    headline: string;
    description: string;
    ctaLabel: string;
  };
  referralProgram: {
    isActive: boolean;
    rewardSummary: string;
  };
  seoDefaults: {
    defaultTitle: string;
    defaultDescription: string;
    primaryCity: string;
  };
}

interface CalculatorSettingsPayload {
  defaultTariffInrPerUnit: number;
  avgDailyGenerationPerKw: number;
  defaultSystemEfficiency: number;
  defaultPerformanceRatio: number;
  rooftopSqFtPerKw: number;
  co2KgPerKwh: number;
  treesPerTonCo2: number;
  indicativeCostPerKw: {
    onGridInr: number;
    offGridInr: number;
    hybridInr: number;
  };
  verifiedSubsidyEnabled: boolean;
  verifiedSubsidyNote: string;
  assumptionNotes: string;
}

export function AdminSettingsView({ mode }: { mode: SettingsMode }) {
  const { authFetch } = useAdminAuth();
  const { refreshSettings } = useSiteSettings();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [siteData, setSiteData] = useState<WebsiteSettingsPayload | null>(null);
  const [calcData, setCalcData] = useState<CalculatorSettingsPayload | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setStatusMsg('');
    setErrorMsg('');

    const url =
      mode === 'calculator'
        ? '/api/v1/admin/calculator-settings'
        : '/api/v1/admin/website-settings';

    authFetch(url)
      .then((r) => r.json().then((d) => ({ ok: r.ok, d })))
      .then(({ ok, d }) => {
        if (!active) return;
        if (!ok) {
          setErrorMsg(d.message || 'Unable to load settings.');
          return;
        }
        if (mode === 'calculator') setCalcData(d.settings);
        else setSiteData(d.settings);
      })
      .catch(() => {
        if (active) setErrorMsg('Failed to load settings.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg('');
    setErrorMsg('');

    try {
      const url =
        mode === 'calculator'
          ? '/api/v1/admin/calculator-settings'
          : '/api/v1/admin/website-settings';
      const payload = mode === 'calculator' ? calcData : siteData;

      const res = await authFetch(url, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.message || 'Failed to save settings.');
        return;
      }
      if (mode === 'calculator') setCalcData(data.settings);
      else {
        setSiteData(data.settings);
        await refreshSettings();
      }
      setStatusMsg('Settings saved to MongoDB and synchronized.');
    } catch {
      setErrorMsg('Error saving settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async (file: File) => {
    if (!siteData) return;
    const fd = new FormData();
    fd.append('image', file);
    const res = await authFetch('/api/v1/admin/upload/image', {
      method: 'POST',
      body: fd,
    });
    const data = await res.json();
    if (res.ok && data.url) {
      setSiteData({ ...siteData, logoPath: data.url });
      setStatusMsg('Logo uploaded. Click Save Changes to publish.');
    } else {
      setErrorMsg(data.message || 'Logo upload failed.');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-[#111827] px-3.5 py-2 text-sm text-[#164059] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FBD40B]';
  const labelClass = 'block text-xs font-semibold text-[#164059] dark:text-[#CBD5E1] mb-1';

  if (loading) {
    return <p className="text-sm text-[#64748B] py-8">Loading configuration...</p>;
  }

  return (
    <form
      onSubmit={handleSave}
      className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 space-y-6 max-w-4xl"
    >
      {statusMsg ? (
        <p className="p-3 rounded-lg bg-[#EAF5EE] dark:bg-[#1F2937] text-xs font-semibold text-[#175E2E] dark:text-[#63A838] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{statusMsg}</span>
        </p>
      ) : null}
      {errorMsg ? (
        <p className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-xs text-amber-900 dark:text-amber-100">
          {errorMsg}
        </p>
      ) : null}

      {mode === 'calculator' && calcData ? (
        <>
          <h2 className="text-lg font-bold">Solar Calculator Configurable Parameters</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Default Tariff (INR/kWh)</label>
              <input
                type="number"
                step="0.1"
                value={calcData.defaultTariffInrPerUnit}
                onChange={(e) =>
                  setCalcData({ ...calcData, defaultTariffInrPerUnit: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Avg Daily Generation (kWh/kW)</label>
              <input
                type="number"
                step="0.1"
                value={calcData.avgDailyGenerationPerKw}
                onChange={(e) =>
                  setCalcData({ ...calcData, avgDailyGenerationPerKw: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Rooftop Sq. Ft. per kW</label>
              <input
                type="number"
                value={calcData.rooftopSqFtPerKw}
                onChange={(e) =>
                  setCalcData({ ...calcData, rooftopSqFtPerKw: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>System Efficiency (0.5–1)</label>
              <input
                type="number"
                step="0.01"
                value={calcData.defaultSystemEfficiency}
                onChange={(e) =>
                  setCalcData({ ...calcData, defaultSystemEfficiency: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Performance Ratio (0.5–1)</label>
              <input
                type="number"
                step="0.01"
                value={calcData.defaultPerformanceRatio}
                onChange={(e) =>
                  setCalcData({ ...calcData, defaultPerformanceRatio: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>CO₂ Factor (kg/kWh)</label>
              <input
                type="number"
                step="0.01"
                value={calcData.co2KgPerKwh}
                onChange={(e) =>
                  setCalcData({ ...calcData, co2KgPerKwh: Number(e.target.value) })
                }
                className={inputClass}
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
            <h3 className="text-sm font-bold">
              Optional Verified Cost Benchmark per kW (Leave 0 to show Custom Quote Required)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>On-Grid INR / kW</label>
                <input
                  type="number"
                  min="0"
                  value={calcData.indicativeCostPerKw?.onGridInr || 0}
                  onChange={(e) =>
                    setCalcData({
                      ...calcData,
                      indicativeCostPerKw: {
                        ...calcData.indicativeCostPerKw,
                        onGridInr: Number(e.target.value),
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Off-Grid INR / kW</label>
                <input
                  type="number"
                  min="0"
                  value={calcData.indicativeCostPerKw?.offGridInr || 0}
                  onChange={(e) =>
                    setCalcData({
                      ...calcData,
                      indicativeCostPerKw: {
                        ...calcData.indicativeCostPerKw,
                        offGridInr: Number(e.target.value),
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Hybrid INR / kW</label>
                <input
                  type="number"
                  min="0"
                  value={calcData.indicativeCostPerKw?.hybridInr || 0}
                  onChange={(e) =>
                    setCalcData({
                      ...calcData,
                      indicativeCostPerKw: {
                        ...calcData.indicativeCostPerKw,
                        hybridInr: Number(e.target.value),
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className={labelClass}>Verified Subsidy Note</label>
              <textarea
                rows={2}
                value={calcData.verifiedSubsidyNote}
                onChange={(e) => setCalcData({ ...calcData, verifiedSubsidyNote: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Engineering Assumption Notes</label>
              <textarea
                rows={2}
                value={calcData.assumptionNotes}
                onChange={(e) => setCalcData({ ...calcData, assumptionNotes: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>
        </>
      ) : null}

      {mode === 'website' && siteData ? (
        <>
          <h2 className="text-lg font-bold">Brand Identity, Analytics & Conversion Controls</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Working Brand Name (Configurable)</label>
              <input
                type="text"
                value={siteData.brandName}
                onChange={(e) => setSiteData({ ...siteData, brandName: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Primary Tagline</label>
              <input
                type="text"
                value={siteData.tagline}
                onChange={(e) => setSiteData({ ...siteData, tagline: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Brand Positioning Statement</label>
              <input
                type="text"
                value={siteData.positioning}
                onChange={(e) => setSiteData({ ...siteData, positioning: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Brand Logo URL (or Upload Logo)</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Leave blank for typographic wordmark"
                  value={siteData.logoPath}
                  onChange={(e) => setSiteData({ ...siteData, logoPath: e.target.value })}
                  className={inputClass}
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold cursor-pointer shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void handleLogoUpload(f);
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
            <h3 className="text-sm font-bold">Analytics, Search Console & Consent</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>GA4 Measurement ID</label>
                <input
                  placeholder="G-XXXXXXXXXX"
                  value={siteData.analytics.ga4MeasurementId}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      analytics: { ...siteData.analytics, ga4MeasurementId: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Google Tag Manager ID</label>
                <input
                  placeholder="GTM-XXXXXXX"
                  value={siteData.analytics.gtmContainerId}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      analytics: { ...siteData.analytics, gtmContainerId: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Google Search Console Verification Code</label>
                <input
                  value={siteData.analytics.searchConsoleVerification}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      analytics: {
                        ...siteData.analytics,
                        searchConsoleVerification: e.target.value,
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Meta Pixel ID</label>
                <input
                  value={siteData.analytics.metaPixelId}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      analytics: { ...siteData.analytics, metaPixelId: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={siteData.analytics.requireConsent}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    analytics: { ...siteData.analytics, requireConsent: e.target.checked },
                  })
                }
              />
              <span>Require cookie consent banner before initializing tracking tags</span>
            </label>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-3">
            <h3 className="text-sm font-bold">Exit-Intent Popup & Referral Program</h3>
            <label className="inline-flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={siteData.exitIntentPopup.enabled}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    exitIntentPopup: { ...siteData.exitIntentPopup, enabled: e.target.checked },
                  })
                }
              />
              <span>Enable Desktop Exit-Intent Consultation Popup</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Exit Popup Headline</label>
                <input
                  value={siteData.exitIntentPopup.headline}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      exitIntentPopup: { ...siteData.exitIntentPopup, headline: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Cooldown Hours</label>
                <input
                  type="number"
                  min="1"
                  value={siteData.exitIntentPopup.cooldownHours}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      exitIntentPopup: {
                        ...siteData.exitIntentPopup,
                        cooldownHours: Number(e.target.value),
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>Referral Program Reward Summary</label>
                <input
                  value={siteData.referralProgram.rewardSummary}
                  onChange={(e) =>
                    setSiteData({
                      ...siteData,
                      referralProgram: {
                        ...siteData.referralProgram,
                        rewardSummary: e.target.value,
                      },
                    })
                  }
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </>
      ) : null}

      {mode === 'social' && siteData ? (
        <>
          <h2 className="text-lg font-bold">Social Media Profile Links</h2>
          <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
            Only populated URLs appear in the public footer and social menus. Leave empty until verified profiles are ready.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(['facebook', 'instagram', 'youtube', 'googleBusiness', 'linkedin'] as const).map(
              (key) => (
                <div key={key}>
                  <label className={labelClass}>{key} URL</label>
                  <input
                    type="url"
                    placeholder={`https://...`}
                    value={siteData.socialLinks[key]}
                    onChange={(e) =>
                      setSiteData({
                        ...siteData,
                        socialLinks: { ...siteData.socialLinks, [key]: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </div>
              ),
            )}
          </div>
        </>
      ) : null}

      {mode === 'contact' && siteData ? (
        <>
          <h2 className="text-lg font-bold">Contact Details, WhatsApp & Office Location</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Public Contact Phone</label>
              <input
                value={siteData.contactPhone}
                onChange={(e) => setSiteData({ ...siteData, contactPhone: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Public Contact Email</label>
              <input
                type="email"
                value={siteData.contactEmail || ''}
                onChange={(e) => setSiteData({ ...siteData, contactEmail: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>WhatsApp Number (Digits with country code)</label>
              <input
                value={siteData.whatsappNumber}
                onChange={(e) => setSiteData({ ...siteData, whatsappNumber: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Default WhatsApp Pre-filled Message</label>
              <input
                value={siteData.defaultWhatsappMessage}
                onChange={(e) =>
                  setSiteData({ ...siteData, defaultWhatsappMessage: e.target.value })
                }
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Registered Office Address</label>
              <textarea
                rows={2}
                value={siteData.officeAddress}
                onChange={(e) => setSiteData({ ...siteData, officeAddress: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Footer Brand Description</label>
              <textarea
                rows={2}
                value={siteData.footerDescription}
                onChange={(e) => setSiteData({ ...siteData, footerDescription: e.target.value })}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Google Maps Embed Query</label>
              <input
                value={siteData.googleMapsEmbedQuery}
                onChange={(e) =>
                  setSiteData({ ...siteData, googleMapsEmbedQuery: e.target.value })
                }
                className={inputClass}
              />
            </div>
          </div>
        </>
      ) : null}

      {mode === 'seo' && siteData ? (
        <>
          <h2 className="text-lg font-bold">Global SEO Defaults & Location Keywords</h2>
          <p className="text-xs text-[#64748B] dark:text-[#CBD5E1]">
            For per-page SEO meta titles and descriptions, also use the Page Management and Blog Management sections.
          </p>
          <div className="space-y-4">
            <div>
              <label className={labelClass}>Default SEO Title</label>
              <input
                value={siteData.seoDefaults?.defaultTitle || ''}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    seoDefaults: { ...siteData.seoDefaults, defaultTitle: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Default Meta Description</label>
              <textarea
                rows={3}
                value={siteData.seoDefaults?.defaultDescription || ''}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    seoDefaults: { ...siteData.seoDefaults, defaultDescription: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Primary Market / Target City</label>
              <input
                value={siteData.seoDefaults?.primaryCity || ''}
                onChange={(e) =>
                  setSiteData({
                    ...siteData,
                    seoDefaults: { ...siteData.seoDefaults, primaryCity: e.target.value },
                  })
                }
                className={inputClass}
              />
            </div>
          </div>
        </>
      ) : null}

      <button
        type="submit"
        disabled={saving || (!siteData && !calcData)}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#FBD40B] text-[#111827] font-bold text-sm hover:bg-[#E5BE00] disabled:opacity-50 cursor-pointer"
      >
        <Save className="w-4 h-4" />
        <span>{saving ? 'Saving...' : 'Save Changes'}</span>
      </button>
    </form>
  );
}
