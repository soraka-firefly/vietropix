import { FormEvent, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS } from '../data/products';
import { Language, RfqSubmission } from '../types/oem';
import { ResilientImage } from '../components/ResilientImage';

interface OemPackagingPageProps {
  lang: Language;
  recentSubmissions: RfqSubmission[];
  onSubmitRfq: (submission: Omit<RfqSubmission, 'id' | 'submittedAt'>) => string;
}

export function OemPackagingPage({
  lang,
  recentSubmissions,
  onSubmitRfq,
}: OemPackagingPageProps) {
  const isVi = lang === 'vi';

  const [fullName, setFullName] = useState('');
  const [companyCountry, setCompanyCountry] = useState('');
  const [email, setEmail] = useState('');
  const [incoterms, setIncoterms] = useState('FOB Cát Lái / Cái Mép');
  const [specsNotes, setSpecsNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [rfqRef, setRfqRef] = useState<string | null>(null);

  const steps = [
    {
      step: isVi ? 'Bước 1' : 'Step 1',
      title: isVi ? 'Tư vấn Công thức & Giá FOB' : 'Recipe & FOB Quoting',
      desc: isVi
        ? 'Chốt độ ẩm, độ ngọt Brix và kích thước lát cắt.'
        : 'Finalize moisture, Brix level, and cut dimensions.',
    },
    {
      step: isVi ? 'Bước 2' : 'Step 2',
      title: isVi ? 'Gửi Mẫu Thử (3–5 ngày)' : 'Sample Dispatch (3–5 Days)',
      desc: isVi
        ? 'Gửi mẫu sản phẩm qua DHL/FedEx để Buyer duyệt vị.'
        : 'Express sample courier via DHL/FedEx for buyer tasting.',
    },
    {
      step: isVi ? 'Bước 3' : 'Step 3',
      title: isVi ? 'Thiết kế & In Bao bì' : 'Packaging Design & Print',
      desc: isVi
        ? 'Kiểm tra nhãn dinh dưỡng FDA/EU và in ống đồng.'
        : 'FDA/EU nutrition label check and 9-color rotogravure print.',
    },
    {
      step: isVi ? 'Bước 4' : 'Step 4',
      title: isVi ? 'Sản xuất & Thông quan' : 'Production & Customs',
      desc: isVi
        ? 'Cung cấp đầy đủ CO, CQ, Phytosanitary, Health Cert.'
        : 'Full export docs: CO, CQ, Phytosanitary & Health Cert.',
    },
  ];

  const incotermOptions = isVi
    ? [
        'FOB Cát Lái / Cái Mép',
        'CIF Cảng đích (Air / Sea)',
        'EXW Nhà máy Long An',
      ]
    : [
        'FOB Cat Lai / Cai Mep Port',
        'CIF Destination Port (Air / Sea)',
        'EXW Long An Factory',
      ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedCompany = companyCountry.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedCompany) {
      setErrorMsg(
        isVi
          ? 'Vui lòng nhập họ tên và tên công ty nhập khẩu.'
          : 'Please enter your name and company details.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg(
        isVi
          ? 'Vui lòng nhập email công việc hợp lệ.'
          : 'Please enter a valid business email address.'
      );
      return;
    }

    setErrorMsg('');
    const refId = onSubmitRfq({
      source: 'oem-contact',
      company: `${trimmedCompany} (${trimmedName})`,
      email: trimmedEmail,
      details: `${incoterms}${specsNotes.trim() ? ` · ${specsNotes.trim()}` : ''}`,
    });
    setRfqRef(refId);
    setFullName('');
    setCompanyCountry('');
    setEmail('');
    setSpecsNotes('');
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-6 lg:gap-8">
      {/* OEM Packaging Showcase & 4-Step Workflow */}
      <section className="grid grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
          <span className="font-body text-xs font-semibold text-secondary-dark tracking-wider">
            {isVi
              ? 'Gia công thương hiệu riêng (OEM / ODM)'
              : 'Private Label Manufacturing (OEM / ODM)'}
          </span>
          <h1 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-tight text-on-surface text-balance">
            {isVi
              ? 'Từ Ý tưởng Thương hiệu đến Lô hàng Xuất khẩu'
              : 'From Brand Concept to Export Container'}
          </h1>
          <p className="font-body text-base text-on-surface-muted leading-relaxed">
            {isVi
              ? 'Chúng tôi đồng hành cùng các thương hiệu Healthy Snacks trong toàn bộ quy trình R&D công thức, in ấn bao bì đạt chuẩn xuất khẩu và thủ tục hải quan.'
              : 'We partner with Healthy Snacks brands across R&D formulation, export-compliant packaging printing, and customs documentation.'}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 pt-1">
            {steps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-4 flex flex-col gap-1"
              >
                <span className="font-body text-xs font-semibold text-secondary-dark">
                  {item.step}
                </span>
                <h2 className="font-headline text-base font-semibold text-on-surface">
                  {item.title}
                </h2>
                <p className="font-body text-sm text-on-surface-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <ResilientImage
            src={ASSETS.oemPouchCollection}
            alt={
              isVi
                ? 'Các định dạng bao bì gia công OEM tại VietTropix'
                : 'VietTropix OEM packaging formats including stand-up pouches, kraft bags, and bulk cartons'
            }
            className="w-full h-60 lg:h-96 object-cover rounded-3xl border border-outline-variant"
          />
        </div>
      </section>

      {/* Comprehensive Export RFQ & Sample Request Form */}
      <section className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 lg:p-8 grid grid-cols-12 gap-6 lg:gap-8">
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          <span className="font-body text-xs font-semibold text-secondary-dark tracking-wider">
            {isVi ? 'Liên hệ phòng xuất khẩu' : 'Export Sales Desk'}
          </span>
          <h2 className="font-headline text-[22px] lg:text-[28px] font-semibold text-on-surface">
            {isVi
              ? 'Gửi Yêu cầu Báo giá (RFQ) & Đặt Mẫu Thử'
              : 'Submit Export RFQ & Sample Request'}
          </h2>
          <p className="font-body text-sm text-on-surface-muted leading-relaxed">
            {isVi
              ? 'Vui lòng cung cấp thông tin thị trường nhập khẩu và định dạng bao bì mong muốn để chúng tôi lập bảng tính giá FOB/CIF chính xác nhất.'
              : 'Share your destination market and preferred packaging format so our export engineers can prepare an itemized FOB/CIF quotation.'}
          </p>

          <div className="rounded-2xl bg-surface-container p-4 flex flex-col gap-3">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="w-4 h-4 text-tertiary shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span className="font-body text-sm text-on-surface">
                {isVi
                  ? 'Lô C-4, KCN Long Hậu, Cần Giuộc, Long An'
                  : 'Lot C-4, Long Hau IP, Can Giuoc, Long An, Vietnam'}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail
                className="w-4 h-4 text-tertiary shrink-0"
                aria-hidden="true"
              />
              <a
                href="mailto:export@viettropix-oem.vn"
                className="font-body text-sm text-on-surface hover:underline"
              >
                export@viettropix-oem.vn
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone
                className="w-4 h-4 text-tertiary shrink-0"
                aria-hidden="true"
              />
              <span className="font-body text-sm text-on-surface tabular-nums">
                +84 28 3890 4512 (WhatsApp / WeChat)
              </span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="col-span-12 lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <label className="flex flex-col gap-1.5">
            <span className="font-body text-sm font-semibold text-on-surface">
              {isVi ? 'Họ và Tên / Chức vụ' : 'Full Name & Title'}
            </span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Minh Nguyen — Sourcing Manager"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface placeholder:text-on-surface-muted focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-sm font-semibold text-on-surface">
              {isVi ? 'Tên Công ty & Quốc gia' : 'Company Name & Country'}
            </span>
            <input
              type="text"
              required
              value={companyCountry}
              onChange={(e) => setCompanyCountry(e.target.value)}
              placeholder="Pacific Rim Foods (USA)"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface placeholder:text-on-surface-muted focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-sm font-semibold text-on-surface">
              {isVi ? 'Email Công việc' : 'Business Email'}
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="buyer@company.com"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface placeholder:text-on-surface-muted focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-body text-sm font-semibold text-on-surface">
              {isVi ? 'Điều kiện Giao hàng (Incoterms)' : 'Preferred Incoterms'}
            </span>
            <select
              value={incoterms}
              onChange={(e) => setIncoterms(e.target.value)}
              className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {incotermOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </label>

          <label className="md:col-span-2 flex flex-col gap-1.5">
            <span className="font-body text-sm font-semibold text-on-surface">
              {isVi
                ? 'Chi tiết Sản phẩm & Bao bì OEM cần báo giá'
                : 'Product & OEM Packaging Specifications'}
            </span>
            <textarea
              rows={3}
              value={specsNotes}
              onChange={(e) => setSpecsNotes(e.target.value)}
              placeholder={
                isVi
                  ? 'VD: 2,000 kg Xoài sấy dẻo không đường đóng túi Stand-up Pouch 150g + 500 kg Thanh long sấy thăng hoa...'
                  : 'e.g., 2,000 kg No-Added-Sugar Soft-Dried Mango in 150g Stand-up Pouches + 500 kg Freeze-Dried Red Dragon Fruit...'
              }
              className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 font-body text-sm text-on-surface placeholder:text-on-surface-muted focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          {errorMsg && (
            <div
              role="alert"
              className="md:col-span-2 rounded-xl border border-error/30 bg-error/10 text-error px-4 py-2.5 text-sm font-medium"
            >
              {errorMsg}
            </div>
          )}

          <div className="md:col-span-2 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-body text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              {isVi ? 'Gửi Hồ sơ Yêu cầu Báo giá' : 'Submit OEM Quote Request'}
            </button>
          </div>

          {rfqRef && (
            <div
              role="status"
              className="md:col-span-2 rounded-2xl bg-secondary-container text-on-secondary-container p-4 text-sm flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {isVi
                  ? `Yêu cầu báo giá OEM (${rfqRef}) đã được gửi thành công. Chuyên viên xuất khẩu sẽ liên hệ trong vòng 24 giờ.`
                  : `OEM quote request (${rfqRef}) submitted successfully. An export specialist will respond within 24 hours.`}
              </span>
            </div>
          )}
        </form>
      </section>

      {/* Session Submitted RFQs Summary (only visible when user submits RFQs) */}
      {recentSubmissions.length > 0 && (
        <section className="rounded-3xl border border-outline-variant bg-surface-container p-6 flex flex-col gap-3">
          <h3 className="font-headline text-base font-semibold text-on-surface">
            {isVi
              ? 'Hồ sơ RFQ đã gửi trong phiên làm việc'
              : 'Submitted RFQs in Current Session'}
          </h3>
          <div className="divide-y divide-outline-variant">
            {recentSubmissions.map((item) => (
              <div
                key={item.id}
                className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-secondary-dark tabular-nums">
                    {item.id}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-on-surface">
                    {item.company}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-on-surface-muted">{item.details}</span>
                </div>
                <span className="text-xs text-on-surface-muted tabular-nums shrink-0">
                  {item.submittedAt}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
