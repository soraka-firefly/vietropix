import { Search } from 'lucide-react';
import { useState } from 'react';
import { B2B_PRODUCTS, TECH_LABELS } from '../data/products';
import { CatalogFilter, Language } from '../types/oem';
import { ResilientImage } from '../components/ResilientImage';

interface CatalogPageProps {
  lang: Language;
  activeFilter: CatalogFilter;
  onFilterChange: (filter: CatalogFilter) => void;
  onSelectProduct: (slug: string) => void;
}

export function CatalogPage({
  lang,
  activeFilter,
  onFilterChange,
  onSelectProduct,
}: CatalogPageProps) {
  const isVi = lang === 'vi';
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs: { id: CatalogFilter; vi: string; en: string }[] = [
    { id: 'all', vi: 'Tất cả (6)', en: 'All (6)' },
    { id: 'soft', vi: 'Sấy Dẻo (Soft-Dried)', en: 'Soft-Dried' },
    { id: 'freeze', vi: 'Sấy Thăng Hoa (Freeze-Dried)', en: 'Freeze-Dried' },
    { id: 'vacuum', vi: 'Sấy Chân Không (Vacuum-Fried)', en: 'Vacuum-Fried' },
  ];

  const filteredProducts = B2B_PRODUCTS.filter((product) => {
    const matchesTech = activeFilter === 'all' || product.tech === activeFilter;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesTech;
    return (
      matchesTech &&
      (product.name[lang].toLowerCase().includes(q) ||
        product.hsCode.toLowerCase().includes(q) ||
        product.catalogSummary[lang].toLowerCase().includes(q))
    );
  });

  return (
    <div className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-6 lg:gap-8">
      {/* Page Title & Filter Bar */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-body text-xs font-semibold text-secondary-dark tracking-wider">
              {isVi ? 'Danh mục xuất khẩu B2B & Private Label' : 'B2B Export & Private Label Catalog'}
            </span>
            <h1 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-tight text-on-surface text-balance">
              {isVi ? 'Sản phẩm Trái cây & Nông sản Sấy' : 'Dried Fruits & Healthy Snacks Catalog'}
            </h1>
          </div>
          <span className="font-body text-sm text-on-surface-muted tabular-nums">
            {isVi
              ? `Hiển thị ${filteredProducts.length} / ${B2B_PRODUCTS.length} dòng sản phẩm chủ lực (FOB Cát Lái)`
              : `Showing ${filteredProducts.length} of ${B2B_PRODUCTS.length} core export SKUs (FOB Cat Lai)`}
          </span>
        </div>

        {/* Filter Tabs + HS Code / Name Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label={isVi ? 'Lọc theo công nghệ sấy' : 'Filter by drying technology'}
          >
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(tab.id)}
                  className={`rounded-full px-4 lg:px-5 py-2 font-body text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary ${
                    isSelected
                      ? 'bg-tertiary text-on-tertiary'
                      : 'border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                  }`}
                >
                  {tab[lang]}
                </button>
              );
            })}
          </div>

          <label className="relative w-full lg:w-72 shrink-0">
            <Search
              className="w-4 h-4 text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isVi ? 'Tìm tên sản phẩm, mã HS...' : 'Search SKU or HS Code...'}
              className="w-full rounded-full border border-outline-variant bg-surface-container-lowest pl-10 pr-4 py-2 font-body text-sm text-on-surface placeholder:text-on-surface-muted focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>
        </div>
      </section>

      {/* B2B Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-8 text-center flex flex-col items-center gap-3">
          <p className="font-headline text-lg font-semibold text-on-surface">
            {isVi ? 'Không tìm thấy sản phẩm phù hợp' : 'No matching B2B SKUs found'}
          </p>
          <p className="font-body text-sm text-on-surface-muted max-w-md">
            {isVi
              ? 'Thử xóa từ khóa tìm kiếm hoặc chọn lại bộ lọc tất cả công nghệ sấy.'
              : 'Try clearing your search query or switching back to all drying technologies.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              onFilterChange('all');
            }}
            className="rounded-full bg-primary text-on-primary px-5 py-2.5 text-sm font-semibold hover:bg-primary-container transition-colors"
          >
            {isVi ? 'Đặt lại bộ lọc' : 'Reset filters'}
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProducts.map((product) => {
            const techColor =
              product.tech === 'freeze'
                ? 'text-secondary-dark'
                : product.tech === 'soft'
                  ? 'text-on-primary-container'
                  : 'text-tertiary';

            return (
              <article
                key={product.slug}
                className="flex flex-col justify-between gap-4 rounded-3xl border border-outline-variant bg-surface-container-lowest p-5 lg:p-6 h-full"
              >
                <div className="flex flex-col gap-3.5">
                  <ResilientImage
                    src={product.image}
                    alt={product.imageAlt[lang]}
                    className="w-full h-48 object-cover rounded-2xl border border-outline-variant/60"
                  />
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-secondary-dark tabular-nums">
                      HS: {product.hsCode}
                    </span>
                    <span className={techColor}>{TECH_LABELS[product.tech].short}</span>
                  </div>
                  <h2 className="font-headline text-lg font-semibold text-on-surface">
                    {product.name[lang]}
                  </h2>
                  <p className="font-body text-sm text-on-surface-muted leading-relaxed">
                    {product.catalogSummary[lang]}
                  </p>
                </div>

                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center justify-between border-t border-outline-variant pt-3 text-xs font-semibold">
                    <span className="text-on-surface-muted tabular-nums">
                      MOQ: {product.moq}
                    </span>
                    <span className="text-on-surface tabular-nums">
                      Shelf life: {product.shelfLife[lang]}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.slug)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-body text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
                  >
                    {isVi ? 'Xem Spec & Báo giá' : 'View Spec & RFQ'}
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
