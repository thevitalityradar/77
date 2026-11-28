import React from 'react';
import { ExternalLink, Check, X, ShieldCheck, Star } from 'lucide-react';
import { ProductRecord } from '../types';

interface ProductCardProps {
  product: ProductRecord;
  onNavigateToReview?: (slug: string) => void;
  onOpenComplianceAudit?: (product: ProductRecord) => void;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onNavigateToReview,
  onOpenComplianceAudit,
  featured = false
}) => {
  const bestForVerdict = product.intendedAudience?.[0] || product.shortDescription;

  return (
    <article
      className={`rounded-xl border border-[#E2E8F0] bg-white transition-[box-shadow,border-color] duration-200 hover:shadow-md hover:border-slate-300 flex flex-col overflow-hidden ${
        featured ? 'shadow-xs' : ''
      }`}
    >
      {/* Visual Header / Studio Product Frame */}
      <div className="relative aspect-[4/3] bg-[#F8FAFC] overflow-hidden border-b border-[#E2E8F0] flex items-center justify-center p-5">
        <img
          src={product.imageUrl}
          alt={product.name}
          width={360}
          height={270}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="max-h-full w-auto object-contain transition-transform duration-200 ease-out hover:scale-[1.03]"
          onError={(e) => {
            const target = e.currentTarget;
            target.style.display = 'none';
            if (target.parentElement) {
              target.parentElement.innerHTML = `<div class="text-center px-4"><span class="block text-xs font-semibold text-[#0F6E4A] mb-1">${product.brand}</span><span class="text-sm font-serif font-bold text-[#0F172A]">${product.name}</span></div>`;
            }
          }}
        />

        {/* Editorial Rating Indicator */}
        <div className="absolute top-3 right-3 bg-white border border-[#E2E8F0] rounded-lg px-2.5 py-1 flex items-center gap-1.5 shadow-xs">
          <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
          <span className="text-xs font-bold text-[#0F172A] tabular-nums">
            {product.rating.overall.toFixed(1)}
            <span className="text-[#64748B] font-medium"> / 10</span>
          </span>
        </div>
      </div>

      {/* Product Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Clean Unboxed Metadata */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#64748B] mb-2">
            <span className="font-semibold text-[#0F6E4A]">{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{product.reviewMethodologyType === 'hands_on_testing' ? 'Bench Tested' : 'Clinical Desk Audit'}</span>
            <span aria-hidden="true">·</span>
            <span>Updated {product.lastVerifiedDate}</span>
          </div>

          <h3 className="text-lg font-serif font-bold text-[#0F172A] leading-snug mb-2">
            <a
              href={`/review/${product.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateToReview?.(product.slug);
              }}
              className="text-left hover:text-[#0F6E4A] transition-colors block"
            >
              {product.name}
            </a>
          </h3>

          <p className="text-sm text-[#475569] line-clamp-2 leading-relaxed mb-4">
            <strong className="text-[#0F172A] font-semibold">Best for: </strong>
            {bestForVerdict}
          </p>

          {/* Pros & Cons Preview */}
          <div className="bg-[#F8FAFC] rounded-lg border border-[#E2E8F0] p-3.5 space-y-2 mb-5 text-xs">
            <div className="flex items-start gap-2 text-[#334155]">
              <Check className="w-3.5 h-3.5 text-[#0F6E4A] shrink-0 mt-0.5" />
              <span className="line-clamp-1">{product.pros[0]}</span>
            </div>
            <div className="flex items-start gap-2 text-[#475569]">
              <X className="w-3.5 h-3.5 text-[#64748B] shrink-0 mt-0.5" />
              <span className="line-clamp-1">{product.cons[0]}</span>
            </div>
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="pt-4 border-t border-[#E2E8F0] mt-auto">
          <div className="flex items-baseline justify-between mb-3.5">
            <div>
              <span className="text-lg font-bold text-[#0F172A] tabular-nums">
                ${product.price.toFixed(2)}
              </span>
              {product.costPerServing && (
                <span className="text-xs text-[#64748B] ml-1.5 tabular-nums">
                  (${product.costPerServing.toFixed(2)} / serving)
                </span>
              )}
            </div>
            <span className="text-xs font-medium text-[#64748B] tabular-nums">
              {product.guaranteeDays}-day guarantee
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={`/review/${product.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateToReview?.(product.slug);
              }}
              className="flex-1 py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6E4A] hover:bg-[#0B563A] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] text-center block whitespace-nowrap"
            >
              Read Full Review
            </a>
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="py-2.5 px-3.5 text-xs font-semibold text-[#0F172A] bg-[#F8FAFC] hover:bg-[#F3F5F4] border border-[#E2E8F0] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap"
              title="Visit official website"
            >
              <span>Official Site</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#475569]" />
            </a>
          </div>

          {onOpenComplianceAudit && (
            <div className="mt-2.5 text-center">
              <button
                type="button"
                onClick={() => onOpenComplianceAudit(product)}
                className="text-xs text-[#64748B] hover:text-[#0F172A] inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F6E4A]" />
                <span>Ad &amp; Regulatory Audit</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
