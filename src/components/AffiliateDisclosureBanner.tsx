import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface AffiliateDisclosureBannerProps {
  className?: string;
}

export const AffiliateDisclosureBanner: React.FC<AffiliateDisclosureBannerProps> = ({
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 text-xs text-[#475569] leading-relaxed ${className}`}
      role="region"
      aria-label="Commercial Affiliate Disclosure"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <p>
          <strong className="font-semibold text-[#0F172A]">Editorial &amp; Affiliate Disclosure: </strong>
          {SITE_CONFIG.affiliateDisclosureText}
        </p>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-1 font-semibold text-[#0F6E4A] hover:text-[#0B563A] shrink-0 self-start sm:self-auto cursor-pointer transition-colors"
        >
          <span>{isOpen ? 'Hide Details' : 'How We Stay Independent'}</span>
          {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {isOpen && (
        <div className="mt-3 pt-3 border-t border-[#E2E8F0] text-xs text-[#475569] space-y-1.5 origin-top animate-disclosure-in">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#0F6E4A] shrink-0 mt-0.5" />
            <p className="max-w-[68ch]">
              <strong className="text-[#0F172A]">Zero Commission Influence:</strong> Product selections, clinical dosage audits, and rankings are governed solely by published peer-reviewed studies and transparent pricing. 77 Reviews editors and medical reviewers never receive sales-based bonuses.
            </p>
          </div>
          <p className="pl-6 text-[#64748B] max-w-[68ch]">
            We partner with verified networks (including ClickBank, ShareASale, and BuyGoods) and direct brands. Products with hidden proprietary blends or unsupported medical claims are penalized regardless of commission rate.
          </p>
        </div>
      )}
    </div>
  );
};
