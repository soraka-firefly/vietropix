import { ShieldCheck, ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/products';
import { CatalogFilter, Language, PageRoute } from '../types/oem';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  lang: Language;
  onNavigate: (route: PageRoute, filter?: CatalogFilter) => void;
}

export function HomePage({ lang, onNavigate }: HomePageProps) {
  const isVi = lang === 'vi';

  const technologies: {
    filter: CatalogFilter;
    image: string;
    imageAlt: string;
    title: string;
    tag: string;
    tagClass: string;
    description: string;
    moisture: string;
    texture: string;
    shelfLife: string;
  }[] = [
    {
      filter: 'freeze',
      image: ASSETS.freezeDried,
      imageAlt: isVi
        ? 'Trái cây sấy thăng hoa Freeze-Dried giòn xốp'
        : 'Crispy freeze-dried tropical fruit pieces',
      title: isVi ? 'Sấy Thăng Hoa' : 'Freeze-Dried',
      tag: 'Freeze-Dried',
      tagClass: 'text-secondary-dark',
      description: isVi
        ? 'Thăng hoa ở -40°C trong môi trường chân không, bảo toàn cấu trúc tế bào, hương vị tươi và 98% vitamin tự nhiên.'
        : 'Sublimated at -40°C under vacuum, preserving cellular structure, fresh flavor, and 98% natural nutrients.',
      moisture: '≤ 3.5%',
      texture: isVi ? 'Giòn xốp, tan trong miệng' : 'Airy crisp, melt-in-mouth',
      shelfLife: isVi ? '18 – 24 tháng' : '18 – 24 months',
    },
    {
      filter: 'soft',
      image: ASSETS.softDriedMango,
      imageAlt: isVi
        ? 'Xoài sấy dẻo Soft-Dried vàng ươm'
        : 'Golden soft-dried Cat Chu mango slices',
      title: isVi ? 'Sấy Dẻo' : 'Soft-Dried',
      tag: 'Soft-Dried',
      tagClass: 'text-on-primary-container',
      description: isVi
        ? 'Sấy đối lưu nhiệt thấp (50–60°C) giữ độ dẻo dai tự nhiên. Tùy chọn 100% nguyên chất không đường (No Added Sugar).'
        : 'Low-temperature convection drying (50–60°C) preserves natural chewiness. Optional 100% No Added Sugar.',
      moisture: '15% – 18%',
      texture: isVi ? 'Mềm dẻo, đậm vị trái cây' : 'Chewy, rich tropical flavor',
      shelfLife: isVi ? '12 tháng' : '12 months',
    },
    {
      filter: 'vacuum',
      image: ASSETS.vacuumFriedChips,
      imageAlt: isVi
        ? 'Mít chuối sấy chân không Vacuum-Fried giòn rụm'
        : 'Crispy vacuum-fried jackfruit and root chips',
      title: isVi ? 'Sấy Chân Không' : 'Vacuum-Fried',
      tag: 'Vacuum-Fried',
      tagClass: 'text-tertiary',
      description: isVi
        ? 'Chiên chân không nhiệt độ thấp dưới áp suất âm, tách dầu ly tâm giúp hàm lượng dầu cực thấp (<12%), giòn lâu không gắt dầu.'
        : 'Low-temp vacuum frying with centrifugal de-oiling (<12% oil content) for long-lasting crunch without greasiness.',
      moisture: '≤ 4.5%',
      texture: isVi ? 'Giòn rụm, ít béo' : 'Crunchy, low-oil',
      shelfLife: isVi ? '12 – 15 tháng' : '12 – 15 months',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Modular Bento Section */}
      <section className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-12 gap-6 items-stretch">
          {/* Left Hero Block */}
          <div className="col-span-12 lg:col-span-7 rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 lg:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-secondary-dark">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>BRCGS Grade A</span>
                <span aria-hidden="true">·</span>
                <span>FDA</span>
                <span aria-hidden="true">·</span>
                <span>HACCP</span>
                <span aria-hidden="true">·</span>
                <span className="text-on-primary-container">OEM / Private Label Ready</span>
              </div>

              <h1 className="font-headline text-[32px] leading-[38px] lg:text-[48px] lg:leading-[56px] font-bold tracking-tight text-on-surface text-balance">
                {isVi
                  ? 'Nhà máy Gia công Trái cây Sấy & Bao bì OEM Chuẩn Xuất khẩu'
                  : 'Export-Grade Dried Fruits & OEM Packaging Factory'}
              </h1>

              <p className="font-body text-base leading-relaxed text-on-surface-muted max-w-prose">
                {isVi
                  ? 'Đối tác sản xuất trực tiếp (FOB/CIF) cho thương hiệu Healthy Snacks tại EU, Mỹ, Nhật Bản và Hàn Quốc. Đáp ứng trọn gói từ công thức sấy, thiết kế túi Stand-up Pouch đến đóng container xuất khẩu.'
                  : 'Direct OEM/ODM manufacturer (FOB/CIF) for Healthy Snacks brands in the EU, US, Japan & Korea. End-to-end from drying recipes and Stand-up Pouch printing to export container loading.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 lg:gap-4">
              <button
                type="button"
                onClick={() => onNavigate('oem-packaging')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-body text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
              >
                {isVi ? 'Yêu cầu Báo giá OEM' : 'Request OEM Quote'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('catalog', 'all')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-tertiary text-on-tertiary px-6 py-3 font-body text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {isVi ? 'Khám phá Danh mục B2B' : 'Explore B2B Catalog'}
              </button>
            </div>
          </div>

          {/* Right Hero Visual + KPI Stack */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest overflow-hidden flex-1 min-h-[220px]">
              <ResilientImage
                src={ASSETS.heroPackaging}
                alt={
                  isVi
                    ? 'Bao bì túi đứng Stand-up Pouch và trái cây sấy nhiệt đới VietTropix OEM'
                    : 'VietTropix OEM stand-up pouches and tropical dried fruits'
                }
                className="w-full h-56 lg:h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-3 lg:gap-4">
              <div className="rounded-2xl border border-outline-variant bg-surface-container p-4 flex flex-col gap-1">
                <span className="font-headline text-lg lg:text-[22px] font-semibold text-on-surface tabular-nums">
                  450+
                </span>
                <span className="font-body text-xs font-semibold text-on-surface-muted">
                  {isVi ? 'Tấn/tháng' : 'MT / Month'}
                </span>
              </div>
              <div className="rounded-2xl border border-outline-variant bg-surface-container p-4 flex flex-col gap-1">
                <span className="font-headline text-lg lg:text-[22px] font-semibold text-on-surface tabular-nums">
                  500 kg
                </span>
                <span className="font-body text-xs font-semibold text-on-surface-muted">
                  {isVi ? 'MOQ/SKU' : 'MOQ / SKU'}
                </span>
              </div>
              <div className="rounded-2xl border border-outline-variant bg-surface-container p-4 flex flex-col gap-1">
                <span className="font-headline text-lg lg:text-[22px] font-semibold text-on-surface tabular-nums">
                  24+
                </span>
                <span className="font-body text-xs font-semibold text-on-surface-muted">
                  {isVi ? 'Quốc gia' : 'Export Markets'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Drying Technology Comparison */}
      <section className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="font-body text-xs font-semibold text-secondary-dark tracking-wider">
              {isVi ? 'Công nghệ chế biến cốt lõi' : 'Core Drying Technologies'}
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-tight text-on-surface text-balance">
              {isVi ? 'So sánh Trực quan 3 Công nghệ Sấy' : 'Visual Comparison of 3 Drying Technologies'}
            </h2>
          </div>
          <p className="font-body text-sm text-on-surface-muted max-w-md">
            {isVi
              ? 'Lựa chọn công nghệ tối ưu theo định vị sản phẩm, kết cấu mong muốn và ngân sách giá thành FOB của thương hiệu.'
              : 'Select the optimal drying method based on your product positioning, target texture, and FOB cost structure.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {technologies.map((tech) => (
            <article
              key={tech.filter}
              className="flex flex-col justify-between gap-4 rounded-3xl border border-outline-variant bg-surface-container-lowest p-5 lg:p-6 h-full"
            >
              <div className="flex flex-col gap-4">
                <ResilientImage
                  src={tech.image}
                  alt={tech.imageAlt}
                  className="w-full h-48 object-cover rounded-2xl border border-outline-variant/60"
                />
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-headline text-lg font-semibold text-on-surface">
                    {tech.title}
                  </h3>
                  <span className={`font-body text-xs font-semibold shrink-0 ${tech.tagClass}`}>
                    {tech.tag}
                  </span>
                </div>
                <p className="font-body text-sm text-on-surface-muted leading-relaxed">
                  {tech.description}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <div className="rounded-2xl bg-surface-container p-4 flex flex-col gap-2">
                  <div className="flex justify-between gap-2 text-sm">
                    <span className="text-on-surface-muted">
                      {isVi ? 'Độ ẩm còn lại' : 'Residual Moisture'}
                    </span>
                    <span className="font-semibold text-on-surface tabular-nums">
                      {tech.moisture}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 text-sm">
                    <span className="text-on-surface-muted">
                      {isVi ? 'Kết cấu' : 'Texture'}
                    </span>
                    <span className="font-semibold text-on-surface text-right">
                      {tech.texture}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 text-sm">
                    <span className="text-on-surface-muted">
                      {isVi ? 'Thời hạn (Shelf life)' : 'Shelf Life'}
                    </span>
                    <span className="font-semibold text-on-surface tabular-nums">
                      {tech.shelfLife}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('catalog', tech.filter)}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-sm font-semibold text-on-surface hover:bg-surface-container transition-colors"
                >
                  <span>
                    {isVi ? `Xem sản phẩm ${tech.title}` : `Browse ${tech.tag} SKUs`}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* OEM Packaging Showcase Area */}
      <section className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8">
        <div className="rounded-3xl border border-outline-variant bg-surface-container p-6 lg:p-8 grid grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
            <span className="font-body text-xs font-semibold text-secondary-dark tracking-wider">
              {isVi ? 'Trưng bày bao bì OEM / Private Label' : 'OEM / Private Label Packaging Showcase'}
            </span>
            <h2 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-tight text-on-surface text-balance">
              {isVi ? 'Giải pháp Bao bì Tùy chỉnh Trọn gói' : 'Turnkey Custom Packaging Solutions'}
            </h2>
            <p className="font-body text-sm text-on-surface-muted leading-relaxed">
              {isVi
                ? 'Từ túi đứng Stand-up Pouch in ống đồng 9 màu, túi Kraft thân thiện môi trường đến hũ PET nắp nhôm và thùng Bulk 10kg. Hỗ trợ kiểm duyệt nhãn mác FDA/EU.'
                : 'From 9-color rotogravure Stand-up Pouches and eco-friendly Kraft bags to aluminum-lid PET jars and 10kg Bulk cartons. Full FDA/EU label compliance support.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-4">
                <span className="font-headline text-base font-semibold text-on-surface block">
                  Stand-up Pouch
                </span>
                <span className="font-body text-xs font-semibold text-on-surface-muted tabular-nums">
                  50g – 100g – 250g – 500g
                </span>
              </div>
              <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant p-4">
                <span className="font-headline text-base font-semibold text-on-surface block">
                  Bulk Export Carton
                </span>
                <span className="font-body text-xs font-semibold text-on-surface-muted">
                  {isVi ? 'Túi PE hút chân không 5kg/10kg' : '5kg/10kg Vacuum PE + Carton'}
                </span>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('oem-packaging')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-body text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
              >
                {isVi ? 'Xem Quy trình Gia công OEM' : 'View OEM Workflow'}
              </button>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <ResilientImage
              src={ASSETS.oemPouchCollection}
              alt={
                isVi
                  ? 'Bộ sưu tập bao bì gia công OEM túi đứng Kraft và hũ PET'
                  : 'Collection of OEM stand-up pouches, kraft bags, PET jars, and 10kg bulk cartons'
              }
              className="w-full h-60 lg:h-80 object-cover rounded-2xl border border-outline-variant"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
