import { FormEvent, useState } from 'react';
import {
  Award,
  CheckCircle2,
  FileDown,
  FileCheck,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { ASSETS } from '../data/products';
import { Language, RfqSubmission } from '../types/oem';
import { downloadCompanyProfile } from '../utils/downloads';
import { ResilientImage } from '../components/ResilientImage';

interface FactoryPageProps {
  lang: Language;
  onSubmitAudit: (submission: Omit<RfqSubmission, 'id' | 'submittedAt'>) => string;
}

export function FactoryPage({ lang, onSubmitAudit }: FactoryPageProps) {
  const isVi = lang === 'vi';
  const [showAuditForm, setShowAuditForm] = useState(false);
  const [auditCompany, setAuditCompany] = useState('');
  const [auditEmail, setAuditEmail] = useState('');
  const [auditDate, setAuditDate] = useState('');
  const [auditError, setAuditError] = useState('');
  const [auditConfirmedId, setAuditConfirmedId] = useState<string | null>(null);
  const [profileDownloaded, setProfileDownloaded] = useState(false);

  const handleAuditSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedCompany = auditCompany.trim();
    const trimmedEmail = auditEmail.trim();
    if (!trimmedCompany) {
      setAuditError(
        isVi ? 'Vui lòng nhập tên doanh nghiệp.' : 'Please enter your company name.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setAuditError(
        isVi ? 'Vui lòng nhập email hợp lệ.' : 'Please enter a valid business email.'
      );
      return;
    }
    if (!auditDate) {
      setAuditError(
        isVi ? 'Vui lòng chọn ngày dự kiến.' : 'Please select a preferred audit date.'
      );
      return;
    }

    setAuditError('');
    const refId = onSubmitAudit({
      source: 'virtual-audit',
      company: trimmedCompany,
      email: trimmedEmail,
      details: `Virtual Factory Audit · ${auditDate}`,
    });
    setAuditConfirmedId(refId);
    setAuditCompany('');
    setAuditEmail('');
    setAuditDate('');
  };

  const handleDownloadProfile = () => {
    downloadCompanyProfile(lang);
    setProfileDownloaded(true);
  };

  const scaleMetrics = [
    {
      value: '12,500 m²',
      label: isVi ? 'Diện tích Nhà xưởng' : 'Factory Area',
      detail: isVi
        ? 'Quy trình khép kín 1 chiều, kiểm soát nhiệt & ẩm'
        : 'One-way closed workflow with strict temperature & humidity control',
    },
    {
      value: isVi ? '450 Tấn' : '450 MT',
      label: isVi ? 'Công suất / Tháng' : 'Monthly Capacity',
      detail: isVi
        ? '8 dây chuyền sấy thăng hoa, sấy dẻo & chân không'
        : '8 freeze-drying, soft-drying & vacuum-frying production lines',
    },
    {
      value: '1,800 ha',
      label: isVi ? 'Vùng Nguyên liệu Liên kết' : 'Contracted Farms',
      detail: isVi
        ? 'Truy xuất nguồn gốc VietGAP / GlobalGAP'
        : 'Full farm-to-carton traceability under VietGAP / GlobalGAP',
    },
    {
      value: '98.5%',
      label: isVi ? 'Giao hàng Đúng hạn (OTIF)' : 'On-Time Delivery (OTIF)',
      detail: isVi
        ? 'Kho lạnh 3,000 tấn dự trữ nguyên liệu quanh năm'
        : '3,000 MT cold storage securing raw material supply year-round',
    },
  ];

  const certifications = [
    {
      icon: ShieldCheck,
      boxClass: 'bg-secondary-container text-on-secondary-container',
      title: 'BRCGS Food Safety (Grade A)',
      description: isVi
        ? 'Tiêu chuẩn toàn cầu bắt buộc để đưa hàng vào hệ thống siêu thị Châu Âu và Anh Quốc.'
        : 'Global benchmark required for European and UK supermarket retail entry.',
    },
    {
      icon: FileCheck,
      boxClass: 'bg-primary-container text-on-primary-container',
      title: isVi ? 'FDA & FSVP Hoa Kỳ' : 'US FDA & FSVP Ready',
      description: isVi
        ? 'Đăng ký mã số FDA hợp lệ, hỗ trợ hồ sơ kiểm soát nhà cung cấp nước ngoài (FSVP).'
        : 'Valid FDA facility registration with full Foreign Supplier Verification Program (FSVP) support.',
    },
    {
      icon: Award,
      boxClass: 'bg-tertiary-container text-on-tertiary-container',
      title: 'ISO 22000 · HACCP · HALAL',
      description: isVi
        ? 'Kiểm soát mối nguy sinh học, hóa học, kim loại bằng máy dò X-Ray và máy dò kim loại tự động.'
        : 'Hazard control backed by inline X-Ray and metal detection on every packaging line.',
    },
  ];

  return (
    <div className="max-w-7xl w-full mx-auto px-4 lg:px-8 py-6 lg:py-8 flex flex-col gap-6 lg:gap-8">
      {/* Factory Hero Banner */}
      <section className="grid grid-cols-12 gap-6 lg:gap-8 items-center rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 lg:p-8">
        <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
          <span className="font-body text-xs font-semibold text-secondary-dark tracking-wider">
            {isVi
              ? 'Hồ sơ năng lực nhà máy (Factory Audit Profile)'
              : 'Factory Capability & Audit Profile'}
          </span>
          <h1 className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] font-bold tracking-tight text-on-surface text-balance">
            {isVi
              ? 'Quy mô Công nghiệp & An toàn Thực phẩm Quốc tế'
              : 'Industrial Scale & International Food Safety'}
          </h1>
          <p className="font-body text-base text-on-surface-muted leading-relaxed">
            {isVi
              ? 'Vận hành theo tiêu chuẩn phòng sạch khép kín một chiều tại Khu Công nghiệp Long Hậu, đảm bảo nguồn cung ổn định quanh năm cho các chuỗi bán lẻ và nhà nhập khẩu toàn cầu.'
              : 'Operating a one-way closed cleanroom facility in Long Hau Industrial Park, ensuring year-round supply stability for global retail chains and importers.'}
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setShowAuditForm((prev) => !prev);
                setAuditConfirmedId(null);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-6 py-3 font-body text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <Video className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isVi
                  ? 'Đặt Lịch Virtual Factory Audit'
                  : 'Book Virtual Factory Audit'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadProfile}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface px-6 py-3 font-body text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary"
            >
              <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isVi ? 'Tải Company Profile' : 'Download Company Profile'}
              </span>
            </button>
          </div>
          {profileDownloaded && (
            <p className="font-body text-xs font-semibold text-secondary-dark">
              {isVi
                ? 'Đã tải hồ sơ năng lực nhà máy VietTropix OEM.'
                : 'VietTropix OEM Company Capability Profile downloaded.'}
            </p>
          )}
        </div>

        <div className="col-span-12 lg:col-span-6">
          <ResilientImage
            src={ASSETS.factoryProductionLine}
            alt={
              isVi
                ? 'Dây chuyền sản xuất trái cây sấy đạt chuẩn BRCGS tại nhà máy VietTropix'
                : 'BRCGS-certified dried fruit cleanroom production line at VietTropix'
            }
            className="w-full h-56 lg:h-80 object-cover rounded-2xl border border-outline-variant"
          />
        </div>
      </section>

      {/* Interactive Virtual Factory Audit Drawer */}
      {showAuditForm && (
        <section className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-6 lg:p-8 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-lg font-semibold text-on-surface">
                {isVi
                  ? 'Đăng ký Tham quan & Đánh giá Nhà máy Trực tuyến (Live Video Audit)'
                  : 'Schedule Live Video Factory Audit'}
              </h2>
              <p className="font-body text-sm text-on-surface-muted">
                {isVi
                  ? 'Kiểm tra trực tiếp dây chuyền sấy, phòng sạch đóng gói và hồ sơ QA/QC cùng Giám đốc Nhà máy.'
                  : 'Inspect drying lines, cleanroom packing rooms, and QA documentation live with our Plant Director.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAuditForm(false)}
              className="self-start sm:self-center text-xs font-semibold text-on-surface-muted hover:text-on-surface px-3 py-1.5 rounded-full border border-outline-variant"
            >
              {isVi ? 'Đóng' : 'Close'}
            </button>
          </div>

          <form
            onSubmit={handleAuditSubmit}
            noValidate
            className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-sm font-semibold text-on-surface">
                {isVi ? 'Tên Công ty' : 'Company Name'}
              </span>
              <input
                type="text"
                required
                value={auditCompany}
                onChange={(e) => setAuditCompany(e.target.value)}
                placeholder="Pacific Rim Foods"
                className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 text-sm text-on-surface focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="font-body text-sm font-semibold text-on-surface">
                {isVi ? 'Email Doanh nghiệp' : 'Business Email'}
              </span>
              <input
                type="email"
                required
                value={auditEmail}
                onChange={(e) => setAuditEmail(e.target.value)}
                placeholder="qa@company.com"
                className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 text-sm text-on-surface focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
            <div className="flex gap-3 items-end">
              <label className="flex flex-col gap-1.5 flex-1">
                <span className="font-body text-sm font-semibold text-on-surface">
                  {isVi ? 'Ngày đề xuất' : 'Preferred Date'}
                </span>
                <input
                  type="date"
                  required
                  value={auditDate}
                  onChange={(e) => setAuditDate(e.target.value)}
                  className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2.5 text-sm text-on-surface focus:border-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>
              <button
                type="submit"
                className="rounded-full bg-tertiary text-on-tertiary px-5 py-2.5 text-sm font-semibold whitespace-nowrap hover:bg-on-surface transition-colors"
              >
                {isVi ? 'Xác nhận' : 'Book Slot'}
              </button>
            </div>
          </form>

          {auditError && (
            <div
              role="alert"
              className="rounded-xl border border-error/30 bg-error/10 text-error px-4 py-2.5 text-sm font-medium"
            >
              {auditError}
            </div>
          )}

          {auditConfirmedId && (
            <div
              role="status"
              className="rounded-2xl bg-secondary-container text-on-secondary-container p-4 text-sm flex items-center gap-2.5"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>
                {isVi
                  ? `Đã ghi nhận lịch Virtual Audit (${auditConfirmedId}). Bộ phận QA sẽ gửi link Zoom/Teams trong 4 giờ làm việc.`
                  : `Virtual Audit request recorded (${auditConfirmedId}). Our QA team will send a calendar invite within 4 business hours.`}
              </span>
            </div>
          )}
        </section>
      )}

      {/* 4 Scale Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 items-stretch">
        {scaleMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-3xl border border-outline-variant bg-surface-container p-5 lg:p-6 flex flex-col gap-1.5 h-full"
          >
            <span className="font-headline text-2xl lg:text-[34px] lg:leading-[40px] font-bold text-on-surface tabular-nums">
              {metric.value}
            </span>
            <span className="font-body text-sm font-semibold text-on-surface">
              {metric.label}
            </span>
            <span className="font-body text-xs lg:text-sm text-on-surface-muted leading-relaxed">
              {metric.detail}
            </span>
          </div>
        ))}
      </section>

      {/* Certifications Grid */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-body text-xs font-semibold text-secondary-dark tracking-wider">
            {isVi
              ? 'Chứng nhận vệ sinh an toàn thực phẩm'
              : 'Food Safety & Export Certifications'}
          </span>
          <h2 className="font-headline text-[22px] lg:text-[28px] font-semibold text-on-surface">
            {isVi
              ? 'Hệ thống Chứng chỉ Quốc tế Đầy đủ cho Thông quan'
              : 'Full International Certifications for Customs Clearance'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {certifications.map((cert) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.title}
                className="rounded-3xl border border-outline-variant bg-surface-container-lowest p-5 lg:p-6 flex items-start gap-4 h-full"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${cert.boxClass}`}
                >
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-base lg:text-lg font-semibold text-on-surface">
                    {cert.title}
                  </h3>
                  <p className="font-body text-sm text-on-surface-muted leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
