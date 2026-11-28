import React from 'react';
import { Clock, Calendar, ShieldCheck, UserCheck } from 'lucide-react';
import { ArticleRecord, ProductRecord } from '../types';
import { getAuthorById, getReviewerById } from '../data/authors';
import { getProductById } from '../data/products';
import { ARTICLES } from '../data/articles';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { AffiliateDisclosureBanner } from '../components/AffiliateDisclosureBanner';
import { MedicalDisclaimerBox } from '../components/MedicalDisclaimerBox';
import { ResearchTrailTable } from '../components/ResearchTrailTable';
import { ProductCard } from '../components/ProductCard';
import { formatCountLabel } from '../utils/format';
import clinicalEditorialStudioImg from '../assets/images/clinical_editorial_studio_1795876669330.jpg';

interface ArticleDetailPageProps {
  article: ArticleRecord;
  onNavigate: (path: string) => void;
  onOpenComplianceAudit: (product: ProductRecord) => void;
  onOpenGovernance?: () => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  onNavigate,
  onOpenComplianceAudit,
  onOpenGovernance
}) => {
  const author = getAuthorById(article.authorId);
  const reviewer = getReviewerById(article.reviewerId);
  const relatedProducts = article.relatedProductIds
    .map((id) => getProductById(id))
    .filter(Boolean) as ProductRecord[];
  const relatedArticles = article.relatedArticleIds
    .map((id) => ARTICLES.find((a) => a.id === id))
    .filter(Boolean) as ArticleRecord[];

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumb Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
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
          <span aria-hidden="true" className="text-slate-300">/</span>
          <a
            href={`/category/${article.category}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(`/category/${article.category}`);
            }}
            className="hover:text-[#0F172A] transition-colors capitalize"
          >
            {article.category.replace('-', ' ')}
          </a>
          <span aria-hidden="true" className="text-slate-300">/</span>
          <span className="text-[#0F172A] font-medium truncate max-w-xs sm:max-w-md">
            {article.title}
          </span>
        </nav>

        <div className="flex items-center gap-2">
          {onOpenGovernance && (
            <button
              type="button"
              onClick={onOpenGovernance}
              className="text-xs text-[#475569] hover:text-[#0F6E4A] underline underline-offset-2 inline-flex items-center gap-1 transition-[transform,color] duration-150 ease-out active:scale-[0.97] cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F6E4A]" />
              <span>Audit Review Status</span>
            </button>
          )}
        </div>
      </div>

      {/* Article Header */}
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="uppercase tracking-wider text-[#0F6E4A] font-semibold">
            {article.category.replace('-', ' ')}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="uppercase tracking-wider text-[#64748B] capitalize">
            {article.articleType.replace('_', ' ')}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <EvidenceBadge grade={article.evidenceGrade} />
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0F172A] leading-tight tracking-[-0.02em]">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-[68ch]">
          {article.subtitle}
        </p>

        {/* Author & Medical Reviewer Credential Lockup */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 shrink-0 border border-[#E2E8F0]">
              <img
                src={author.avatarUrl}
                alt={author.name}
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#64748B] block">
                Written By
              </span>
              <strong className="text-[#0F172A] text-sm block font-semibold">
                {author.name}
              </strong>
              <p className="text-[#475569] leading-tight mt-0.5">{author.credentials}</p>
            </div>
          </div>

          {reviewer ? (
            <div className="flex items-start gap-3 border-t md:border-t-0 md:border-l border-[#E2E8F0] pt-3 md:pt-0 md:pl-4">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 shrink-0 border border-[#E2E8F0]">
                <img
                  src={reviewer.avatarUrl}
                  alt={reviewer.name}
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider text-[#0F6E4A] font-semibold flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Clinical Medical Review</span>
                </span>
                <strong className="text-[#0F172A] text-sm block font-semibold">
                  {reviewer.name}
                </strong>
                <p className="text-[#475569] leading-tight mt-0.5">
                  {reviewer.specialty} · {reviewer.institution}
                </p>
              </div>
            </div>
          ) : (
            <div className="text-xs text-[#64748B] self-center">
              Editorial review conducted under 77 Reviews clinical evidence standards.
            </div>
          )}
        </div>

        {/* Date and Reading Metadata */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#64748B] border-y border-[#E2E8F0] py-3 tabular-nums">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#64748B]" />
            <span>Published: {article.publishDate}</span>
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#0F172A] font-medium">
            Last Verified: {article.lastUpdatedDate}
          </span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#64748B]" />
            <span>{article.readingTimeMinutes} min read</span>
          </span>
        </div>
      </header>

      {/* Featured Visual */}
      <div className="relative aspect-[16/9] rounded-xl bg-[#F3F5F4] overflow-hidden border border-[#E2E8F0]">
        <img
          src={article.heroImageUrl || clinicalEditorialStudioImg}
          alt={article.title}
          width={960}
          height={540}
          fetchPriority="high"
          loading="eager"
          decoding="async"
          onError={(e) => {
            e.currentTarget.src = clinicalEditorialStudioImg;
          }}
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-3 right-3 text-[11px] text-white/95 bg-[#0F172A]/75 px-2.5 py-1 rounded-md backdrop-blur-xs">
          Fig. 1 — Clinical formulation &amp; laboratory analytical setting
        </div>
      </div>

      {/* Executive Clinical Summary */}
      <div className="rounded-xl bg-[#F0FDF4]/60 border border-emerald-200 p-6 space-y-2">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F6E4A]">
          <ShieldCheck className="w-4 h-4" />
          <span>Executive Clinical Answer</span>
        </div>
        <p className="text-sm sm:text-base font-serif text-[#0F172A] leading-relaxed max-w-[68ch]">
          {article.conciseSummaryAnswer}
        </p>
      </div>

      {/* Table of Contents */}
      <nav
        className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2.5 text-xs"
        aria-label="Table of Contents"
      >
        <span className="font-semibold uppercase tracking-wider text-[#475569] block">
          In This Guide
        </span>
        <ol className="space-y-1.5 pl-4 list-decimal text-[#334155] font-medium">
          {article.sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="hover:text-[#0F6E4A] hover:underline transition-colors"
              >
                {section.heading}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#documented-research-trail"
              className="hover:text-[#0F6E4A] hover:underline tabular-nums"
            >
              Documented Research Trail ({formatCountLabel(article.citations.length, 'Study', 'Studies')})
            </a>
          </li>
        </ol>
      </nav>

      {/* Editorial Body */}
      <div className="space-y-12">
        {article.sections.map((section, idx) => (
          <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-2.5">
              {section.heading}
            </h2>

            <div
              className={`editorial-prose text-[#334155] leading-loose ${
                idx === 0
                  ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#0F172A]'
                  : ''
              }`}
            >
              {section.content.split('\n\n').map((para, pIdx) => (
                <p key={pIdx} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>

            {section.keyTakeaways && (
              <div className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs sm:text-sm space-y-2 text-[#334155]">
                <span className="font-semibold text-[#0F6E4A] uppercase tracking-wider block text-xs">
                  Clinical Key Takeaways
                </span>
                <ul className="list-disc pl-5 space-y-1.5">
                  {section.keyTakeaways.map((point, kIdx) => (
                    <li key={kIdx}>{point}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Research Trail Table */}
      <div id="documented-research-trail" className="scroll-mt-24">
        <ResearchTrailTable
          citations={article.citations}
          title={`Documented Research Trail for "${article.title}"`}
        />
      </div>

      <MedicalDisclaimerBox />

      {article.hasAffiliateLinks && <AffiliateDisclosureBanner className="mt-2" />}

      {/* Related Commercial Product Reviews */}
      {relatedProducts.length > 0 && (
        <section className="pt-10 border-t border-[#E2E8F0] space-y-6">
          <div className="border-b border-[#E2E8F0] pb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h3 className="text-xl font-serif font-bold text-[#0F172A]">
              Evaluated Supplements Mentioned in This Guide
            </h3>
            <span className="text-xs text-[#64748B]">Independent Editorial Scorecards</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigateToReview={(slug) => onNavigate(`/review/${slug}`)}
                onOpenComplianceAudit={onOpenComplianceAudit}
              />
            ))}
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="pt-10 border-t border-[#E2E8F0] space-y-5">
          <h3 className="text-lg font-serif font-bold text-[#0F172A]">
            Further Clinical Investigations
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedArticles.map((rel) => (
              <div
                key={rel.id}
                className="p-5 rounded-xl border border-[#E2E8F0] bg-white hover:border-slate-300 hover:shadow-xs transition-[border-color,box-shadow] duration-200"
              >
                <div className="flex items-center justify-between text-xs text-[#64748B] mb-2 tabular-nums">
                  <span>{rel.readingTimeMinutes} min read</span>
                  <EvidenceBadge grade={rel.evidenceGrade} size="sm" />
                </div>
                <h4 className="text-sm font-serif font-bold text-[#0F172A]">
                  <a
                    href={`/article/${rel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/article/${rel.slug}`);
                    }}
                    className="text-left hover:text-[#0F6E4A] transition-colors block"
                  >
                    {rel.title}
                  </a>
                </h4>
              </div>
            ))}
          </div>

          <div className="pt-6 mt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4 text-xs">
            <a
              href="/ingredients"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/ingredients');
              }}
              className="text-[#0F6E4A] hover:underline font-semibold"
            >
              → Browse Clinical Dosages in Ingredients Directory
            </a>
            <a
              href="/comparisons"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/comparisons');
              }}
              className="text-[#0F6E4A] hover:underline font-semibold"
            >
              → Compare Formulas in Head-to-Head Matrix
            </a>
          </div>
        </section>
      )}
    </article>
  );
};
