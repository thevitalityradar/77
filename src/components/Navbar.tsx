import React, { useState } from 'react';
import { Menu, X, Search, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenGovernance?: () => void;
  onOpenSearch?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenGovernance,
  onOpenSearch
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Reviews', path: '/category/product-reviews-comparisons' },
    { label: 'Supplements', path: '/category/supplements-nutrition' },
    { label: 'Comparisons', path: '/comparisons' },
    { label: 'Ingredients', path: '/ingredients' },
    { label: 'About', path: '/about' }
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="shrink-0 flex items-center">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E4A]"
            aria-label="77 Reviews Home"
          >
            <BrandLogo size="md" showTagline={false} />
          </a>
        </div>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#475569] min-w-0"
          aria-label="Main Navigation"
        >
          {navLinks.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path);
                }}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E4A] ${
                  isActive
                    ? 'text-[#0F6E4A] font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#0F6E4A] after:rounded-full'
                    : 'hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Search Trigger + Single Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onOpenSearch && (
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] hover:border-slate-300 transition-[transform,color,background-color,border-color] duration-150 ease-out active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E4A]"
              title="Search reviews, supplements, and clinical studies"
              aria-label="Open Search"
            >
              <Search className="w-4 h-4" />
            </button>
          )}

          <a
            href="/methodology"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/methodology');
            }}
            className="hidden sm:inline-flex items-center justify-center py-2.5 px-4 text-xs font-semibold text-white bg-[#0F6E4A] hover:bg-[#0B563A] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6E4A]"
          >
            Our Methodology
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] transition-[transform,color,background-color] duration-150 ease-out active:scale-[0.97] cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E2E8F0] bg-white px-4 pt-3 pb-6 space-y-3 origin-top animate-popover-in">
          <div className="space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path);
                }}
                className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium ${
                  currentPath === item.path
                    ? 'bg-[#F0FDF4] text-[#0F6E4A] font-semibold'
                    : 'text-[#334155] hover:bg-[#F8FAFC]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
            <a
              href="/methodology"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/methodology');
              }}
              className="w-full py-2.5 px-4 text-center text-xs font-semibold text-white bg-[#0F6E4A] hover:bg-[#0B563A] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] block"
            >
              Our Evaluation Methodology
            </a>
            {onOpenGovernance && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenGovernance();
                }}
                className="w-full py-2.5 px-4 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#334155] bg-[#F8FAFC] hover:bg-[#F3F5F4] border border-[#E2E8F0] rounded-lg transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F6E4A]" />
                <span>Editorial Governance Protocol</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
