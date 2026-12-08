import { SERVICES } from '../data/siteContent';
import { useConsultation } from '../contexts/ConsultationContext';
import { SeoMeta } from '../components/seo/SeoMeta';
import { PageBanner } from '../components/layout/PageBanner';
import { ServiceCard } from '../components/ui/Cards';
import { PrimaryButton } from '../components/ui/Button';

export function ServicesPage() {
  const { openConsultation } = useConsultation();

  return (
    <>
      <SeoMeta
        title="Solar Services in Lucknow - Installation, Custom Design & Maintenance"
        description="Explore solar system installations, custom solar engineering, maintenance and repair, and government financing guidance in Lucknow by Satya Solar Solution."
      />
      <PageBanner
        breadcrumbs={[{ label: 'Services' }]}
        kicker="End-to-End Capabilities"
        title="Solar Services"
        subtitle="Structured engineering, compliant installation, preventive maintenance, and financing guidance for Lucknow homes and enterprises."
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.id}
                number={service.number}
                title={service.title}
                summary={service.summary}
                deliverables={service.deliverables}
                image={service.image}
                to="/contact"
              />
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#EAF5EE] dark:bg-[#1F2937] border border-[#217B3F]/20 dark:border-slate-700 p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#164059] dark:text-[#F9FAFB]">
                Need a customized site assessment in Lucknow?
              </h2>
              <p className="mt-1 text-sm text-[#64748B] dark:text-[#CBD5E1]">
                Share your roof type and power requirements to schedule an inspection.
              </p>
            </div>
            <PrimaryButton onClick={() => openConsultation('Residential Solar')}>
              Get a Free Solar Site Visit
            </PrimaryButton>
          </div>
        </div>
      </section>
    </>
  );
}
