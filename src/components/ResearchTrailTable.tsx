import React, { useState } from 'react';
import { ExternalLink, CheckCircle2, AlertTriangle, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { ResearchCitation } from '../types';
import { formatCountLabel } from '../utils/format';

interface ResearchTrailTableProps {
  citations: ResearchCitation[];
  title?: string;
}

export const ResearchTrailTable: React.FC<ResearchTrailTableProps> = ({
  citations,
  title = 'Documented Research Trail & Primary Evidence'
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!citations || citations.length === 0) {
    return null;
  }

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className="my-10 rounded-xl border border-[#E2E8F0] bg-white overflow-hidden"
      aria-labelledby="research-trail-heading"
    >
      <div className="p-5 border-b border-[#E2E8F0] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3
            id="research-trail-heading"
            className="text-sm sm:text-base font-serif font-bold text-[#0F172A] flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-[#0F6E4A] shrink-0" />
            <span>{title}</span>
          </h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Peer-reviewed studies, systematic reviews, and clinical agency sources verifying claims made in this analysis.
          </p>
        </div>
        <span className="text-xs tabular-nums text-[#0F6E4A] font-semibold shrink-0">
          {formatCountLabel(citations.length, 'Verified Source', 'Verified Sources')}
        </span>
      </div>

      <div className="divide-y divide-[#E2E8F0]">
        {citations.map((cite, index) => {
          const isExpanded = expandedId === cite.id;
          return (
            <div key={cite.id} className="p-4 sm:p-5 hover:bg-[#F8FAFC]/60 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#64748B] tabular-nums">[{index + 1}]</span>
                    <span className="font-semibold text-[#0F172A]">{cite.sourceType}</span>
                    <span aria-hidden="true">·</span>
                    <span>Tier {cite.hierarchyTier} Hierarchy</span>
                    <span aria-hidden="true">·</span>
                    <span>Verified {cite.lastCheckedDate}</span>
                  </div>

                  <h4 className="text-sm font-semibold text-[#0F172A] leading-snug">
                    {cite.title}
                  </h4>

                  <p className="text-xs text-[#475569]">
                    <span className="italic">{cite.authors}</span> —{' '}
                    <strong className="font-semibold text-[#0F172A]">{cite.journal}</strong>{' '}
                    <span className="tabular-nums">({cite.year})</span>
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={cite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-[#64748B] hover:text-[#0F6E4A] hover:bg-[#F3F5F4] transition-colors"
                    title="Open PubMed / Primary Source"
                    aria-label={`Open primary source for ${cite.title}`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleExpand(cite.id)}
                    className="p-2 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F5F4] transition-colors cursor-pointer"
                    aria-expanded={isExpanded}
                    aria-label="Toggle citation details"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div className="mt-3 pt-3 border-t border-[#E2E8F0] text-xs space-y-2 bg-[#F8FAFC] rounded-lg p-3.5 origin-top animate-disclosure-in">
                  <div className="flex items-start gap-2">
                    {cite.directlySupportsClaim ? (
                      <CheckCircle2 className="w-4 h-4 text-[#0F6E4A] shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <span className="font-semibold text-[#0F172A]">Direct Findings: </span>
                      <span className="text-[#334155]">{cite.keyFindings}</span>
                    </div>
                  </div>

                  <div className="pl-6 text-[#475569]">
                    <span className="font-semibold text-[#0F172A]">Study Limitations: </span>
                    <span>{cite.limitations}</span>
                  </div>

                  <div className="pl-6 pt-1 flex items-center gap-4 text-[#64748B] tabular-nums">
                    {cite.pmid && <span>PMID: {cite.pmid}</span>}
                    {cite.doi && <span>DOI: {cite.doi}</span>}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
