import React, { useState } from 'react';
import { INGREDIENTS_DATABASE } from '../data/ingredients';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { Search, ExternalLink, ShieldCheck, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { MedicalDisclaimerBox } from '../components/MedicalDisclaimerBox';
import { pluralize } from '../utils/format';

interface IngredientsDirectoryPageProps {
  onNavigate: (path: string) => void;
}

export const IngredientsDirectoryPage: React.FC<IngredientsDirectoryPageProps> = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<'all' | 'A' | 'B'>('all');

  const filtered = INGREDIENTS_DATABASE.filter((ing) => {
    const matchesQuery =
      ing.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ing.primaryCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ing.aliases.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesGrade = selectedGrade === 'all' || ing.evidenceGrade === selectedGrade;

    return matchesQuery && matchesGrade;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-10 space-y-3">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#0F6E4A] font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>NIH Office of Dietary Supplements &amp; PubMed Grounded</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F172A] tracking-[-0.02em]">
          Scientific Ingredient Evidence Database
        </h1>
        <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-[68ch]">
          Clinical evaluations of active dietary supplement compounds. We examine human trial evidence grades, studied effective dosages, biochemical mechanisms, and unsubstantiated marketing claims.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center rounded-xl bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by compound name or function..."
            className="w-full bg-white border border-[#E2E8F0] rounded-lg pl-10 pr-3 py-2 text-xs sm:text-sm text-[#0F172A] focus:outline-none focus:border-[#0F6E4A]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto text-xs">
          <span className="text-[#64748B] font-medium">Evidence Grade:</span>
          {(
            [
              { id: 'all', label: 'All Grades' },
              { id: 'A', label: 'Grade A (Meta-Analyses)' },
              { id: 'B', label: 'Grade B (RCTs)' }
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSelectedGrade(btn.id)}
              className={`px-3 py-1.5 font-semibold rounded-lg border transition-[transform,background-color,color,border-color] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                selectedGrade === btn.id
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F3F5F4]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Ingredients List */}
      <div className="space-y-8">
        {filtered.map((ing) => (
          <article
            key={ing.id}
            id={ing.id}
            className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-8 space-y-6 scroll-mt-24 shadow-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <h2 className="text-2xl font-serif font-bold text-[#0F172A]">{ing.name}</h2>
                  <EvidenceBadge grade={ing.evidenceGrade} />
                </div>
                <div className="text-xs text-[#64748B] flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-[#0F172A]">{ing.primaryCategory}</span>
                  <span aria-hidden="true">·</span>
                  <span>Aliases: {ing.aliases.join(', ')}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {ing.totalPubMedStudies}+ PubMed {pluralize(ing.totalPubMedStudies, 'Trial', 'Trials')}
                  </span>
                </div>
              </div>

              <a
                href={ing.nihFactSheetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0F6E4A] border border-[#E2E8F0] rounded-lg px-3.5 py-2 shrink-0 self-start sm:self-auto bg-[#F8FAFC] hover:bg-[#F3F5F4] transition-colors"
              >
                <span>NIH Fact Sheet</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#F0FDF4]/60 border border-emerald-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="uppercase font-bold text-[#0F6E4A] block text-[11px]">
                  Clinically Studied Human Daily Dose
                </span>
                <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                  {ing.clinicallyStudiedDose}
                </span>
              </div>
              <span className="text-xs text-[#475569]">
                Benchmark grounded in double-blind peer-reviewed RCTs.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2.5">
                <span className="font-semibold uppercase tracking-wider flex items-center gap-1.5 text-xs text-[#0F6E4A]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Clinically Substantiated Benefits</span>
                </span>
                <ul className="space-y-2 text-[#334155]">
                  {ing.provenBenefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#0F6E4A] font-bold">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2.5">
                <span className="font-semibold uppercase tracking-wider flex items-center gap-1.5 text-xs text-rose-700">
                  <XCircle className="w-4 h-4 text-rose-600" />
                  <span>Unsupported Marketing Claims</span>
                </span>
                <ul className="space-y-2 text-[#475569]">
                  {ing.unsupportedClaims.map((u, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-rose-600 font-bold">•</span>
                      <span>{u}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="text-xs sm:text-sm space-y-1.5">
              <span className="font-semibold text-[#0F172A] uppercase tracking-wider text-xs block">
                Biochemical Mechanism of Action
              </span>
              <p className="text-[#475569] leading-relaxed max-w-[70ch]">
                {ing.mechanismsOfAction}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F3F5F4] border border-[#E2E8F0] text-xs space-y-2.5">
              <div className="flex items-center gap-2 font-semibold text-[#0F172A] uppercase tracking-wider">
                <AlertCircle className="w-4 h-4 text-[#D97706]" />
                <span>Safety Profile &amp; Contraindications</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#475569]">
                <div>
                  <strong className="block text-[#0F172A] mb-1">Known Side Effects:</strong>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {ing.knownSideEffects.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong className="block text-[#0F172A] mb-1">Contraindications:</strong>
                  <ul className="list-disc pl-4 space-y-0.5">
                    {ing.contraindications.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <MedicalDisclaimerBox />
    </div>
  );
};
