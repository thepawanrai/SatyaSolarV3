import { useState } from 'react';
import { useSiteSettings } from '../../contexts/SiteSettingsContext';
import { getSavedAnalyticsConsent, setAnalyticsConsent } from '../../utils/analytics';

export function ConsentBanner() {
  const { settings } = useSiteSettings();
  const hasTrackingId = Boolean(
    settings.analytics.ga4MeasurementId ||
      settings.analytics.gtmContainerId ||
      settings.analytics.metaPixelId,
  );
  const [dismissed, setDismissed] = useState(() => getSavedAnalyticsConsent() !== null);

  if (!settings.analytics.requireConsent || !hasTrackingId || dismissed) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Analytics consent"
      className="fixed bottom-4 right-4 z-40 max-w-sm rounded-xl bg-white dark:bg-[#263244] border border-slate-200 dark:border-slate-700 shadow-xl p-4"
    >
      <p className="text-xs font-bold text-[#164059] dark:text-[#F9FAFB]">
        Privacy & Analytics Preferences
      </p>
      <p className="mt-1 text-xs leading-relaxed text-[#64748B] dark:text-[#CBD5E1]">
        We use optional analytics cookies to understand visitor journeys and improve solar
        resources.
      </p>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setAnalyticsConsent(true);
            setDismissed(true);
          }}
          className="px-3 py-1.5 rounded-lg bg-[#217B3F] text-white text-xs font-semibold hover:bg-[#175E2E] cursor-pointer"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => {
            setAnalyticsConsent(false);
            setDismissed(true);
          }}
          className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-xs font-semibold text-[#64748B] dark:text-[#CBD5E1] cursor-pointer"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
