import React, { useState, useEffect } from 'react';
import { ShieldCheck, Mail, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { REVIEWERS } from '../data/authors';
import { METADATA_CATALOG } from '../data/metadataCatalog';

interface TrustAndLegalPagesProps {
  initialSlug?: string;
  onNavigate: (path: string) => void;
}

export const TrustAndLegalPages: React.FC<TrustAndLegalPagesProps> = ({
  initialSlug = 'about',
  onNavigate
}) => {
  const [activeSlug, setActiveSlug] = useState(initialSlug);

  useEffect(() => {
    if (initialSlug && initialSlug !== activeSlug) {
      setActiveSlug(initialSlug);
    }
  }, [initialSlug]);

  const tabs = [
    { slug: 'about', label: 'About 77 Reviews' },
    { slug: 'editorial-policy', label: 'Editorial Policy' },
    { slug: 'methodology', label: 'Research Methodology' },
    { slug: 'medical-review', label: 'Medical Review Board' },
    { slug: 'affiliate-disclosure', label: 'Affiliate Disclosure' },
    { slug: 'corrections', label: 'Corrections Policy' },
    { slug: 'contact', label: 'Contact Us' },
    { slug: 'privacy', label: 'Privacy Policy' },
    { slug: 'terms', label: 'Terms of Use' }
  ];

  const pageMeta = METADATA_CATALOG[`/${activeSlug}`] || METADATA_CATALOG['/about'];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <nav aria-label="Breadcrumb" className="text-xs text-[#64748B] flex items-center gap-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#0F172A] transition-colors"
        >
          Home
        </a>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-[#0F172A] font-medium">
          {tabs.find((t) => t.slug === activeSlug)?.label || 'Governance'}
        </span>
      </nav>

      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-10 space-y-3">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#0F6E4A] font-semibold">
          <ShieldCheck className="w-4 h-4" />
          <span>Editorial Governance &amp; Institutional Transparency</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F172A] tracking-[-0.02em]">
          {pageMeta.h1}
        </h1>
        <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-[68ch]">
          {pageMeta.description}
        </p>
      </div>

      <div
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]"
        role="tablist"
      >
        {tabs.map((tab) => (
          <a
            key={tab.slug}
            href={`/${tab.slug}`}
            onClick={(e) => {
              e.preventDefault();
              setActiveSlug(tab.slug);
              onNavigate(`/${tab.slug}`);
            }}
            className={`py-2 px-3.5 text-xs font-medium rounded-lg transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.97] ${
              activeSlug === tab.slug
                ? 'bg-white text-[#0F172A] border border-[#E2E8F0] shadow-xs font-semibold'
                : 'text-[#475569] hover:text-[#0F172A]'
            }`}
          >
            {tab.label}
          </a>
        ))}
      </div>

      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-10 shadow-xs">
        {activeSlug === 'about' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              About 77 Reviews
            </h2>
            <p className="max-w-[68ch]">
              <strong>77 Reviews</strong> is an independent editorial publication dedicated to health, fitness, and dietary supplement analysis for US readers. Founded in 2026, our mission is to cut through deceptive marketing, inflated label claims, and commercial hype by grounding every product review in peer-reviewed human clinical science.
            </p>
            <h3 className="text-base font-bold text-[#0F172A] pt-2">Our Core Principles</h3>
            <ul className="list-disc pl-5 space-y-2 text-[#475569]">
              <li>
                <strong>Evidence Over Marketing:</strong> We verify ingredient dosages against published human clinical trials, not manufacturer brochures.
              </li>
              <li>
                <strong>Strict Medical Boundaries:</strong> We clearly explain what supplements can and cannot do, never claiming a supplement cures, treats, or replaces physician care.
              </li>
              <li>
                <strong>Editorial Independence:</strong> While affiliate partnerships fund our research desk, commission rates never dictate scores, ranking orders, or clinical cautions.
              </li>
            </ul>
          </div>
        )}

        {activeSlug === 'editorial-policy' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              Editorial Policy &amp; Quality Governance
            </h2>
            <p className="max-w-[68ch]">
              Health information requires rigorous scrutiny. 77 Reviews enforces a 7-step publishing workflow across every review and guide:
            </p>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm font-medium text-[#0F172A]">
              Topic Selection → Clinical Research → Editorial Draft → Source Verification → Safety &amp; Risk Review → Specialist Sign-Off → Published
            </div>
            <h3 className="text-base font-bold text-[#0F172A] pt-2">Non-Negotiable Editorial Standards</h3>
            <ol className="list-decimal pl-5 space-y-2 text-[#475569]">
              <li>
                <strong>Human Specialist Review:</strong> Every health article and supplement scorecard is authored and audited by qualified human editors and medical reviewers.
              </li>
              <li>
                <strong>Mandatory Citation Trails:</strong> Material health claims cite primary source URLs, journals, publication years, and PubMed PMIDs.
              </li>
              <li>
                <strong>Animal vs. Human Evidence Separation:</strong> Rodent and cell studies are never presented as proven human clinical outcomes.
              </li>
              <li>
                <strong>Dosage Transparency Audits:</strong> We verify whether active compounds meet clinically studied human thresholds or hide behind under-dosed proprietary blends.
              </li>
            </ol>
          </div>
        )}

        {activeSlug === 'methodology' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              Research &amp; Review Methodology
            </h2>
            <p>We prioritize scientific evidence according to the established clinical hierarchy:</p>
            <div className="space-y-3">
              {SITE_CONFIG.evidenceHierarchy.map((tier) => (
                <div
                  key={tier.grade}
                  className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] flex items-start gap-3"
                >
                  <span className="font-bold text-[#0F6E4A] text-sm shrink-0">
                    Grade {tier.grade}
                  </span>
                  <div>
                    <strong className="text-[#0F172A] block">{tier.title}</strong>
                    <p className="text-xs sm:text-sm text-[#475569] mt-1">{tier.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <h3 className="text-base font-bold text-[#0F172A] pt-2">
              Clinical Desk Audit vs. Hands-On Testing
            </h3>
            <p className="max-w-[68ch] text-[#475569]">
              77 Reviews explicitly distinguishes between <em>physical laboratory bench testing</em> and <em>clinical desk research synthesis</em> (evaluating published human trials, ingredient standardization, and manufacturing documentation).
            </p>
          </div>
        )}

        {activeSlug === 'medical-review' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              Medical &amp; Scientific Review Board
            </h2>
            <p className="max-w-[68ch]">
              Health-sensitive content on 77 Reviews is audited by board-certified physicians, exercise physiologists, and registered dietitians for clinical plausibility, contraindication disclosures, and FDA/FTC regulatory compliance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {REVIEWERS.map((reviewer) => (
                <div
                  key={reviewer.id}
                  className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={reviewer.avatarUrl}
                      alt={reviewer.name}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-full object-cover border border-[#E2E8F0] shrink-0"
                    />
                    <div>
                      <h3 className="font-semibold text-[#0F172A] text-sm">{reviewer.name}</h3>
                      <span className="text-xs text-[#0F6E4A] font-medium block">
                        {reviewer.role}
                      </span>
                      <span className="text-xs text-[#64748B]">{reviewer.institution}</span>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{reviewer.bio}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSlug === 'affiliate-disclosure' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              FTC Affiliate Disclosure &amp; Commercial Transparency
            </h2>
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A] font-medium">
              Disclosure: 77 Reviews may earn a referral commission when you purchase through outbound links on this site, at no additional cost to you.
            </div>
            <p>
              In full compliance with Federal Trade Commission (FTC) endorsement guides, we maintain transparent reader disclosures:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-[#475569]">
              <li>
                We partner with vetted affiliate networks (including ClickBank, ShareASale, and BuyGoods) and direct US supplement manufacturers.
              </li>
              <li>
                Purchasing through our partner links never increases your price and often unlocks official bundle discounts.
              </li>
              <li>
                <strong>Zero Editorial Bias:</strong> Higher commission offers never alter product ratings, pros/cons, or safety cautions.
              </li>
              <li>
                All checkout transactions and money-back guarantees are handled directly by the official merchant platform.
              </li>
            </ul>
          </div>
        )}

        {activeSlug === 'corrections' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              Corrections &amp; Revisions Policy
            </h2>
            <p>
              Scientific consensus evolves and supplement labels change. 77 Reviews is committed to prompt, transparent factual updates:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-[#475569]">
              <li>
                Whenever a factual error or outdated citation is identified, our editorial desk updates the record with a dated revision note.
              </li>
              <li>
                We conduct quarterly audits of supplement ingredient panels and official refund guarantees.
              </li>
              <li>
                Readers can submit corrections or study references directly to{' '}
                <a
                  href="mailto:editorial@77reviews.com"
                  className="text-[#0F6E4A] font-semibold hover:underline"
                >
                  editorial@77reviews.com
                </a>
                .
              </li>
            </ul>
          </div>
        )}

        {activeSlug === 'contact' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              Contact 77 Reviews
            </h2>
            <p>
              We welcome peer-reviewed study submissions, reader feedback, and regulatory inquiries.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2.5">
                <div className="flex items-center gap-2 text-[#0F6E4A] font-semibold text-xs uppercase tracking-wider">
                  <Mail className="w-4 h-4" />
                  <span>Editorial Desk</span>
                </div>
                <p className="text-xs sm:text-sm text-[#475569]">
                  For study review requests, factual corrections, and reader questions:
                </p>
                <a
                  href="mailto:editorial@77reviews.com"
                  className="text-sm font-semibold text-[#0F172A] hover:text-[#0F6E4A] hover:underline block"
                >
                  editorial@77reviews.com
                </a>
              </div>

              <div className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2.5">
                <div className="flex items-center gap-2 text-[#0F6E4A] font-semibold text-xs uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Compliance &amp; Legal</span>
                </div>
                <p className="text-xs sm:text-sm text-[#475569]">
                  For FTC disclosure inquiries, advertising compliance, and legal notices:
                </p>
                <a
                  href="mailto:compliance@77reviews.com"
                  className="text-sm font-semibold text-[#0F172A] hover:text-[#0F6E4A] hover:underline block"
                >
                  compliance@77reviews.com
                </a>
              </div>
            </div>
          </div>
        )}

        {activeSlug === 'privacy' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              Privacy Policy
            </h2>
            <p>
              77 Reviews respects reader privacy in compliance with US state privacy frameworks (CCPA/CPRA):
            </p>
            <ul className="list-disc pl-5 space-y-2 text-[#475569]">
              <li>
                <strong>Zero Health Data Collection:</strong> We do not collect or store personal medical diagnoses, prescriptions, or biometric records.
              </li>
              <li>
                <strong>No Sensitive Data Sharing:</strong> We never sell or transmit personal health queries to third-party data brokers.
              </li>
              <li>
                <strong>Minimal Performance Analytics:</strong> We track only aggregated page load metrics and outbound link health.
              </li>
            </ul>
          </div>
        )}

        {activeSlug === 'terms' && (
          <div className="space-y-6 text-[#334155] text-sm sm:text-base leading-relaxed">
            <h2 className="text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-3">
              Terms of Use &amp; Medical Disclaimer
            </h2>
            <p>By using 77 Reviews, you acknowledge and agree to the following terms:</p>
            <ul className="list-disc pl-5 space-y-2 text-[#475569]">
              <li>
                All content is published strictly for educational and informational purposes and does not constitute medical advice.
              </li>
              <li>
                Consult a licensed physician before starting any dietary supplement, especially if you take prescription medications or have a pre-existing condition.
              </li>
              <li>
                Statements regarding dietary supplements have not been evaluated by the US Food and Drug Administration (FDA).
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};
