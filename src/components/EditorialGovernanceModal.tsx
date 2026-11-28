import React from 'react';
import { X, CheckCircle, Shield, Award } from 'lucide-react';
import { ArticleRecord, ProductRecord, EditorialStatus } from '../types';

interface EditorialGovernanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  item?: ArticleRecord | ProductRecord;
}

export const EditorialGovernanceModal: React.FC<EditorialGovernanceModalProps> = ({
  isOpen,
  onClose,
  item
}) => {
  if (!isOpen) return null;

  const statusWorkflow: { status: EditorialStatus; label: string; desc: string }[] = [
    { status: 'draft', label: '1. Research & Draft', desc: 'Initial clinical data synthesis & fact gathering.' },
    { status: 'research_required', label: '2. Source Inspection', desc: 'Cross-verifying claims against PubMed & Cochrane.' },
    { status: 'editorial_review', label: '3. Editorial Review', desc: 'Senior editor audit for tone, clarity & objectivity.' },
    { status: 'specialist_review_required', label: '4. Medical Review', desc: 'Physician or Registered Dietitian clinical sign-off.' },
    { status: 'approved', label: '5. Approved for Staging', desc: 'All clinical claims substantiated; FTC disclosures verified.' },
    { status: 'published', label: '6. Production Published', desc: 'Live in public index with active citation trail.' }
  ];

  const currentStatus = item?.editorialStatus || 'published';

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0F172A]/60 backdrop-blur-xs flex items-center justify-center p-4 animate-overlay-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="governance-modal-title"
    >
      <div className="relative bg-white max-w-3xl w-full rounded-xl border border-[#E2E8F0] shadow-2xl p-6 sm:p-8 space-y-6 origin-center animate-modal-in">
        <div className="flex items-start justify-between border-b border-[#E2E8F0] pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#0F6E4A] font-semibold uppercase tracking-wider mb-1">
              <Shield className="w-4 h-4" />
              <span>77 Reviews Editorial Governance</span>
            </div>
            <h2 id="governance-modal-title" className="text-xl font-serif font-bold text-[#0F172A] tracking-[-0.02em]">
              Content Quality &amp; Verification Inspector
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

        {item && (
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4">
            <span className="text-xs uppercase tracking-wider text-[#64748B] font-semibold block mb-1">
              Inspecting Record
            </span>
            <p className="text-sm font-semibold text-[#0F172A]">
              {'title' in item ? item.title : item.name}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B] mt-2">
              <span>
                Risk Tier: <strong className="text-[#0F172A]">{item.medicalRiskLevel}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Last Verified:{' '}
                <strong className="text-[#0F172A] tabular-nums">
                  {'lastUpdatedDate' in item ? item.lastUpdatedDate : item.lastVerifiedDate}
                </strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                Citations Attached:{' '}
                <strong className="text-[#0F172A] tabular-nums">{item.citations?.length || 0}</strong>
              </span>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Publishing Gate Status &amp; Human Review Verification
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {statusWorkflow.map((step) => {
              const isCurrent = step.status === currentStatus;
              return (
                <div
                  key={step.status}
                  className={`p-3.5 rounded-lg border flex items-start gap-2.5 ${
                    isCurrent
                      ? 'border-[#0F6E4A] bg-[#F0FDF4]/60'
                      : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <CheckCircle className="w-4 h-4 text-[#0F6E4A] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-[#0F172A] block">{step.label}</span>
                    <span className="text-[#475569]">{step.desc}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#E2E8F0] pt-4 space-y-3 text-xs text-[#475569]">
          <h3 className="font-semibold text-[#0F172A] flex items-center gap-2">
            <Award className="w-4 h-4 text-[#0F6E4A]" />
            <span>Editorial Guardrails</span>
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-4 list-disc">
            <li>Human clinical specialist sign-off on all health-sensitive evaluations.</li>
            <li>Zero fabricated clinical trials, PubMed PMIDs, or invented credentials.</li>
            <li>Zero disease cure or guaranteed rapid medical outcome claims.</li>
            <li>Affiliate compensation never alters editorial scores or warnings.</li>
          </ul>
        </div>

        <div className="pt-4 border-t border-[#E2E8F0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-5 text-xs font-semibold text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
