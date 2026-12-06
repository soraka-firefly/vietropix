import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { B2B_PRODUCTS } from './data/products';
import { CatalogPage } from './pages/CatalogPage';
import { FactoryPage } from './pages/FactoryPage';
import { HomePage } from './pages/HomePage';
import { OemPackagingPage } from './pages/OemPackagingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import {
  CatalogFilter,
  Language,
  PageRoute,
  RfqSubmission,
} from './types/oem';

function parseHashLocation(): { route: PageRoute; slug: string } {
  if (typeof window === 'undefined') {
    return { route: 'home', slug: B2B_PRODUCTS[0].slug };
  }
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('/catalog')) {
    return { route: 'catalog', slug: B2B_PRODUCTS[0].slug };
  }
  if (hash.startsWith('/factory')) {
    return { route: 'factory', slug: B2B_PRODUCTS[0].slug };
  }
  if (hash.startsWith('/oem-packaging')) {
    return { route: 'oem-packaging', slug: B2B_PRODUCTS[0].slug };
  }
  if (hash.startsWith('/spec')) {
    const parts = hash.split('/').filter(Boolean);
    const maybeSlug = parts[1];
    const valid = B2B_PRODUCTS.some((p) => p.slug === maybeSlug);
    return {
      route: 'product-detail',
      slug: valid ? maybeSlug : B2B_PRODUCTS[0].slug,
    };
  }
  return { route: 'home', slug: B2B_PRODUCTS[0].slug };
}

function getHashForRoute(route: PageRoute, slug: string): string {
  switch (route) {
    case 'catalog':
      return '#/catalog';
    case 'factory':
      return '#/factory';
    case 'oem-packaging':
      return '#/oem-packaging';
    case 'product-detail':
      return `#/spec/${slug}`;
    case 'home':
    default:
      return '#/';
  }
}

export default function App() {
  const initialLocation = parseHashLocation();

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('vt_lang');
      return saved === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  const [route, setRoute] = useState<PageRoute>(initialLocation.route);
  const [selectedSlug, setSelectedSlug] = useState<string>(initialLocation.slug);
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [submissions, setSubmissions] = useState<RfqSubmission[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('vt_lang', lang);
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [lang]);

  useEffect(() => {
    const titles: Record<PageRoute, { vi: string; en: string }> = {
      home: {
        vi: 'VietTropix OEM — Nhà máy Nông sản & Trái cây Sấy khô Xuất khẩu',
        en: 'VietTropix OEM — Export Dried Fruits & Private Label Factory',
      },
      catalog: {
        vi: 'Danh mục Sản phẩm B2B — VietTropix OEM',
        en: 'B2B Export Product Catalog — VietTropix OEM',
      },
      factory: {
        vi: 'Hồ sơ Năng lực Nhà máy — VietTropix OEM',
        en: 'Factory Capability & Audit Profile — VietTropix OEM',
      },
      'oem-packaging': {
        vi: 'Giải pháp Bao bì OEM & Liên hệ Báo giá — VietTropix OEM',
        en: 'OEM Packaging & Export RFQ — VietTropix OEM',
      },
      'product-detail': {
        vi: 'Chi tiết Sản phẩm B2B & RFQ — VietTropix OEM',
        en: 'B2B Product Specifications & RFQ — VietTropix OEM',
      },
    };
    document.title = titles[route][lang];
  }, [route, lang]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashLocation();
      setRoute(parsed.route);
      setSelectedSlug(parsed.slug);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: PageRoute, nextFilter?: CatalogFilter) => {
    if (nextFilter) {
      setCatalogFilter(nextFilter);
    }
    setRoute(nextRoute);
    const targetHash = getHashForRoute(nextRoute, selectedSlug);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectProduct = (slug: string) => {
    setSelectedSlug(slug);
    setRoute('product-detail');
    const targetHash = getHashForRoute('product-detail', slug);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const recordSubmission = (
    submission: Omit<RfqSubmission, 'id' | 'submittedAt'>
  ): string => {
    const id = `RFQ-${String(1042 + submissions.length)}`;
    const now = new Date().toLocaleTimeString(lang === 'vi' ? 'vi-VN' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setSubmissions((prev) => [{ ...submission, id, submittedAt: now }, ...prev]);
    return id;
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <Header
        lang={lang}
        onChangeLang={setLang}
        currentRoute={route}
        onNavigate={(nextRoute) => navigate(nextRoute)}
      />

      <main className="flex-1">
        {route === 'home' && <HomePage lang={lang} onNavigate={navigate} />}
        {route === 'catalog' && (
          <CatalogPage
            lang={lang}
            activeFilter={catalogFilter}
            onFilterChange={setCatalogFilter}
            onSelectProduct={selectProduct}
          />
        )}
        {route === 'factory' && (
          <FactoryPage lang={lang} onSubmitAudit={recordSubmission} />
        )}
        {route === 'oem-packaging' && (
          <OemPackagingPage
            lang={lang}
            recentSubmissions={submissions}
            onSubmitRfq={recordSubmission}
          />
        )}
        {route === 'product-detail' && (
          <ProductDetailPage
            lang={lang}
            productSlug={selectedSlug}
            onSelectProduct={selectProduct}
            onBackToCatalog={() => navigate('catalog')}
            onSubmitRfq={recordSubmission}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />
    </div>
  );
}
