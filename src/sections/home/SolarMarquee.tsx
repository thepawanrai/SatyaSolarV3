import { Sun } from 'lucide-react';

const MARQUEE_ITEMS = [
  'Residential Rooftop Solar',
  'Commercial Solar Systems',
  'Industrial Solar Arrays',
  'On-Grid Net Metering',
  'Off-Grid Battery Independence',
  'Hybrid Solar Storage',
  'PM Surya Ghar Guidance',
  'Lucknow & Uttar Pradesh',
];

export function SolarMarquee() {
  return (
    <div
      className="bg-[#102F42] dark:bg-[#0B111C] text-white py-3.5 overflow-hidden border-y border-white/10"
      aria-label="Core Solar Energy Capabilities"
    >
      <div className="animate-solor-marquee items-center">
        {[0, 1].map((loopIndex) => (
          <div key={loopIndex} className="flex items-center shrink-0">
            {MARQUEE_ITEMS.map((item) => (
              <div key={`${loopIndex}-${item}`} className="flex items-center shrink-0">
                <span className="font-display text-sm sm:text-base font-bold tracking-tight px-5 sm:px-7 whitespace-nowrap text-white/95">
                  {item}
                </span>
                <Sun
                  className="w-4 h-4 text-[#FBD40B] shrink-0"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
