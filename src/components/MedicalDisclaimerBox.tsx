import React from 'react';
import { AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface MedicalDisclaimerBoxProps {
  className?: string;
}

export const MedicalDisclaimerBox: React.FC<MedicalDisclaimerBoxProps> = ({
  className = ''
}) => {
  return (
    <aside
      className={`rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-xs text-[#475569] ${className}`}
      aria-label="Medical and Health Information Boundaries"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
        <div className="space-y-1.5">
          <p className="font-semibold text-[#0F172A] text-sm">
            FDA &amp; Medical Information Disclaimer
          </p>
          <p className="leading-relaxed">
            {SITE_CONFIG.medicalDisclaimerText}
          </p>
          <p className="text-[#64748B]">
            Statements evaluated on this page have not been evaluated by the Food and Drug Administration (FDA). Dietary supplements are not intended to diagnose, treat, cure, or prevent any disease.
          </p>
        </div>
      </div>
    </aside>
  );
};
