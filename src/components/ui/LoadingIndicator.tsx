import React from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingIndicator({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-2.5 py-8 text-sm text-[#64748B] dark:text-[#CBD5E1]">
      <Loader2 className="w-5 h-5 animate-spin text-[#FBD40B]" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
