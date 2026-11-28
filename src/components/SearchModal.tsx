import React, { useState, useMemo } from 'react';
import { Search, X, FileText, Package, Sparkles, ArrowRight } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { PRODUCTS } from '../data/products';
import { INGREDIENTS_DATABASE } from '../data/ingredients';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const [query, setQuery] = useState('');

  const filteredResults = useMemo(() => {
    if (!query.trim()) {
      return {
        articles: ARTICLES.slice(0, 3),
        products: PRODUCTS.slice(0, 3),
        ingredients: INGREDIENTS_DATABASE.slice(0, 3)
      };
    }
    const q = query.toLowerCase();

    const articles = ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.conciseSummaryAnswer.toLowerCase().includes(q)
    );

    const products = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );

    const ingredients = INGREDIENTS_DATABASE.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.primaryCategory.toLowerCase().includes(q) ||
        i.aliases.some((a) => a.toLowerCase().includes(q))
    );

    return { articles, products, ingredients };
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (path: string) => {
    onNavigate(path);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0F172A]/60 backdrop-blur-xs flex items-start justify-center p-4 pt-16 sm:pt-24 animate-overlay-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative bg-white max-w-2xl w-full rounded-xl border border-[#E2E8F0] shadow-2xl p-6 space-y-4 origin-top animate-popover-in">
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-[#E2E8F0] pb-3">
          <Search className="w-5 h-5 text-[#64748B] shrink-0 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search supplement reviews, ingredients, or clinical guides..."
            className="w-full text-base font-sans text-[#0F172A] placeholder:text-[#64748B] focus:outline-none"
            autoFocus
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#64748B] hover:text-[#0F172A] rounded-lg transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto space-y-6 pt-2 divide-y divide-[#E2E8F0]">
          {/* Articles Section */}
          {filteredResults.articles.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-[#0F6E4A]" />
                <span>Editorial Research Guides</span>
              </span>
              <div className="space-y-1">
                {filteredResults.articles.map((article) => (
                  <button
                    key={article.id}
                    type="button"
                    onClick={() => handleSelect(`/article/${article.slug}`)}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[#F8FAFC] transition-colors flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0F6E4A] transition-colors">
                        {article.title}
                      </h4>
                      <p className="text-xs text-[#64748B] line-clamp-1 mt-0.5">
                        {article.subtitle}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#0F6E4A] transition-colors shrink-0 ml-3" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Products Section */}
          {filteredResults.products.length > 0 && (
            <div className="pt-4 space-y-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B] flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#0F6E4A]" />
                <span>Verified Supplement Reviews</span>
              </span>
              <div className="space-y-1">
                {filteredResults.products.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => handleSelect(`/review/${prod.slug}`)}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[#F8FAFC] transition-colors flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0F6E4A] transition-colors">
                          {prod.name}
                        </h4>
                        <span className="text-xs text-[#64748B]">({prod.brand})</span>
                      </div>
                      <p className="text-xs text-[#64748B] line-clamp-1 mt-0.5">
                        {prod.shortDescription}
                      </p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <span className="text-xs font-bold text-[#0F172A] block tabular-nums">
                        {prod.rating.overall.toFixed(1)} / 10
                      </span>
                      <span className="text-[11px] text-[#64748B] tabular-nums">
                        ${prod.price.toFixed(2)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Active Ingredients Section */}
          {filteredResults.ingredients.length > 0 && (
            <div className="pt-4 space-y-2">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#64748B] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#0F6E4A]" />
                <span>Scientific Ingredient Index</span>
              </span>
              <div className="space-y-1">
                {filteredResults.ingredients.map((ing) => (
                  <button
                    key={ing.id}
                    type="button"
                    onClick={() => handleSelect(`/ingredients#${ing.id}`)}
                    className="w-full text-left p-2.5 rounded-lg hover:bg-[#F8FAFC] transition-colors flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <h4 className="text-sm font-semibold text-[#0F172A] group-hover:text-[#0F6E4A] transition-colors">
                        {ing.name}
                      </h4>
                      <p className="text-xs text-[#64748B] line-clamp-1 mt-0.5">
                        Studied Dose: {ing.clinicallyStudiedDose}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md border border-[#E2E8F0] text-[#0F6E4A] bg-[#F8FAFC] shrink-0 ml-3">
                      Grade {ing.evidenceGrade}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredResults.articles.length === 0 &&
            filteredResults.products.length === 0 &&
            filteredResults.ingredients.length === 0 && (
              <div className="py-8 text-center text-[#64748B] text-sm">
                No matching clinical guides or supplements found for &ldquo;{query}&rdquo;.
              </div>
            )}
        </div>
      </div>
    </div>
  );
};
