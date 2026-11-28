import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ShieldCheck,
  Microscope,
  Award,
  ChevronRight,
  FileText,
  ExternalLink,
  Star,
  Search,
  FlaskConical,
  Scale,
  X
} from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { INGREDIENTS_DATABASE } from '../data/ingredients';
import { ProductCard } from '../components/ProductCard';
import { AffiliateDisclosureBanner } from '../components/AffiliateDisclosureBanner';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { getAuthorById, getReviewerById } from '../data/authors';
import { ProductRecord } from '../types';
import { formatCountLabel } from '../utils/format';
import clinicalEditorialStudioImg from '../assets/images/clinical_editorial_studio_1795876669330.jpg';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenComplianceAudit: (product: ProductRecord) => void;
}

const FLAGSHIP_PRODUCTS_META: Array<{
  id: string;
  tabLabel: string;
  categoryLabel: string;
  formLabel: string;
}> = [
  {
    id: 'prod-phytomem-one-memory',
    tabLabel: '1. PhytoMemone',
    categoryLabel: 'Brain & Glucose Metabolism',
    formLabel: 'Oral Tablets'
  },
  {
    id: 'prod-prodentim-oral-health',
    tabLabel: '2. ProDentim',
    categoryLabel: 'Oral Microbiome',
    formLabel: 'Chewable Probiotic'
  },
  {
    id: 'prod-audisoothe-ear-support',
    tabLabel: '3. AudiSoothe',
    categoryLabel: 'Auditory & Microvascular',
    formLabel: 'Sublingual Drops'
  },
  {
    id: 'prod-prostavive-prostate-vitality',
    tabLabel: '4. ProstaVive',
    categoryLabel: "Men's Prostate Health",
    formLabel: 'Soluble Powder'
  },
  {
    id: 'prod-neuroserge-memory-complex',
    tabLabel: '5. Neuro Serge',
    categoryLabel: 'Synaptic & Memory Support',
    formLabel: 'Sublingual Drops'
  }
];

type CatalogFilter = 'all' | 'cognitive' | 'sensory' | 'metabolic' | 'vitality';

const CATALOG_GROUPS: Record<Exclude<CatalogFilter, 'all'>, string[]> = {
  cognitive: [
    'prod-phytomem-one-memory',
    'prod-neuroserge-memory-complex',
    'prod-the-pineal-guardian-brain-drops',
    'prod-genius-song-audio'
  ],
  sensory: [
    'prod-prodentim-oral-health',
    'prod-audisoothe-ear-support',
    'prod-igenics-vision-support',
    'prod-visiflora-vision-formula'
  ],
  metabolic: [
    'prod-gluco6-glucose-metabolism',
    'prod-finessa-gut-liver-digestion',
    'prod-java-burn-coffee-metabolism'
  ],
  vitality: [
    'prod-prostavive-prostate-vitality',
    'prod-nitric-boost-ultra',
    'prod-spartamax-male-enhancement-gummies'
  ]
};

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenComplianceAudit
}) => {
  const [selectedFlagshipIndex, setSelectedFlagshipIndex] = useState(0);
  const [heroQuery, setHeroQuery] = useState('');
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');

  const flagshipEntries = useMemo(
    () =>
      FLAGSHIP_PRODUCTS_META.map((meta) => {
        const product = PRODUCTS.find((p) => p.id === meta.id);
        return product ? { ...meta, product } : null;
      }).filter((entry): entry is NonNullable<typeof entry> => Boolean(entry)),
    []
  );

  const activeFlagship = flagshipEntries[selectedFlagshipIndex] || flagshipEntries[0];
  const featuredProduct = activeFlagship?.product || PRODUCTS[0];

  const leadArticle = ARTICLES[0];
  const leadAuthor = getAuthorById(leadArticle.authorId);
  const leadReviewer = getReviewerById(leadArticle.reviewerId);

  const searchResults = useMemo(() => {
    const trimmed = heroQuery.trim().toLowerCase();
    if (!trimmed) return null;

    const matchedProducts = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed)
    ).slice(0, 4);

    const matchedArticles = ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(trimmed) ||
        a.subtitle.toLowerCase().includes(trimmed)
    ).slice(0, 3);

    const matchedIngredients = INGREDIENTS_DATABASE.filter(
      (i) =>
        i.name.toLowerCase().includes(trimmed) ||
        i.primaryCategory.toLowerCase().includes(trimmed) ||
        i.aliases.some((alias) => alias.toLowerCase().includes(trimmed))
    ).slice(0, 3);

    return {
      products: matchedProducts,
      articles: matchedArticles,
      ingredients: matchedIngredients
    };
  }, [heroQuery]);

  const filteredCatalogProducts = useMemo(() => {
    if (catalogFilter === 'all') return PRODUCTS;
    const ids = CATALOG_GROUPS[catalogFilter];
    return PRODUCTS.filter((p) => ids.includes(p.id));
  }, [catalogFilter]);

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchResults) return;
    if (searchResults.products.length > 0) {
      onNavigate(`/review/${searchResults.products[0].slug}`);
    } else if (searchResults.articles.length > 0) {
      onNavigate(`/article/${searchResults.articles[0].slug}`);
    } else if (searchResults.ingredients.length > 0) {
      onNavigate(`/ingredients#${searchResults.ingredients[0].id}`);
    }
  };

  return (
    <div className="bg-white">
      {/* ========================================================= */}
      {/* 1. CLEAN EDITORIAL HERO WITH INTEGRATED SEARCH            */}
      {/* ========================================================= */}
      <section className="border-b border-[#E2E8F0] bg-[#F8FAFC] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Value Proposition + Search Bar */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-wider text-[#0F6E4A]">
                  <span>Independent US Health Publication</span>
                  <span aria-hidden="true" className="text-slate-300">·</span>
                  <span className="text-[#475569]">Clinical Verification Desk</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-serif font-bold text-[#0F172A] tracking-[-0.02em] leading-[1.15]">
                  77 Reviews — Independent Health &amp; Supplement Audits
                </h1>

                <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-[62ch]">
                  We evaluate dietary supplements and wellness formulas against peer-reviewed human clinical trials, active dosage thresholds, label transparency, and real-world consumer cost—never marketing claims.
                </p>
              </div>

              {/* Integrated Functional Search Bar */}
              <div className="relative max-w-2xl">
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="flex items-center bg-white border border-[#E2E8F0] rounded-xl p-1.5 shadow-xs focus-within:border-[#0F6E4A] focus-within:ring-2 focus-within:ring-[#0F6E4A]/15 transition-all"
                >
                  <Search className="w-5 h-5 text-[#64748B] ml-3 mr-2.5 shrink-0" />
                  <input
                    type="text"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search supplements, active ingredients, or clinical guides (e.g., ProDentim, Saffron, ProstaVive)..."
                    aria-label="Search supplement reviews and clinical ingredients"
                    className="w-full py-2.5 text-sm text-[#0F172A] placeholder:text-[#64748B] bg-transparent focus:outline-none"
                  />
                  {heroQuery && (
                    <button
                      type="button"
                      onClick={() => setHeroQuery('')}
                      className="p-2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                      aria-label="Clear search query"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="py-2.5 px-5 bg-[#0F6E4A] hover:bg-[#0B563A] text-white text-xs sm:text-sm font-semibold rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] shrink-0 cursor-pointer"
                  >
                    Search
                  </button>
                </form>

                {/* Live Search Dropdown */}
                {searchResults && (
                  <div className="absolute z-30 left-0 right-0 mt-2 bg-white border border-[#E2E8F0] rounded-xl shadow-xl p-4 space-y-4 max-h-96 overflow-y-auto">
                    {searchResults.products.length > 0 && (
                      <div className="space-y-1.5">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] block px-2">
                          Supplement Reviews
                        </span>
                        {searchResults.products.map((prod) => (
                          <button
                            key={prod.id}
                            type="button"
                            onClick={() => {
                              setHeroQuery('');
                              onNavigate(`/review/${prod.slug}`);
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <div className="min-w-0">
                              <span className="text-sm font-semibold text-[#0F172A] block truncate">
                                {prod.name}
                              </span>
                              <span className="text-xs text-[#64748B] block truncate">
                                {prod.brand} · ${prod.price.toFixed(2)}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] tabular-nums shrink-0">
                              <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                              {prod.rating.overall.toFixed(1)}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {searchResults.ingredients.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] block px-2">
                          Active Ingredients
                        </span>
                        {searchResults.ingredients.map((ing) => (
                          <button
                            key={ing.id}
                            type="button"
                            onClick={() => {
                              setHeroQuery('');
                              onNavigate(`/ingredients#${ing.id}`);
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span className="text-sm font-medium text-[#0F172A] truncate">
                              {ing.name}
                            </span>
                            <span className="text-xs font-semibold text-[#0F6E4A] shrink-0">
                              Grade {ing.evidenceGrade}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {searchResults.articles.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B] block px-2">
                          Clinical Research Guides
                        </span>
                        {searchResults.articles.map((art) => (
                          <button
                            key={art.id}
                            type="button"
                            onClick={() => {
                              setHeroQuery('');
                              onNavigate(`/article/${art.slug}`);
                            }}
                            className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#F8FAFC] flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <span className="text-sm font-medium text-[#0F172A] truncate">
                              {art.title}
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#0F6E4A] shrink-0" />
                          </button>
                        ))}
                      </div>
                    )}

                    {searchResults.products.length === 0 &&
                      searchResults.ingredients.length === 0 &&
                      searchResults.articles.length === 0 && (
                        <p className="text-sm text-[#64748B] text-center py-4">
                          No matching supplements, ingredients, or guides found for &ldquo;{heroQuery}&rdquo;.
                        </p>
                      )}
                  </div>
                )}
              </div>

              {/* Editorial Trust Strip */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#475569] pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0F6E4A]" />
                  <span>Zero Sponsored Rankings</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Microscope className="w-4 h-4 text-[#0F6E4A]" />
                  <span>PubMed &amp; NIH Fact-Checked</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#0F6E4A]" />
                  <span className="tabular-nums">{PRODUCTS.length} Independently Audited Formulas</span>
                </span>
              </div>
            </div>

            {/* Right Column: Lead Clinical Investigation Card */}
            <article className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden shadow-xs flex flex-col justify-between">
              <div className="relative aspect-[16/9] bg-[#F3F5F4] overflow-hidden border-b border-[#E2E8F0]">
                <img
                  src={clinicalEditorialStudioImg}
                  alt={leadArticle.title}
                  width={960}
                  height={540}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs border border-[#E2E8F0] rounded-lg px-2.5 py-1">
                  <EvidenceBadge grade={leadArticle.evidenceGrade} size="sm" />
                </div>
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0F6E4A]">Lead Clinical Investigation</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{leadArticle.readingTimeMinutes} min read</span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-serif font-bold text-[#0F172A] leading-snug">
                    <a
                      href={`/article/${leadArticle.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/article/${leadArticle.slug}`);
                      }}
                      className="hover:text-[#0F6E4A] transition-colors block"
                    >
                      {leadArticle.title}
                    </a>
                  </h2>

                  <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed">
                    {leadArticle.conciseSummaryAnswer}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                  <span className="text-[#64748B]">
                    By {leadAuthor.name}{leadReviewer ? ` · Medically reviewed by ${leadReviewer.name}` : ''}
                  </span>
                  <a
                    href={`/article/${leadArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/article/${leadArticle.slug}`);
                    }}
                    className="inline-flex items-center gap-1 font-semibold text-[#0F6E4A] hover:underline shrink-0 ml-2"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. FEATURED SUPPLEMENT REVIEWS (5 UNIQUE FLAGSHIP PICKS)  */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F6E4A] block mb-1">
                Flagship Evaluations
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
                Featured Supplement Reviews
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              In-depth formulation breakdowns covering our five most-requested consumer supplement reviews.
            </p>
          </div>

          {/* Interactive Flagship Spotlight (Unique Products Only) */}
          <div className="border border-[#E2E8F0] rounded-xl bg-white shadow-xs overflow-hidden">
            {/* Switcher Bar */}
            <div className="bg-[#F8FAFC] border-b border-[#E2E8F0] px-4 py-3 flex flex-wrap items-center gap-2">
              {flagshipEntries.map((entry, idx) => {
                const isActive = selectedFlagshipIndex === idx;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedFlagshipIndex(idx)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-[transform,background-color,color,border-color] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                      isActive
                        ? 'bg-[#0F6E4A] text-white shadow-xs'
                        : 'bg-white text-[#334155] border border-[#E2E8F0] hover:border-slate-300 hover:bg-[#F3F5F4]'
                    }`}
                  >
                    {entry.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Active Flagship Content */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-6 aspect-[4/3] flex items-center justify-center">
                <img
                  src={featuredProduct.imageUrl}
                  alt={featuredProduct.name}
                  width={360}
                  height={270}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="max-h-56 w-auto object-contain"
                />
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#64748B]">
                    <span className="font-semibold text-[#0F6E4A]">{activeFlagship?.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredProduct.brand}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeFlagship?.formLabel}</span>
                  </div>

                  <div className="inline-flex items-center gap-1.5 bg-[#FFFBEB] border border-amber-200 rounded-lg px-3 py-1">
                    <Star className="w-4 h-4 fill-[#D97706] text-[#D97706]" />
                    <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                      {featuredProduct.rating.overall.toFixed(1)}
                      <span className="text-xs text-[#64748B] font-medium"> / 10</span>
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold text-[#0F172A]">
                    <a
                      href={`/review/${featuredProduct.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/review/${featuredProduct.slug}`);
                      }}
                      className="hover:text-[#0F6E4A] transition-colors"
                    >
                      {featuredProduct.name}
                    </a>
                  </h3>

                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    <strong className="text-[#0F172A] font-semibold">Best for: </strong>
                    {featuredProduct.intendedAudience[0]}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 text-xs">
                  <div>
                    <span className="text-[#64748B] block">Starting Price</span>
                    <strong className="text-[#0F172A] text-sm font-bold tabular-nums">
                      ${featuredProduct.price.toFixed(2)}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#64748B] block">Ingredient Quality</span>
                    <strong className="text-[#0F172A] text-sm font-bold tabular-nums">
                      {featuredProduct.rating.ingredientQuality.toFixed(1)} / 10
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#64748B] block">Safety Profile</span>
                    <strong className="text-[#0F172A] text-sm font-bold tabular-nums">
                      {featuredProduct.rating.safetyProfile.toFixed(1)} / 10
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#64748B] block">Guarantee</span>
                    <strong className="text-[#0F6E4A] text-sm font-bold tabular-nums">
                      {featuredProduct.guaranteeDays} Days
                    </strong>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href={`/review/${featuredProduct.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/review/${featuredProduct.slug}`);
                    }}
                    className="py-3 px-6 text-xs sm:text-sm font-semibold text-white bg-[#0F6E4A] hover:bg-[#0B563A] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] inline-flex items-center justify-center gap-2"
                  >
                    <span>Read Full Review</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={featuredProduct.affiliateUrl}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className="py-3 px-5 text-xs sm:text-sm font-semibold text-[#0F172A] bg-[#F8FAFC] hover:bg-[#F3F5F4] border border-[#E2E8F0] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Check Official Site</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#475569]" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 5 Flagship Cards Overview Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {flagshipEntries.map((entry) => (
              <article
                key={entry.id}
                className="border border-[#E2E8F0] rounded-xl bg-white p-5 flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-[box-shadow,border-color] duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0F6E4A]">
                      {entry.categoryLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0F172A] tabular-nums shrink-0">
                      <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                      {entry.product.rating.overall.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-[#0F172A] leading-snug">
                    {entry.tabLabel.replace(/^\d+\.\s*/, '')}
                  </h3>

                  <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                    <strong className="text-[#0F172A] font-semibold">Best for: </strong>
                    {entry.product.intendedAudience[0]}
                  </p>
                </div>

                <a
                  href={`/review/${entry.product.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/review/${entry.product.slug}`);
                  }}
                  className="mt-4 pt-3 border-t border-[#E2E8F0] text-xs font-semibold text-[#0F6E4A] hover:underline inline-flex items-center gap-1"
                >
                  <span>Read Full Review</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. HOW WE EVALUATE (4-COLUMN EDITORIAL METHODOLOGY)       */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-16 bg-[#F3F5F4] border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F6E4A] block mb-1">
                Editorial Standards
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
                How We Evaluate Every Supplement
              </h2>
            </div>
            <a
              href="/methodology"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/methodology');
              }}
              className="text-xs sm:text-sm font-semibold text-[#0F6E4A] hover:underline inline-flex items-center gap-1"
            >
              <span>Read Full Methodology</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] text-[#0F6E4A] flex items-center justify-center">
                <FlaskConical className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-[#0F172A]">
                Ingredient Quality
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                We check standardization levels, chelated mineral forms, and patented extracts against peer-reviewed PubMed human trials.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] text-[#0F6E4A] flex items-center justify-center">
                <Microscope className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-[#0F172A]">
                Clinical Dosage
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Label amounts are benchmarked directly against effective daily human study dosages to spot under-dosed blends.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] text-[#0F6E4A] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-[#0F172A]">
                Label Transparency &amp; Safety
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                We audit US cGMP manufacturing claims, stimulant content, drug interaction warnings, and FDA DSHEA compliance.
              </p>
            </div>

            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] text-[#0F6E4A] flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-[#0F172A]">
                Value
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                We calculate exact cost per daily serving, evaluate multi-bottle bundle tiers, and verify unconditional refund policies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. COMPLETE SUPPLEMENT REVIEWS CATALOG                    */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F6E4A] block mb-1">
                Verified Evaluations
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
                All Supplement &amp; Wellness Reviews
              </h2>
            </div>

            {/* Category Filter Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: `All (${PRODUCTS.length})` },
                  { id: 'cognitive', label: 'Brain & Focus' },
                  { id: 'sensory', label: 'Oral, Vision & Hearing' },
                  { id: 'metabolic', label: 'Metabolic & Gut' },
                  { id: 'vitality', label: "Men's Vitality" }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCatalogFilter(tab.id)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-[transform,background-color,color,border-color] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                    catalogFilter === tab.id
                      ? 'bg-[#0F172A] text-white'
                      : 'bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0] hover:bg-[#F3F5F4]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredCatalogProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                featured={true}
                onNavigateToReview={(slug) => onNavigate(`/review/${slug}`)}
                onOpenComplianceAudit={onOpenComplianceAudit}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. CLINICAL RESEARCH GUIDES & DEEP DIVES                  */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-16 bg-[#F8FAFC] border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F6E4A] block mb-1">
                Peer-Reviewed Science
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#0F172A]">
                Published Clinical Investigations &amp; Buying Guides
              </h2>
            </div>
            <span className="text-xs font-medium text-[#64748B] tabular-nums">
              {formatCountLabel(ARTICLES.length, 'Published Guide', 'Published Guides')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ARTICLES.map((art) => {
              const artAuthor = getAuthorById(art.authorId);
              return (
                <article
                  key={art.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between hover:shadow-md hover:border-slate-300 transition-[box-shadow,border-color] duration-200"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-[#0F6E4A]">
                        {art.category.replace('-', ' ')}
                      </span>
                      <EvidenceBadge grade={art.evidenceGrade} size="sm" />
                    </div>

                    <h3 className="text-base sm:text-lg font-serif font-bold text-[#0F172A] leading-snug">
                      <a
                        href={`/article/${art.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/article/${art.slug}`);
                        }}
                        className="hover:text-[#0F6E4A] transition-colors block text-left"
                      >
                        {art.title}
                      </a>
                    </h3>

                    <p className="text-sm text-[#475569] line-clamp-3 leading-relaxed">
                      {art.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 mt-5 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                    <span className="text-[#64748B]">By {artAuthor.name}</span>
                    <a
                      href={`/article/${art.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/article/${art.slug}`);
                      }}
                      className="text-[#0F6E4A] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>Read Guide</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. DEPARTMENTS & ACTIVE INGREDIENTS DIRECTORY             */}
      {/* ========================================================= */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Editorial Departments */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E2E8F0] pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F6E4A] block mb-1">
                  Editorial Taxonomy
                </span>
                <h2 className="text-2xl font-serif font-bold text-[#0F172A]">
                  Browse by Health Category
                </h2>
              </div>
              <span className="text-xs text-[#64748B] tabular-nums">
                {formatCountLabel(CATEGORIES.length, 'Health Department', 'Health Departments')}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CATEGORIES.map((cat) => (
                <a
                  key={cat.id}
                  href={`/category/${cat.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/category/${cat.id}`);
                  }}
                  className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl hover:border-[#0F6E4A] hover:bg-white transition-[border-color,background-color,box-shadow] duration-200 hover:shadow-xs space-y-2.5 block"
                >
                  <div className="flex items-center justify-between gap-2">
                    <strong className="text-base font-serif font-bold text-[#0F172A]">
                      {cat.shortTitle}
                    </strong>
                    <ChevronRight className="w-4 h-4 text-[#0F6E4A] shrink-0" />
                  </div>
                  <p className="text-xs text-[#475569] line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                  <span className="text-xs font-semibold text-[#0F6E4A] block pt-1">
                    Explore Department →
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Active Ingredients Spotlight */}
          <div className="border border-[#E2E8F0] rounded-xl bg-[#F8FAFC] p-6 sm:p-10 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F6E4A] block mb-1">
                  Clinical Compounds Index
                </span>
                <h2 className="text-2xl font-serif font-bold text-[#0F172A]">
                  Verified Active Botanicals &amp; Nutrients
                </h2>
                <p className="text-sm text-[#475569] mt-1 max-w-2xl">
                  Review human trial evidence grades, studied daily dosages, and documented biological mechanisms before buying.
                </p>
              </div>
              <a
                href="/ingredients"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/ingredients');
                }}
                className="py-2.5 px-5 text-xs sm:text-sm font-semibold text-white bg-[#0F6E4A] hover:bg-[#0B563A] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] shrink-0 inline-block text-center"
              >
                Browse Evidence Index
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {INGREDIENTS_DATABASE.slice(0, 3).map((ing) => (
                <div
                  key={ing.id}
                  className="p-5 border border-[#E2E8F0] rounded-xl bg-white space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-sm font-serif font-bold text-[#0F172A]">
                        {ing.name}
                      </strong>
                      <EvidenceBadge grade={ing.evidenceGrade} size="sm" showLabel={false} />
                    </div>
                    <span className="text-xs font-semibold text-[#0F6E4A] block tabular-nums">
                      Studied Dose: {ing.clinicallyStudiedDose}
                    </span>
                    <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                      {ing.provenBenefits[0]}
                    </p>
                  </div>
                  <a
                    href={`/ingredients#${ing.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/ingredients#${ing.id}`);
                    }}
                    className="text-xs text-[#0F6E4A] font-semibold hover:underline inline-flex items-center gap-1 pt-2"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Review Clinical Studies</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <AffiliateDisclosureBanner />
        </div>
      </section>
    </div>
  );
};
