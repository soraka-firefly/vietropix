import { CatalogFilter, Language, PageRoute } from '../types/oem';

interface FooterProps {
  lang: Language;
  onNavigate: (route: PageRoute, filter?: CatalogFilter) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const isVi = lang === 'vi';

  return (
    <footer className="border-t border-outline-variant bg-surface-container mt-auto">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 lg:py-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-headline text-lg font-semibold text-on-surface">
            VietTropix OEM
          </span>
          <p className="font-body text-sm text-on-surface-muted leading-relaxed">
            {isVi
              ? 'Nhà máy sản xuất & gia công trái cây sấy xuất khẩu chuẩn BRCGS, HACCP, FDA tại Long An, Việt Nam.'
              : 'BRCGS, HACCP & FDA-certified dried fruit OEM/ODM factory in Long An, Vietnam.'}
          </p>
        </div>

        <div className="flex flex-col items-start gap-1.5">
          <span className="font-body text-sm font-semibold text-on-surface mb-1">
            {isVi ? 'Danh mục B2B' : 'B2B Products'}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('catalog', 'freeze')}
            className="font-body text-sm text-on-surface-muted hover:text-on-surface text-left transition-colors"
          >
            {isVi ? 'Trái cây Sấy Thăng Hoa' : 'Freeze-Dried Fruits'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catalog', 'soft')}
            className="font-body text-sm text-on-surface-muted hover:text-on-surface text-left transition-colors"
          >
            {isVi ? 'Trái cây Sấy Dẻo' : 'Soft-Dried Fruits'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('catalog', 'vacuum')}
            className="font-body text-sm text-on-surface-muted hover:text-on-surface text-left transition-colors"
          >
            {isVi ? 'Rau củ Sấy Chân Không' : 'Vacuum-Fried Chips'}
          </button>
        </div>

        <div className="flex flex-col items-start gap-1.5">
          <span className="font-body text-sm font-semibold text-on-surface mb-1">
            {isVi ? 'Hồ sơ & Gia công' : 'Factory & OEM'}
          </span>
          <button
            type="button"
            onClick={() => onNavigate('factory')}
            className="font-body text-sm text-on-surface-muted hover:text-on-surface text-left transition-colors"
          >
            {isVi ? 'Năng lực Nhà máy' : 'Factory Profile'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('oem-packaging')}
            className="font-body text-sm text-on-surface-muted hover:text-on-surface text-left transition-colors"
          >
            {isVi ? 'Giải pháp Bao bì OEM' : 'OEM Packaging Solutions'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('product-detail')}
            className="font-body text-sm text-on-surface-muted hover:text-on-surface text-left transition-colors"
          >
            {isVi ? 'Thông số & HS Code' : 'Specs & HS Code'}
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-body text-sm font-semibold text-on-surface mb-1">
            {isVi ? 'Phòng Xuất khẩu' : 'Export Desk'}
          </span>
          <a
            href="mailto:export@viettropix-oem.vn"
            className="font-body text-sm text-on-surface-muted hover:text-on-surface transition-colors"
          >
            export@viettropix-oem.vn
          </a>
          <span className="font-body text-sm text-on-surface-muted tabular-nums">
            +84 28 3890 4512
          </span>
          <span className="font-body text-sm text-on-surface-muted">
            {isVi ? 'Cảng xuất: Cát Lái / Cái Mép' : 'Loading Port: Cat Lai / Cai Mep'}
          </span>
        </div>
      </div>
    </footer>
  );
}
