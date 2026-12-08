import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { FloatingActions } from '../ui/FloatingActions';
import { SocialProofToast } from '../ui/SocialProofToast';
import { Modal } from '../ui/Modal';
import { ContactForm } from '../ui/ContactForm';
import { Preloader } from '../ui/Preloader';
import { ExitIntentPopup } from '../ui/ExitIntentPopup';
import { ConsentBanner } from '../ui/ConsentBanner';
import { useConsultation } from '../../contexts/ConsultationContext';

export function MainLayout({ children }: { children?: React.ReactNode }) {
  const { isOpen, defaultSegment, closeConsultation } = useConsultation();
  const { pathname } = useLocation();
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const isDigitalCardPage =
    normalizedPath === '/anand-yadav' || normalizedPath === '/about/anand-yadav';

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-white dark:bg-[#111827] text-[#164059] dark:text-[#F9FAFB]">
      {!isDigitalCardPage ? <Preloader /> : null}
      {!isDigitalCardPage ? <Header /> : null}
      <main className="flex-1 min-w-0">{children ?? <Outlet />}</main>
      {!isDigitalCardPage ? (
        <>
          <Footer />
          <FloatingActions />
          <SocialProofToast />
          <ExitIntentPopup />
          <ConsentBanner />
        </>
      ) : null}

      <Modal
        isOpen={isOpen}
        onClose={closeConsultation}
        title="Schedule a Free Solar Site Visit in Lucknow"
        subtitle="Share your name, mobile number, city, and solar requirement below so our team can assist you."
      >
        <ContactForm
          defaultSegment={defaultSegment}
          mode="site_visit"
          source="site_visit_form"
          compact
        />
      </Modal>
    </div>
  );
}
