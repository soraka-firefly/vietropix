import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { B2B_PRODUCTS } from '../data/products';
import { B2BProduct, Language, RfqSubmission } from '../types/oem';
import { downloadProductSpecSheet } from '../utils/downloads';
import { ResilientImage } from '../components/ResilientImage';

interface ProductDetailPageProps {
  lang: Language;
  productSlug: string;
  onSelectProduct: (slug: string) => void;
  onBackToCatalog: () => void;
  onSubmitRfq: (submission: Omit<RfqSubmission, 'id' | 'submittedAt'>) => string;
}

export function ProductDetailPage({
  lang,
  productSlug,
  onSelectProduct,
  onBackToCatalog,
  onSubmitRfq,
}: ProductDetailPageProps) {
  const isVi = lang === 'vi';
  const product: B2BProduct =
    B2B_PRODUCTS.find((p) => p.slug === productSlug) ?? B2B_PRODUCTS[0];

  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [volume, setVolume] = useState('500 kg – 1,000 kg (LCL Air/Sea)');
  const [packaging, setPackaging] = useState(product.packagingOptions[0][lang]);
  const [errorMsg, setErrorMsg] = useState('');
  const [rfqRef, setRfqRef] = useState<string | null>(null);
  const [specDownloaded, setSpecDownloaded] = useState(false);

  useEffect(() => {
    setPackaging(product.packagingOptions[0][lang]);
    setRfqRef(null);
    setErrorMsg('');
    setSpecDownloaded(false);
  }, [product.slug, lang]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedCompany = company.trim();
    const trimmedEmail = email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedCompany) {
      setErrorMsg(
        isVi
          ? 'Vui lòng nhập tên công ty nhập khẩu.'
          : 'Please enter your importer company name.'
      );
      return;
    }
    if (!emailValid) {
      setErrorMsg(
        isVi
          ? 'Vui lòng nhập địa chỉ email doanh nghiệp hợp lệ.'
          : 'Please enter a valid business email address.'
      );
      return;
    }

    setErrorMsg('');
    const refId = onSubmitRfq({
      source: 'product-rfq',
      company: trimmedCompany,
      email: trimmedEmail,
      details: `${product.name[lang]} · ${volume} · ${packaging}`,
    });
    setRfqRef(refId);
    setCompany('');
    setEmail('');
  };

  const handleDownloadSpec = () => {
    downloadProductSpecSheet(product, lang);
    setSpecDownloaded(true);
  };

  const volumeOptions = isVi
    ? [
        '500 kg – 1,000 kg (LCL Air/Sea)',
        '1,000 kg – 5,000 kg (LCL Sea)',
        '1 Container 20ft (~12 tấn)',
        '1 Container 40ft (~24 tấn)',
      ]
    : [
        '500 kg – 1,000 kg (LCL Air/Sea)',
        '1,000 kg – 5,000 kg (LCL Sea)',
        '1 × 20ft Container (~12 MT)',
        '1 × 40ft Container (~24 MT)',
      ];

  return (
    <div className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-6 lg:gap-8">
      {/* Breadcrumb + Quick SKU Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-semibold text-on-surface-muted"
        >
          <button
            type="button"
            onClick={onBackToCatalog}
            className="hover:text-on-surface transition-colors"
          >
            {isVi ? 'Sản phẩm B2B' : 'B2B Catalog'}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface">{product.name[lang]}</span>
        </nav>

        <label className="flex items-center gap-2 text-xs font-semibold text-on-surface-muted">
          <span className="whitespace-nowrap">
            {isVi ? 'Chuyển SKU:' : 'Switch SKU:'}
          </span>
          <select
            value={product.slug}
            onChange={(e) => onSelectProduct(e.target.value)}
            className="rounded-lg border border-outline-variant bg-surface-container-lowest px-3 py-1.5 font-body text-xs font-semibold text-on-surface focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {B2B_PRODUCTS.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.name[lang]} ({item.hsCode})
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Top B2B Product Overview + Direct RFQ Form */}
      <section className="grid grid-cols-12 gap-6 lg:gap-8 items-start">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
          <div className="rounded-3xl border border-outline-variant bg-surface-container-lowest overflow-hidden">
            <ResilientImage
              src={product.image}
              alt={product.imageAlt[lang]}
              className="w-full h-64 lg:h-96 object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-3 lg:gap-4">
            <div className="rounded-2xl border border-outline-variant bg-surface-container p-3.5 lg:p-4">
              <span className="font-body text-xs font-semibold text-on-surface-muted block">
                {isVi ? 'Mã HS Code' : 'HS Code'}
              </span>
              <span className="font-headline text-sm lg:text-lg font-semibold text-on-surface tabular-nums">
                {product.hsCode}
              </span>
            </div>
            <div className="rounded-2xl border border-outline-variant bg-surface-container p-3.5 lg:p-4">
              <span className="font-body text-xs font-semibold text-on-surface-muted block">
                {isVi ? 'MOQ Tối thiểu' : 'Minimum MOQ'}
              </span>
              <span className="font-headline text-sm lg:text-lg font-semibold text-on-surface tabular-nums">
                {product.moq} / SKU
              </span>
            </div>
            <div className="rounded-2xl border border-outline-variant bg-surface-container p-3.5 lg:p-4">
              <span className="font-body text-xs font-semibold text-on-surface-muted block">
                Lead Time
              </span>
              <span className="font-headline text-sm lg:text-lg font-semibold text-on-surface tabular-nums">
                {product.leadTime[lang]}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Identity & Direct Export RFQ Form */}
        <div className="col-span-12 lg:col-span-6 rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 lg:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-secondary-dark">
              <span>{product.highlights[0][lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="text-on-primary-container">
                {product.highlights[1][lang]}
              </span>
            </div>
            <h1 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-tight text-on-surface text-balance">
              {product.detailTitle[lang]}
            </h1>
            <p className="font-body text-sm text-on-surface-muted leading-relaxed">
              {product.detailDescription[lang]}
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-4 border-t border-outline-variant pt-5"
          >
            <h2 className="font-headline text-lg font-semibold text-on-surface">
              {isVi
                ? 'Yêu cầu Báo giá Xuất khẩu (RFQ)'
                : 'Request for Quotation (RFQ)'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-body text-sm font-semibold text-on-surface">
                  {isVi ? 'Tên Công ty Nhập khẩu' : 'Importer Company Name'}
                </span>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="EuroFruit Imports GmbH"
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface placeholder:text-on-surface-muted focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-sm font-semibold text-on-surface">
                  {isVi ? 'Email Doanh nghiệp' : 'Business Email'}
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sourcing@company.com"
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface placeholder:text-on-surface-muted focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-sm font-semibold text-on-surface">
                  {isVi ? 'Sản lượng dự kiến' : 'Estimated Volume'}
                </span>
                <select
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {volumeOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-body text-sm font-semibold text-on-surface">
                  {isVi ? 'Quy cách Đóng gói' : 'Packaging Format'}
                </span>
                <select
                  value={packaging}
                  onChange={(e) => setPackaging(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {product.packagingOptions.map((opt) => (
                    <option key={opt[lang]} value={opt[lang]}>
                      {opt[lang]}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-error/30 bg-error/10 text-error px-4 py-2.5 font-body text-sm font-medium"
              >
                {errorMsg}
              </div>
            )}

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-body text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
              >
                {isVi ? 'Gửi Yêu cầu Báo giá (RFQ)' : 'Submit Export RFQ'}
              </button>
              <button
                type="button"
                onClick={handleDownloadSpec}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-5 py-3 font-body text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isVi ? 'Tải Spec Sheet (HTML)' : 'Download Spec Sheet'}
                </span>
              </button>
            </div>

            {specDownloaded && (
              <p className="font-body text-xs font-semibold text-secondary-dark">
                {isVi
                  ? `Đã tải bảng thông số kỹ thuật ${product.name.vi}.`
                  : `Technical spec sheet for ${product.name.en} downloaded.`}
              </p>
            )}

            {rfqRef && (
              <div
                role="status"
                className="rounded-2xl bg-secondary-container text-on-secondary-container p-4 font-body text-sm flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {isVi
                    ? `Đã ghi nhận yêu cầu RFQ (${rfqRef}). Đội ngũ xuất khẩu VietTropix sẽ phản hồi bảng giá FOB/CIF trong vòng 24 giờ.`
                    : `Export RFQ received (${rfqRef}). The VietTropix Export Desk will send your FOB/CIF quotation within 24 hours.`}
                </span>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Technical Specification & Packaging Tables */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
        <div className="flex flex-col gap-3">
          <h2 className="font-headline text-[22px] lg:text-[28px] font-semibold text-on-surface">
            {isVi
              ? 'Thông số Kỹ thuật (Product Specifications)'
              : 'Technical Specifications'}
          </h2>
          <div className="w-full overflow-x-auto rounded-2xl border border-outline-variant bg-surface-container-lowest">
            <table className="w-full border-collapse text-left">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-3 font-body text-xs font-semibold text-on-surface-muted"
                  >
                    {isVi ? 'Chỉ tiêu' : 'Parameter'}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-body text-xs font-semibold text-on-surface-muted"
                  >
                    {isVi ? 'Tiêu chuẩn Xuất khẩu' : 'Export Standard'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {product.technicalSpecs.map((row) => (
                  <tr key={row.label.en}>
                    <td className="px-4 py-3 font-body text-sm text-on-surface-muted">
                      {row.label[lang]}
                    </td>
                    <td
                      className={`px-4 py-3 font-body text-sm font-semibold text-on-surface ${
                        row.tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      {row.value[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-headline text-[22px] lg:text-[28px] font-semibold text-on-surface">
            {isVi
              ? 'Quy cách Đóng gói & Xếp Container'
              : 'Packaging & Container Loading'}
          </h2>
          <div className="w-full overflow-x-auto rounded-2xl border border-outline-variant bg-surface-container-lowest">
            <table className="w-full border-collapse text-left">
              <thead className="bg-surface-container border-b border-outline-variant">
                <tr>
                  <th
                    scope="col"
                    className="px-4 py-3 font-body text-xs font-semibold text-on-surface-muted"
                  >
                    {isVi ? 'Hình thức' : 'Format'}
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 font-body text-xs font-semibold text-on-surface-muted"
                  >
                    {isVi ? 'Quy cách & Tải Container' : 'Specs & Container Load'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {product.packagingSpecs.map((row) => (
                  <tr key={row.label.en}>
                    <td className="px-4 py-3 font-body text-sm text-on-surface-muted">
                      {row.label[lang]}
                    </td>
                    <td
                      className={`px-4 py-3 font-body text-sm font-semibold text-on-surface ${
                        row.tabular ? 'tabular-nums' : ''
                      }`}
                    >
                      {row.value[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
