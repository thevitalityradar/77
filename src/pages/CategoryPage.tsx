import React, { useState } from 'react';
import { getCategoryById, CATEGORIES } from '../data/categories';
import { ARTICLES } from '../data/articles';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { EvidenceBadge } from '../components/EvidenceBadge';
import { getAuthorById } from '../data/authors';
import { ProductCategory, ProductRecord } from '../types';
import { BookOpen, Layers, ChevronRight } from 'lucide-react';
import { AffiliateDisclosureBanner } from '../components/AffiliateDisclosureBanner';
import { formatCountLabel } from '../utils/format';

interface CategoryPageProps {
  categoryId: ProductCategory;
  onNavigate: (path: string) => void;
  onOpenComplianceAudit: (product: ProductRecord) => void;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({
  categoryId,
  onNavigate,
  onOpenComplianceAudit
}) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const category = getCategoryById(categoryId) || CATEGORIES[0];

  const categoryArticles = ARTICLES.filter((a) => a.category === categoryId);
  const categoryProducts = PRODUCTS.filter((p) => p.category === categoryId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Breadcrumb Navigation & Category Cross-Links */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs border-b border-[#E2E8F0] pb-4">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[#64748B]">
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
          <span className="text-[#0F172A] font-medium">{category.title}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#64748B]">
          <span className="font-semibold text-[#0F172A]">Departments:</span>
          {CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`/category/${cat.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/category/${cat.id}`);
              }}
              className={`hover:text-[#0F172A] transition-colors ${
                cat.id === categoryId ? 'text-[#0F6E4A] font-semibold underline underline-offset-4' : ''
              }`}
            >
              {cat.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Category Header Hero */}
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 sm:p-10 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#0F6E4A] font-semibold uppercase tracking-wider">
          <span>Editorial Department</span>
          <span aria-hidden="true">·</span>
          <span>Verified Clinical Taxonomy</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#0F172A] tracking-[-0.02em]">
          {category.title}
        </h1>

        <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-[68ch]">
          {category.description}
        </p>

        <div className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-4 text-xs sm:text-sm text-[#334155] max-w-3xl">
          <strong className="text-[#0F172A] block font-semibold mb-1">
            Department Scope &amp; Medical Boundary
          </strong>
          <p className="leading-relaxed">{category.editorialScope}</p>
        </div>

        <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[#64748B] font-medium mr-1">Filter by Focus:</span>
          <button
            type="button"
            onClick={() => setSelectedTopic('all')}
            className={`px-3 py-1.5 font-semibold rounded-lg border transition-[transform,background-color,color,border-color] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
              selectedTopic === 'all'
                ? 'bg-[#0F172A] text-white border-[#0F172A]'
                : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F8FAFC]'
            }`}
          >
            All Subjects
          </button>
          {category.topics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setSelectedTopic(topic)}
              className={`px-3 py-1.5 font-semibold rounded-lg border transition-[transform,background-color,color,border-color] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                selectedTopic === topic
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-[#F8FAFC]'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      {/* Articles in Category */}
      <section className="space-y-6">
        <div className="border-b border-[#E2E8F0] pb-3 flex items-center justify-between">
          <h2 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#0F6E4A]" />
            <span>Research Guides &amp; Investigations</span>
          </h2>
          <span className="text-xs text-[#64748B] tabular-nums">
            {formatCountLabel(categoryArticles.length, 'Published Guide', 'Published Guides')}
          </span>
        </div>

        {categoryArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categoryArticles.map((article) => {
              const author = getAuthorById(article.authorId);
              return (
                <article
                  key={article.id}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-6 flex flex-col justify-between hover:border-slate-300 hover:shadow-xs transition-[border-color,box-shadow] duration-200"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-[#64748B] tabular-nums">
                        <span>{article.readingTimeMinutes} min read</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{article.publishDate}</span>
                      </div>
                      <EvidenceBadge grade={article.evidenceGrade} size="sm" />
                    </div>

                    <h3 className="text-lg font-serif font-bold text-[#0F172A] leading-snug">
                      <a
                        href={`/article/${article.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/article/${article.slug}`);
                        }}
                        className="text-left hover:text-[#0F6E4A] transition-colors block"
                      >
                        {article.title}
                      </a>
                    </h3>

                    <p className="text-xs sm:text-sm text-[#475569] line-clamp-2 leading-relaxed">
                      {article.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] mt-4 flex items-center justify-between text-xs">
                    <span className="text-[#64748B]">
                      By <strong className="text-[#0F172A]">{author.name}</strong>
                    </span>
                    <a
                      href={`/article/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/article/${article.slug}`);
                      }}
                      className="text-[#0F6E4A] font-semibold hover:underline inline-flex items-center gap-1"
                    >
                      <span>Read Full Guide</span>
                      <span>→</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="p-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-center text-xs text-[#64748B] space-y-1.5">
            <p>Additional clinical investigations in this department are currently undergoing peer source verification.</p>
            <p>Strict zero-thin-content publishing standards enforced.</p>
          </div>
        )}
      </section>

      {/* Verified Products in Category */}
      <section className="space-y-6">
        <div className="border-b border-[#E2E8F0] pb-3 flex items-center justify-between">
          <h2 className="text-xl font-serif font-bold text-[#0F172A] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#0F6E4A]" />
            <span>Evaluated Products in {category.shortTitle}</span>
          </h2>
          <span className="text-xs text-[#64748B] tabular-nums">
            {formatCountLabel(categoryProducts.length, 'Verified Product', 'Verified Products')}
          </span>
        </div>

        {categoryProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigateToReview={(slug) => onNavigate(`/review/${slug}`)}
                onOpenComplianceAudit={onOpenComplianceAudit}
              />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-center text-xs text-[#64748B] space-y-1.5">
            <p>Product evaluations for this category are currently undergoing laboratory documentation audit.</p>
            <p>Only third-party screened items are published.</p>
          </div>
        )}
      </section>

      <AffiliateDisclosureBanner className="mt-4" />
    </div>
  );
};
