import React, { createContext, useContext, useState } from 'react';

interface ConsultationContextValue {
  isOpen: boolean;
  defaultSegment: string;
  openConsultation: (segment?: string) => void;
  closeConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextValue | undefined>(undefined);

export function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [defaultSegment, setDefaultSegment] = useState('Residential Solar');

  const openConsultation = (segment?: string) => {
    if (segment) setDefaultSegment(segment);
    setIsOpen(true);
  };

  const closeConsultation = () => setIsOpen(false);

  return (
    <ConsultationContext.Provider
      value={{ isOpen, defaultSegment, openConsultation, closeConsultation }}
    >
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultation() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error('useConsultation must be used within ConsultationProvider');
  }
  return ctx;
}
