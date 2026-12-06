import { B2BProduct, Language } from '../types/oem';

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadProductSpecSheet(product: B2BProduct, lang: Language) {
  const title = product.detailTitle[lang];
  const rowsTech = product.technicalSpecs
    .map(
      (r) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #D4C5AB;color:#4F4632;">${r.label[lang]}</td><td style="padding:8px 12px;border-bottom:1px solid #D4C5AB;font-weight:600;color:#221B0A;">${r.value[lang]}</td></tr>`
    )
    .join('');

  const rowsPack = product.packagingSpecs
    .map(
      (r) =>
        `<tr><td style="padding:8px 12px;border-bottom:1px solid #D4C5AB;color:#4F4632;">${r.label[lang]}</td><td style="padding:8px 12px;border-bottom:1px solid #D4C5AB;font-weight:600;color:#221B0A;">${r.value[lang]}</td></tr>`
    )
    .join('');

  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <title>VietTropix OEM — ${title}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #221B0A; background: #FFF8E1; margin: 0; padding: 32px; }
    .sheet { max-width: 820px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D4C5AB; border-radius: 12px; padding: 32px; }
    .header { display: flex; justify-content: space-between; border-bottom: 2px solid #FFC107; padding-bottom: 16px; margin-bottom: 24px; }
    h1 { font-size: 22px; margin: 0 0 8px 0; }
    h2 { font-size: 16px; margin: 24px 0 8px 0; color: #3E6A00; }
    table { width: 100%; border-collapse: collapse; border: 1px solid #D4C5AB; }
    .meta { font-size: 13px; color: #4F4632; }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div>
        <div style="font-weight:700;font-size:18px;">VietTropix OEM — Export Technical Spec Sheet</div>
        <div class="meta">BRCGS Grade A • FDA & FSVP • ISO 22000 • HACCP • HALAL</div>
      </div>
      <div class="meta" style="text-align:right;">
        <div>HS Code: <strong>${product.hsCode}</strong></div>
        <div>MOQ: <strong>${product.moq}</strong> | Lead Time: <strong>${product.leadTime[lang]}</strong></div>
      </div>
    </div>
    <h1>${title}</h1>
    <p style="font-size:14px;line-height:1.6;color:#4F4632;">${product.detailDescription[lang]}</p>
    <h2>${lang === 'vi' ? 'Thông số Kỹ thuật (Product Specifications)' : 'Technical Specifications'}</h2>
    <table>${rowsTech}</table>
    <h2>${lang === 'vi' ? 'Quy cách Đóng gói & Xếp Container' : 'Packaging & Container Loading'}</h2>
    <table>${rowsPack}</table>
    <p class="meta" style="margin-top:24px;">
      VietTropix OEM Factory — Lot C-4, Long Hau Industrial Park, Long An, Vietnam<br/>
      Export Desk: export@viettropix-oem.vn | +84 28 3890 4512 | Loading Port: Cat Lai / Cai Mep
    </p>
  </div>
</body>
</html>`;

  triggerDownload(`VietTropix-Spec-${product.slug}.html`, html, 'text/html;charset=utf-8');
}

export function downloadCompanyProfile(lang: Language) {
  const isVi = lang === 'vi';
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <title>VietTropix OEM — Company Capability Profile</title>
  <style>
    body { font-family: Arial, sans-serif; color: #221B0A; background: #FFF8E1; margin: 0; padding: 32px; }
    .doc { max-width: 820px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D4C5AB; border-radius: 12px; padding: 32px; }
    h1 { font-size: 24px; margin: 0 0 8px 0; }
    h2 { font-size: 16px; margin: 24px 0 8px 0; color: #3E6A00; }
    .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-top: 12px; }
    .box { background: #F8F1DA; border: 1px solid #D4C5AB; border-radius: 8px; padding: 14px; }
    p, li { font-size: 14px; line-height: 1.6; color: #4F4632; }
  </style>
</head>
<body>
  <div class="doc">
    <div style="border-bottom:2px solid #FFC107;padding-bottom:14px;margin-bottom:20px;">
      <strong>VIETTROPIX OEM — DRIED FRUITS &amp; PRIVATE LABEL FACTORY</strong>
      <div style="font-size:13px;color:#4F4632;">Lot C-4, Long Hau Industrial Park, Can Giuoc, Long An, Vietnam</div>
    </div>
    <h1>${isVi ? 'Hồ sơ Năng lực Nhà máy (Factory Capability Profile)' : 'Factory Capability & Audit Profile'}</h1>
    <p>${
      isVi
        ? 'Nhà máy sản xuất & gia công trái cây sấy xuất khẩu (OEM/ODM) vận hành theo tiêu chuẩn phòng sạch khép kín 1 chiều, phục vụ các thương hiệu Healthy Snacks tại EU, Hoa Kỳ, Nhật Bản và Hàn Quốc.'
        : 'Export-grade dried fruit & snack OEM/ODM manufacturing facility operating a one-way closed cleanroom workflow for global retail brands across the EU, US, Japan, and South Korea.'
    }</p>
    <div class="grid">
      <div class="box"><strong>12,500 m²</strong><br/>${isVi ? 'Diện tích nhà xưởng phòng sạch' : 'Cleanroom Factory Area'}</div>
      <div class="box"><strong>450 ${isVi ? 'Tấn/tháng' : 'MT/month'}</strong><br/>${isVi ? '8 dây chuyền sấy thăng hoa, sấy dẻo & chân không' : '8 Freeze-Dried, Soft-Dried & Vacuum-Fried lines'}</div>
      <div class="box"><strong>1,800 ha</strong><br/>${isVi ? 'Vùng nguyên liệu VietGAP / GlobalGAP' : 'Contracted VietGAP / GlobalGAP Farms'}</div>
      <div class="box"><strong>98.5% OTIF</strong><br/>${isVi ? 'Kho lạnh dự trữ 3,000 tấn' : '3,000 MT Cold Storage Capacity'}</div>
    </div>
    <h2>${isVi ? 'Chứng nhận Quốc tế' : 'International Certifications'}</h2>
    <ul>
      <li><strong>BRCGS Food Safety (Grade A)</strong> — EU &amp; UK supermarket entry benchmark</li>
      <li><strong>FDA &amp; FSVP</strong> — US facility registration &amp; Foreign Supplier Verification Program ready</li>
      <li><strong>ISO 22000 · HACCP · HALAL</strong> — 100% inline X-Ray &amp; metal detection</li>
    </ul>
    <p style="margin-top:24px;">Contact: export@viettropix-oem.vn | +84 28 3890 4512 | Cat Lai / Cai Mep Port</p>
  </div>
</body>
</html>`;

  triggerDownload('VietTropix-OEM-Company-Profile.html', html, 'text/html;charset=utf-8');
}
