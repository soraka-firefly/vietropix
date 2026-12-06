import { useState } from 'react';
import { Leaf, Menu, X, FileSpreadsheet } from 'lucide-react';
import { Language, PageRoute } from '../types/oem';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { route: PageRoute; vi: string; en: string }[] = [
  { route: 'home', vi: 'Trang chủ', en: 'Home' },
  { route: 'catalog', vi: 'Sản phẩm B2B', en: 'B2B Catalog' },
  { route: 'factory', vi: 'Năng lực Nhà máy', en: 'Factory Profile' },
  { route: 'oem-packaging', vi: 'Bao bì OEM', en: 'OEM Packaging' },
  { route: 'product-detail', vi: 'Spec & RFQ', en: 'Spec & RFQ' },
];

export function Header({
  lang,
  onChangeLang,
  currentRoute,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3 lg:py-4 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary rounded-md"
        >
          <span className="w-9 h-9 lg:w-10 lg:h-10 rounded-md bg-primary flex items-center justify-center border border-outline-variant shrink-0">
            <Leaf className="w-5 h-5 text-on-primary" aria-hidden="true" />
          </span>
          <span className="font-headline text-base lg:text-lg font-semibold text-on-surface whitespace-nowrap shrink-0">
            VietTropix OEM
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation */}
        <nav
          aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`font-body text-sm font-semibold whitespace-nowrap shrink-0 pb-1 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                  active
                    ? 'text-on-surface border-b-2 border-primary'
                    : 'text-on-surface-muted hover:text-on-surface border-b-2 border-transparent'
                }`}
              >
                {item[lang]}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'vi' ? 'Ngôn ngữ' : 'Language'}
            className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-lowest p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('vi')}
              className={`rounded-full px-2.5 py-1 font-body text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                lang === 'vi'
                  ? 'bg-tertiary text-on-tertiary'
                  : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              VI
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-full px-2.5 py-1 font-body text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                lang === 'en'
                  ? 'bg-tertiary text-on-tertiary'
                  : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('oem-packaging')}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-on-primary px-3.5 py-2 lg:px-5 lg:py-2.5 font-body text-xs lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            <FileSpreadsheet className="w-4 h-4 hidden sm:inline-block" aria-hidden="true" />
            <span>{lang === 'vi' ? 'Gửi RFQ Ngay' : 'Request RFQ'}</span>
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-label={lang === 'vi' ? 'Mở menu điều hướng' : 'Toggle navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'vi' ? 'Menu di động' : 'Mobile Navigation'}
          className="lg:hidden border-t border-outline-variant bg-surface-container-lowest px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className={`text-left px-3 py-2.5 rounded-md font-body text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-surface-container text-on-surface'
                    : 'text-on-surface-muted hover:bg-surface-container/60 hover:text-on-surface'
                }`}
              >
                {item[lang]}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
