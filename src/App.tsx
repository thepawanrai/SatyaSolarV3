import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { ConsultationProvider } from './contexts/ConsultationContext';
import { SiteSettingsProvider } from './contexts/SiteSettingsContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';
import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  CompanyProfilePage,
  LeadershipTeamPage,
  MediaAwardsPage,
} from './pages/AboutPages';
import { DigitalVisitingCardPage } from './pages/DigitalVisitingCardPage';
import { ServicesPage } from './pages/ServicesPage';
import {
  SolarSolutionDetailPage,
  SolarSolutionsOverviewPage,
} from './pages/SolarSolutionsPage';
import {
  IndustriesOverviewPage,
  IndustryDetailPage,
} from './pages/IndustriesPage';
import { PmSuryaGharPage } from './pages/PmSuryaGharPage';
import { FinancePage } from './pages/FinancePage';
import {
  GalleryPage,
  PartnersPage,
  PortfolioDetailPage,
  PortfolioListingPage,
  TestimonialsPage,
} from './pages/PortfolioPages';
import { BlogArticlePage, BlogListingPage } from './pages/BlogPages';
import { ContactPage } from './pages/ContactPage';
import {
  CareersPage,
  ChannelPartnerPage,
  FaqsPage,
  HelpCenterPage,
  MaintenanceSupportPage,
  ReferAndEarnPage,
  WarrantyPage,
} from './pages/SupportPages';
import {
  CancellationPolicyPage,
  LegalOverviewPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalPages';
import {
  SolarEnergyCalculatorPage,
  SolarInstallationCalculatorPage,
} from './pages/CalculatorsPages';
import { AdminPortalPage } from './pages/admin/AdminPortalPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <SiteSettingsProvider>
        <AdminAuthProvider>
          <ConsultationProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                {/* Standalone Admin Portal */}
                <Route path="/admin/*" element={<AdminPortalPage />} />

                {/* Public Website Routes */}
                <Route element={<MainLayout />}>
                  <Route path="/" element={<HomePage />} />

                  {/* About */}
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/about/company-profile" element={<CompanyProfilePage />} />
                  <Route path="/about/leadership-team" element={<LeadershipTeamPage />} />
                  <Route path="/about/awards" element={<MediaAwardsPage />} />
                  <Route path="/about/media-awards" element={<MediaAwardsPage />} />
                  <Route path="/anand-yadav" element={<DigitalVisitingCardPage />} />
                  <Route path="/about/anand-yadav" element={<DigitalVisitingCardPage />} />

                  {/* Core Offerings */}
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/solar-solutions" element={<SolarSolutionsOverviewPage />} />
                  <Route path="/solar-solutions/:slug" element={<SolarSolutionDetailPage />} />

                  {/* Solar Calculators */}
                  <Route
                    path="/calculators/solar-installation"
                    element={<SolarInstallationCalculatorPage />}
                  />
                  <Route path="/calculators/solar-energy" element={<SolarEnergyCalculatorPage />} />

                  {/* Industries */}
                  <Route path="/industries" element={<IndustriesOverviewPage />} />
                  <Route path="/industries/all" element={<Navigate to="/industries" replace />} />
                  <Route path="/industries/:slug" element={<IndustryDetailPage />} />

                  {/* Schemes, Finance, Portfolio, Partners, Blog, Contact */}
                  <Route path="/pm-surya-ghar-yojana" element={<PmSuryaGharPage />} />
                  <Route path="/finance" element={<FinancePage />} />
                  <Route path="/solar-finance" element={<Navigate to="/finance" replace />} />
                  <Route path="/portfolio" element={<PortfolioListingPage />} />
                  <Route path="/portfolio/:id" element={<PortfolioDetailPage />} />
                  <Route path="/partners" element={<PartnersPage />} />
                  <Route path="/blog" element={<BlogListingPage />} />
                  <Route path="/blog/:slug" element={<BlogArticlePage />} />
                  <Route path="/contact" element={<ContactPage />} />

                  {/* Extended Public Pages */}
                  <Route path="/testimonials" element={<TestimonialsPage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/maintenance-support" element={<MaintenanceSupportPage />} />
                  <Route path="/careers" element={<CareersPage />} />
                  <Route path="/refer-and-earn" element={<ReferAndEarnPage />} />
                  <Route path="/become-a-channel-partner" element={<ChannelPartnerPage />} />
                  <Route path="/help-center" element={<HelpCenterPage />} />
                  <Route path="/warranty-guarantee" element={<WarrantyPage />} />
                  <Route path="/faqs" element={<FaqsPage />} />

                  {/* Legal */}
                  <Route path="/legal" element={<LegalOverviewPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                  <Route path="/terms-and-conditions" element={<TermsPage />} />
                  <Route path="/cancellation-policy" element={<CancellationPolicyPage />} />

                  {/* Fallback */}
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </ConsultationProvider>
        </AdminAuthProvider>
      </SiteSettingsProvider>
    </ThemeProvider>
  );
}
