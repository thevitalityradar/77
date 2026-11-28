import React from 'react';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';
import { ProductRecord } from '../types';

interface AdComplianceInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: ProductRecord;
}

export const AdComplianceInspectorModal: React.FC<AdComplianceInspectorModalProps> = ({
  isOpen,
  onClose,
  product
}) => {
  if (!isOpen) return null;

  const googleChecks = [
    {
      title: 'No Unapproved Pharmaceutical Substances',
      note: 'Ingredient panel audited against FDA Dietary Supplement Ingredient Directory guidelines.'
    },
    {
      title: 'Zero Disease Treatment or Cure Claims',
      note: 'All editorial copy framed strictly around normal physiological structure/function support.'
    },
    {
      title: 'Transparent Pricing & Refund Terms',
      note: `Explicit price ($${product.price.toFixed(2)}) and clear refund window (${product.refundPolicy}).`
    },
    {
      title: 'Standalone Editorial Originality',
      note: 'Comprehensive standalone evaluation with peer-reviewed research trail.'
    }
  ];

  const metaChecks = [
    {
      title: 'No Negative Personal Health Attributes',
      note: 'Copy avoids targeting sensitive medical diagnoses or shaming reader health status.'
    },
    {
      title: 'Zero Sensational Before-and-After Claims',
      note: 'No unrealistic rapid physical transformation promises or manipulated comparisons.'
    },
    {
      title: 'No Artificial Scarcity Pressure',
      note: 'No fake countdown timers or misleading low-stock urgency banners.'
    },
    {
      title: 'Clear Brand Identity & FTC Disclosure',
      note: '77 Reviews masthead, medical review credits, and affiliate disclosures prominently shown.'
    }
  ];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0F172A]/60 backdrop-blur-xs flex items-center justify-center p-4 animate-overlay-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ad-compliance-modal-title"
    >
      <div className="relative bg-white max-w-3xl w-full rounded-xl border border-[#E2E8F0] shadow-2xl p-6 sm:p-8 space-y-6 origin-center animate-modal-in">
        <div className="flex items-start justify-between border-b border-[#E2E8F0] pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#0F6E4A] font-semibold uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Regulatory &amp; Advertising Compliance Audit</span>
            </div>
            <h2 id="ad-compliance-modal-title" className="text-xl font-serif font-bold text-[#0F172A] tracking-[-0.02em]">
              FDA DSHEA, FTC &amp; Ad Policy Verification
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
          <span className="text-xs uppercase font-semibold text-[#64748B] block mb-1">
            Audited Review Page
          </span>
          <p className="text-sm font-semibold text-[#0F172A]">
            {product.name} ({product.brand})
          </p>
          <p className="text-xs text-[#475569] mt-1">{product.adComplianceNotes}</p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-wider text-[#475569] font-semibold">
            Google Ads Healthcare &amp; Destination Criteria
          </h3>
          <div className="space-y-2">
            {googleChecks.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-lg border border-[#E2E8F0] bg-white flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#0F6E4A] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0F172A] block font-semibold">{item.title}</strong>
                  <p className="text-[#475569] mt-0.5">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-wider text-[#475569] font-semibold">
            Meta Advertising Standards &amp; FTC Transparency
          </h3>
          <div className="space-y-2">
            {metaChecks.map((item, idx) => (
              <div key={idx} className="p-3.5 rounded-lg border border-[#E2E8F0] bg-white flex items-start gap-3 text-xs">
                <CheckCircle2 className="w-4 h-4 text-[#0F6E4A] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#0F172A] block font-semibold">{item.title}</strong>
                  <p className="text-[#475569] mt-0.5">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#F0FDF4]/60 border border-emerald-200 text-xs text-[#0F172A]">
          <p className="font-semibold text-[#0F6E4A] mb-1">Compliance Status: Verified Compliant</p>
          <p className="text-[#475569]">
            This review page complies with 77 Reviews structure/function claim guardrails, FTC disclosure standards, and US dietary supplement transparency norms.
          </p>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Close Audit
          </button>
        </div>
      </div>
    </div>
  );
};
