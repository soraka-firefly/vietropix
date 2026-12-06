import { B2BProduct } from '../types/oem';

export const ASSETS = {
  heroPackaging: '/src/assets/images/hero_oem_packaging_1796599162234.jpg',
  freezeDried: '/src/assets/images/freeze_dried_fruit_1796599162049.jpg',
  softDriedMango: '/src/assets/images/soft_dried_mango_1796599163059.jpg',
  vacuumFriedChips: '/src/assets/images/vacuum_fried_chips_1796599163306.jpg',
  oemPouchCollection: '/src/assets/images/oem_pouch_collection_1796599163700.jpg',
  factoryProductionLine: '/src/assets/images/factory_production_line_1796599164729.jpg',
} as const;

export const TECH_LABELS: Record<
  'soft' | 'freeze' | 'vacuum',
  { vi: string; en: string; short: string }
> = {
  soft: {
    vi: 'Sấy Dẻo (Soft-Dried)',
    en: 'Soft-Dried',
    short: 'Soft-Dried',
  },
  freeze: {
    vi: 'Sấy Thăng Hoa (Freeze-Dried)',
    en: 'Freeze-Dried',
    short: 'Freeze-Dried',
  },
  vacuum: {
    vi: 'Sấy Chân Không (Vacuum-Fried)',
    en: 'Vacuum-Fried',
    short: 'Vacuum-Fried',
  },
};

export const B2B_PRODUCTS: B2BProduct[] = [
  {
    slug: 'xoai-cat-chu-say-deo',
    tech: 'soft',
    hsCode: '0804.50.20',
    moq: '500 kg',
    leadTime: { vi: '14 – 21 ngày', en: '14 – 21 days' },
    shelfLife: { vi: '12 tháng', en: '12 mo' },
    image: ASSETS.softDriedMango,
    imageAlt: {
      vi: 'Xoài Cát Chu Sấy Dẻo xuất khẩu chuẩn B2B',
      en: 'Export-grade Soft-Dried Cat Chu Mango slices',
    },
    name: {
      vi: 'Xoài Cát Chu Sấy Dẻo',
      en: 'Soft-Dried Cat Chu Mango',
    },
    detailTitle: {
      vi: 'Xoài Cát Chu Sấy Dẻo Xuất khẩu (OEM / Bulk)',
      en: 'Export Soft-Dried Cat Chu Mango (OEM / Bulk)',
    },
    catalogSummary: {
      vi: 'Độ ẩm 15–18%, lát cắt 4–6mm đồng đều, đóng gói Stand-up Pouch 100g/250g hoặc Bulk 10kg.',
      en: '15–18% moisture, uniform 4–6mm slices, packed in 100g/250g Stand-up Pouches or 10kg Bulk cartons.',
    },
    detailDescription: {
      vi: 'Chế biến từ xoài Cát Chu chín tự nhiên vùng Đồng Tháp, sấy đối lưu nhiệt thấp bảo toàn màu vàng cam và độ dẻo mịn. Đạt chuẩn xuất khẩu EU, Mỹ, Nhật Bản.',
      en: 'Processed from ripe Dong Thap Cat Chu mangoes using low-temperature convection drying to preserve golden-amber color and chewy texture. EU, US & Japan export compliant.',
    },
    highlights: [
      { vi: 'Soft-Dried Technology', en: 'Soft-Dried Technology' },
      { vi: '100% No Added Sugar Option', en: '100% No Added Sugar Option' },
    ],
    technicalSpecs: [
      {
        label: { vi: 'Nguyên liệu', en: 'Raw Material' },
        value: { vi: 'Xoài Cát Chu (95–100%)', en: 'Cat Chu Mango (95–100%)' },
      },
      {
        label: { vi: 'Độ ẩm (Moisture)', en: 'Moisture Content' },
        value: { vi: '15.0% – 18.0%', en: '15.0% – 18.0%' },
        tabular: true,
      },
      {
        label: { vi: 'Độ ngọt (Brix)', en: 'Sweetness (Brix)' },
        value: {
          vi: '62 – 68 Brix (tùy chọn không đường)',
          en: '62 – 68 Brix (No Added Sugar option)',
        },
        tabular: true,
      },
      {
        label: { vi: 'Chất bảo quản (SO2)', en: 'Preservatives (SO2)' },
        value: { vi: '0 ppm (Không sử dụng SO2)', en: '0 ppm (SO2-Free)' },
      },
      {
        label: { vi: 'Hạn sử dụng (Shelf life)', en: 'Shelf Life' },
        value: { vi: '12 tháng (18–25°C, khô ráo)', en: '12 months (18–25°C, dry)' },
        tabular: true,
      },
    ],
    packagingSpecs: [
      {
        label: { vi: 'OEM Retail Pouch', en: 'OEM Retail Pouch' },
        value: {
          vi: '100g / 250g / 500g (20–40 túi/thùng)',
          en: '100g / 250g / 500g (20–40 pouches/ctn)',
        },
        tabular: true,
      },
      {
        label: { vi: 'Bulk Export Carton', en: 'Bulk Export Carton' },
        value: { vi: '2 túi PE 5kg / thùng 10kg', en: '2 × 5kg PE bags / 10kg carton' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 20ft', en: '20ft Container Load' },
        value: { vi: '1,200 thùng (12 tấn Net)', en: '1,200 cartons (12 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 40ft', en: '40ft Container Load' },
        value: { vi: '2,400 thùng (24 tấn Net)', en: '2,400 cartons (24 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Điều kiện Giao hàng', en: 'Incoterms & Payment' },
        value: { vi: 'FOB Cát Lái / CIF (T/T, L/C)', en: 'FOB Cat Lai / CIF (T/T, L/C)' },
      },
    ],
    packagingOptions: [
      { vi: 'OEM Stand-up Pouch (100g / 250g)', en: 'OEM Stand-up Pouch (100g / 250g)' },
      { vi: 'OEM Kraft Window Bag (150g / 500g)', en: 'OEM Kraft Window Bag (150g / 500g)' },
      { vi: 'Bulk 10kg PE Vacuum + Carton', en: 'Bulk 10kg PE Vacuum + Carton' },
    ],
  },
  {
    slug: 'thanh-long-do-say-thang-hoa',
    tech: 'freeze',
    hsCode: '0810.90.92',
    moq: '200 kg',
    leadTime: { vi: '18 – 25 ngày', en: '18 – 25 days' },
    shelfLife: { vi: '24 tháng', en: '24 mo' },
    image: ASSETS.freezeDried,
    imageAlt: {
      vi: 'Thanh Long Ruột Đỏ Sấy Thăng Hoa xuất khẩu',
      en: 'Freeze-Dried Red Dragon Fruit cubes and slices',
    },
    name: {
      vi: 'Thanh Long Ruột Đỏ Sấy Thăng Hoa',
      en: 'Freeze-Dried Red Dragon Fruit',
    },
    detailTitle: {
      vi: 'Thanh Long Ruột Đỏ Sấy Thăng Hoa (FD Cubes / Slices)',
      en: 'Freeze-Dried Red Dragon Fruit (OEM / Bulk)',
    },
    catalogSummary: {
      vi: 'Cắt khối 10x10mm hoặc lát 5mm, độ ẩm ≤ 3.5%, giữ màu đỏ tự nhiên 100%, không chất bảo quản.',
      en: '10×10mm dice or 5mm slices, ≤ 3.5% moisture, 100% natural crimson color retained, zero preservatives.',
    },
    detailDescription: {
      vi: 'Thăng hoa ở -40°C trong buồng chân không từ thanh long ruột đỏ Bình Thuận & Long An, giữ nguyên cấu trúc tế bào giòn xốp và 98% hàm lượng betacyanin tự nhiên.',
      en: 'Sublimated at -40°C under high vacuum from Binh Thuan & Long An red dragon fruit, retaining crisp porous structure and 98% natural betacyanin antioxidants.',
    },
    highlights: [
      { vi: 'Freeze-Dried -40°C', en: 'Freeze-Dried -40°C' },
      { vi: '100% Pure Fruit · Clean Label', en: '100% Pure Fruit · Clean Label' },
    ],
    technicalSpecs: [
      {
        label: { vi: 'Nguyên liệu', en: 'Raw Material' },
        value: { vi: '100% Thanh long ruột đỏ', en: '100% Red Dragon Fruit' },
      },
      {
        label: { vi: 'Độ ẩm (Moisture)', en: 'Moisture Content' },
        value: { vi: '≤ 3.5%', en: '≤ 3.5%' },
        tabular: true,
      },
      {
        label: { vi: 'Kích thước cắt', en: 'Cut Size / Form' },
        value: { vi: 'Khối 10×10mm / Lát 5mm / Bột mịn', en: '10×10mm Cubes / 5mm Slices / Powder' },
        tabular: true,
      },
      {
        label: { vi: 'Chất bảo quản', en: 'Preservatives' },
        value: { vi: 'Không đường, không phụ gia', en: 'No Sugar, Zero Additives' },
      },
      {
        label: { vi: 'Hạn sử dụng (Shelf life)', en: 'Shelf Life' },
        value: { vi: '24 tháng (bao bì cản ẩm)', en: '24 months (moisture-barrier pack)' },
        tabular: true,
      },
    ],
    packagingSpecs: [
      {
        label: { vi: 'OEM Retail Pouch', en: 'OEM Retail Pouch' },
        value: { vi: '20g / 50g / 100g túi nhôm zipper', en: '20g / 50g / 100g foil-lined pouch' },
        tabular: true,
      },
      {
        label: { vi: 'Bulk Export Carton', en: 'Bulk Export Carton' },
        value: { vi: '2 túi nhôm 2.5kg / thùng 5kg', en: '2 × 2.5kg foil bags / 5kg carton' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 20ft', en: '20ft Container Load' },
        value: { vi: '950 thùng (4.75 tấn Net)', en: '950 cartons (4.75 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 40ft', en: '40ft Container Load' },
        value: { vi: '1,950 thùng (9.75 tấn Net)', en: '1,950 cartons (9.75 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Điều kiện Giao hàng', en: 'Incoterms & Payment' },
        value: { vi: 'FOB Cát Lái / Air Freight CIF', en: 'FOB Cat Lai / Air Freight CIF' },
      },
    ],
    packagingOptions: [
      { vi: 'OEM Foil Stand-up Pouch (25g / 50g)', en: 'OEM Foil Stand-up Pouch (25g / 50g)' },
      { vi: 'OEM PET Jar (40g / 80g)', en: 'OEM PET Jar (40g / 80g)' },
      { vi: 'Bulk 5kg Aluminum Foil Bag + Carton', en: 'Bulk 5kg Aluminum Foil Bag + Carton' },
    ],
  },
  {
    slug: 'mit-nghe-say-gion-chan-khong',
    tech: 'vacuum',
    hsCode: '0813.40.90',
    moq: '500 kg',
    leadTime: { vi: '14 – 21 ngày', en: '14 – 21 days' },
    shelfLife: { vi: '12 tháng', en: '12 mo' },
    image: ASSETS.vacuumFriedChips,
    imageAlt: {
      vi: 'Mít Nghệ Sấy Giòn Chân Không xuất khẩu',
      en: 'Vacuum-Fried Jackfruit Chips',
    },
    name: {
      vi: 'Mít Nghệ Sấy Giòn Chân Không',
      en: 'Vacuum-Fried Jackfruit Chips',
    },
    detailTitle: {
      vi: 'Mít Nghệ Sấy Giòn Chân Không (Vacuum-Fried Chips)',
      en: 'Export Vacuum-Fried Jackfruit Chips (OEM / Bulk)',
    },
    catalogSummary: {
      vi: 'Độ ẩm ≤ 4.5%, tách dầu ly tâm bằng dầu cám gạo tinh luyện, giòn xốp và giữ mùi thơm đặc trưng.',
      en: '≤ 4.5% moisture, centrifugally de-oiled with refined rice bran oil for clean crunch and natural aroma.',
    },
    detailDescription: {
      vi: 'Mít nghệ chín cây vùng Tiền Giang được chiên chân không dưới áp suất âm ở 85–95°C và tách dầu ly tâm kép, đảm bảo hàm lượng dầu dưới 12% và độ giòn rụm suốt 12 tháng.',
      en: 'Tien Giang ripe yellow jackfruit vacuum-fried at 85–95°C with dual centrifugal de-oiling, maintaining under 12% residual oil and crisp bite for 12 months.',
    },
    highlights: [
      { vi: 'Vacuum-Fried <12% Oil', en: 'Vacuum-Fried <12% Oil' },
      { vi: 'Nitrogen Flushed Option', en: 'Nitrogen Flushed Option' },
    ],
    technicalSpecs: [
      {
        label: { vi: 'Nguyên liệu', en: 'Raw Material' },
        value: { vi: 'Mít nghệ tươi (92%) & Dầu cám gạo', en: 'Fresh Jackfruit (92%) & Rice Bran Oil' },
      },
      {
        label: { vi: 'Độ ẩm (Moisture)', en: 'Moisture Content' },
        value: { vi: '≤ 4.5%', en: '≤ 4.5%' },
        tabular: true,
      },
      {
        label: { vi: 'Hàm lượng dầu còn lại', en: 'Residual Oil Content' },
        value: { vi: '8% – 12% (Tách dầu ly tâm)', en: '8% – 12% (Centrifugal De-oiled)' },
        tabular: true,
      },
      {
        label: { vi: 'Chất bảo quản', en: 'Preservatives' },
        value: { vi: 'Không chất tạo màu / bảo quản', en: 'No Artificial Colors or Preservatives' },
      },
      {
        label: { vi: 'Hạn sử dụng (Shelf life)', en: 'Shelf Life' },
        value: { vi: '12 tháng (Bơm nitơ giữ giòn)', en: '12 months (N2-flushed pack)' },
        tabular: true,
      },
    ],
    packagingSpecs: [
      {
        label: { vi: 'OEM Retail Pouch', en: 'OEM Retail Pouch' },
        value: { vi: '50g / 100g / 200g (24 túi/thùng)', en: '50g / 100g / 200g (24 pouches/ctn)' },
        tabular: true,
      },
      {
        label: { vi: 'Bulk Export Carton', en: 'Bulk Export Carton' },
        value: { vi: '2 túi nhôm 2.5kg / thùng 5kg', en: '2 × 2.5kg foil bags / 5kg carton' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 20ft', en: '20ft Container Load' },
        value: { vi: '1,100 thùng (5.5 tấn Net)', en: '1,100 cartons (5.5 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 40ft', en: '40ft Container Load' },
        value: { vi: '2,300 thùng (11.5 tấn Net)', en: '2,300 cartons (11.5 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Điều kiện Giao hàng', en: 'Incoterms & Payment' },
        value: { vi: 'FOB Cát Lái / CIF (T/T, L/C)', en: 'FOB Cat Lai / CIF (T/T, L/C)' },
      },
    ],
    packagingOptions: [
      { vi: 'OEM Nitrogen-Flushed Pouch (50g / 100g)', en: 'OEM Nitrogen-Flushed Pouch (50g / 100g)' },
      { vi: 'OEM Matte Stand-up Pouch (200g)', en: 'OEM Matte Stand-up Pouch (200g)' },
      { vi: 'Bulk 5kg Foil Bag + Master Carton', en: 'Bulk 5kg Foil Bag + Master Carton' },
    ],
  },
  {
    slug: 'dua-md2-say-deo',
    tech: 'soft',
    hsCode: '0804.30.00',
    moq: '500 kg',
    leadTime: { vi: '14 – 21 ngày', en: '14 – 21 days' },
    shelfLife: { vi: '12 tháng', en: '12 mo' },
    image: ASSETS.heroPackaging,
    imageAlt: {
      vi: 'Thơm MD2 Khoanh Sấy Dẻo xuất khẩu',
      en: 'Soft-Dried MD2 Pineapple Rings',
    },
    name: {
      vi: 'Dứa / Thơm MD2 Khoanh Sấy Dẻo',
      en: 'Soft-Dried MD2 Pineapple Rings',
    },
    detailTitle: {
      vi: 'Dứa / Thơm MD2 Khoanh Sấy Dẻo (No Added Sugar)',
      en: 'Soft-Dried MD2 Pineapple Rings (OEM / Bulk)',
    },
    catalogSummary: {
      vi: 'Cắt khoanh tròn hoặc bán nguyệt, không SO2, độ ngọt tự nhiên 14–16 Brix, phù hợp thị trường EU/US.',
      en: 'Full rings or half-moon cuts, SO2-free, natural 14–16 raw Brix sweetness ideal for EU/US retail.',
    },
    detailDescription: {
      vi: 'Chọn lọc từ giống dứa MD2 vàng tươi ít xơ, vị chua ngọt cân bằng tự nhiên, sấy dẻo không tẩm đường và không chất tẩy trắng SO2.',
      en: 'Crafted from low-fiber golden MD2 pineapples with naturally balanced sweet-tart profile, dried without added cane sugar or sulfites.',
    },
    highlights: [
      { vi: 'Soft-Dried MD2 Rings', en: 'Soft-Dried MD2 Rings' },
      { vi: 'Sulfite-Free · EU/US Ready', en: 'Sulfite-Free · EU/US Ready' },
    ],
    technicalSpecs: [
      {
        label: { vi: 'Nguyên liệu', en: 'Raw Material' },
        value: { vi: '100% Dứa MD2 tươi (Long An)', en: '100% Fresh MD2 Pineapple (Long An)' },
      },
      {
        label: { vi: 'Độ ẩm (Moisture)', en: 'Moisture Content' },
        value: { vi: '14.0% – 17.0%', en: '14.0% – 17.0%' },
        tabular: true,
      },
      {
        label: { vi: 'Quy cách lát cắt', en: 'Cut Format' },
        value: { vi: 'Khoanh tròn Ø 70–85mm / Bán nguyệt', en: 'Full Rings Ø 70–85mm / Tidbits' },
        tabular: true,
      },
      {
        label: { vi: 'Chất bảo quản (SO2)', en: 'Preservatives (SO2)' },
        value: { vi: '0 ppm (Không SO2)', en: '0 ppm (SO2-Free)' },
      },
      {
        label: { vi: 'Hạn sử dụng (Shelf life)', en: 'Shelf Life' },
        value: { vi: '12 tháng (nhiệt độ mát 18–25°C)', en: '12 months (cool dry 18–25°C)' },
        tabular: true,
      },
    ],
    packagingSpecs: [
      {
        label: { vi: 'OEM Retail Pouch', en: 'OEM Retail Pouch' },
        value: { vi: '100g / 200g / 400g (20 túi/thùng)', en: '100g / 200g / 400g (20 pouches/ctn)' },
        tabular: true,
      },
      {
        label: { vi: 'Bulk Export Carton', en: 'Bulk Export Carton' },
        value: { vi: '2 túi PE 5kg / thùng 10kg', en: '2 × 5kg PE bags / 10kg carton' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 20ft', en: '20ft Container Load' },
        value: { vi: '1,200 thùng (12 tấn Net)', en: '1,200 cartons (12 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 40ft', en: '40ft Container Load' },
        value: { vi: '2,400 thùng (24 tấn Net)', en: '2,400 cartons (24 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Điều kiện Giao hàng', en: 'Incoterms & Payment' },
        value: { vi: 'FOB Cát Lái / CIF (T/T, L/C)', en: 'FOB Cat Lai / CIF (T/T, L/C)' },
      },
    ],
    packagingOptions: [
      { vi: 'OEM Stand-up Pouch (100g / 200g)', en: 'OEM Stand-up Pouch (100g / 200g)' },
      { vi: 'OEM Kraft Window Bag (250g)', en: 'OEM Kraft Window Bag (250g)' },
      { vi: 'Bulk 10kg PE Vacuum + Carton', en: 'Bulk 10kg PE Vacuum + Carton' },
    ],
  },
  {
    slug: 'dau-tay-lat-say-thang-hoa',
    tech: 'freeze',
    hsCode: '0813.40.20',
    moq: '200 kg',
    leadTime: { vi: '18 – 25 ngày', en: '18 – 25 days' },
    shelfLife: { vi: '24 tháng', en: '24 mo' },
    image: ASSETS.freezeDried,
    imageAlt: {
      vi: 'Dâu Tây Đà Lạt Sấy Thăng Hoa',
      en: 'Freeze-Dried Da Lat Strawberry Slices',
    },
    name: {
      vi: 'Dâu Tây Lát Sấy Thăng Hoa (FD)',
      en: 'Freeze-Dried Strawberry Slices',
    },
    detailTitle: {
      vi: 'Dâu Tây Lát Sấy Thăng Hoa (FD Cereal & Snack Grade)',
      en: 'Freeze-Dried Strawberry Slices (OEM / Bulk Ingredient)',
    },
    catalogSummary: {
      vi: 'Lát 4mm hoặc nguyên trái, chuyên dùng cho ngũ cốc Granola, sữa chua khô và snack trẻ em.',
      en: '4mm slices or whole berries tailored for Granola cereal blends, yogurt bites, and kids snacks.',
    },
    detailDescription: {
      vi: 'Dâu tây giống Nhật thu hoạch tại Đà Lạt, cấp đông nhanh IQF và sấy thăng hoa chuẩn xuất khẩu Nhật Bản & Hàn Quốc, giữ vị chua thanh và hương thơm tự nhiên.',
      en: 'Da Lat greenhouse strawberries IQF frozen and sublimated to Japanese and Korean food-safety standards, delivering crisp tang and intense natural aroma.',
    },
    highlights: [
      { vi: 'Freeze-Dried 4mm / Whole', en: 'Freeze-Dried 4mm / Whole' },
      { vi: 'Granola & Snack Grade', en: 'Granola & Snack Grade' },
    ],
    technicalSpecs: [
      {
        label: { vi: 'Nguyên liệu', en: 'Raw Material' },
        value: { vi: '100% Dâu tây Đà Lạt (IQF Grade A)', en: '100% Da Lat Strawberry (IQF Grade A)' },
      },
      {
        label: { vi: 'Độ ẩm (Moisture)', en: 'Moisture Content' },
        value: { vi: '≤ 3.0%', en: '≤ 3.0%' },
        tabular: true,
      },
      {
        label: { vi: 'Độ dày lát cắt', en: 'Slice Thickness' },
        value: { vi: '4mm – 5mm (hoặc nguyên trái 15–25mm)', en: '4mm – 5mm (or Whole 15–25mm)' },
        tabular: true,
      },
      {
        label: { vi: 'Vi sinh & Kim loại nặng', en: 'Microbiology & Metal' },
        value: { vi: 'Đạt chuẩn BRCGS / X-Ray 100%', en: 'BRCGS Compliant · 100% X-Ray Checked' },
      },
      {
        label: { vi: 'Hạn sử dụng (Shelf life)', en: 'Shelf Life' },
        value: { vi: '24 tháng (túi nhôm 3 lớp)', en: '24 months (3-ply foil barrier)' },
        tabular: true,
      },
    ],
    packagingSpecs: [
      {
        label: { vi: 'OEM Retail Pouch', en: 'OEM Retail Pouch' },
        value: { vi: '15g / 30g / 60g túi nhôm đứng', en: '15g / 30g / 60g foil stand-up pouch' },
        tabular: true,
      },
      {
        label: { vi: 'Bulk Export Carton', en: 'Bulk Export Carton' },
        value: { vi: '2 túi nhôm 1.5kg / thùng 3kg', en: '2 × 1.5kg foil bags / 3kg carton' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 20ft', en: '20ft Container Load' },
        value: { vi: '1,000 thùng (3.0 tấn Net)', en: '1,000 cartons (3.0 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 40ft', en: '40ft Container Load' },
        value: { vi: '2,100 thùng (6.3 tấn Net)', en: '2,100 cartons (6.3 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Điều kiện Giao hàng', en: 'Incoterms & Payment' },
        value: { vi: 'FOB Cát Lái / Air Express CIF', en: 'FOB Cat Lai / Air Express CIF' },
      },
    ],
    packagingOptions: [
      { vi: 'OEM Foil Zipper Pouch (20g / 50g)', en: 'OEM Foil Zipper Pouch (20g / 50g)' },
      { vi: 'OEM Canister / PET Jar (40g)', en: 'OEM Canister / PET Jar (40g)' },
      { vi: 'Bulk 3kg Foil Bag + Carton (Granola)', en: 'Bulk 3kg Foil Bag + Carton (Granola)' },
    ],
  },
  {
    slug: 'rau-cu-thap-cam-say-gion',
    tech: 'vacuum',
    hsCode: '2005.99.90',
    moq: '500 kg',
    leadTime: { vi: '14 – 21 ngày', en: '14 – 21 days' },
    shelfLife: { vi: '15 tháng', en: '15 mo' },
    image: ASSETS.vacuumFriedChips,
    imageAlt: {
      vi: 'Rau củ Thập cẩm Sấy Chân Không',
      en: 'Vacuum-Fried Mixed Root & Vegetable Chips',
    },
    name: {
      vi: 'Rau Củ Thập Cẩm Sấy Giòn (Mix Chips)',
      en: 'Vacuum-Fried Mixed Root Chips',
    },
    detailTitle: {
      vi: 'Rau Củ Thập Cẩm Sấy Giòn Chân Không (OEM Mix Chips)',
      en: 'Vacuum-Fried Mixed Vegetable & Root Chips (OEM / Bulk)',
    },
    catalogSummary: {
      vi: 'Phối trộn khoai lang vàng, khoai lang tím, chuối, đậu bắp và cà rốt. Đóng gói nitơ giữ giòn.',
      en: 'Custom blend of yellow & purple sweet potato, banana, okra, and carrot. Nitrogen-flushed for crunch.',
    },
    detailDescription: {
      vi: 'Tùy chỉnh tỷ lệ phối trộn 5–7 loại nông sản theo thị hiếu từng thị trường, gia vị muối biển tự nhiên hoặc nguyên vị không muối, đóng gói nitơ giữ giòn 15 tháng.',
      en: 'Customizable 5-to-7 root and fruit blend ratios per market preference, available plain or lightly sea-salted, nitrogen-flushed for 15-month shelf stability.',
    },
    highlights: [
      { vi: 'Custom Blend Ratios', en: 'Custom Blend Ratios' },
      { vi: 'Sea Salt or Unsalted OEM', en: 'Sea Salt or Unsalted OEM' },
    ],
    technicalSpecs: [
      {
        label: { vi: 'Thành phần phối trộn', en: 'Blend Composition' },
        value: {
          vi: 'Khoai lang tím/vàng, Chuối, Mít, Cà rốt, Đậu bắp',
          en: 'Purple/Yellow Sweet Potato, Banana, Jackfruit, Carrot, Okra',
        },
      },
      {
        label: { vi: 'Độ ẩm (Moisture)', en: 'Moisture Content' },
        value: { vi: '≤ 4.0%', en: '≤ 4.0%' },
        tabular: true,
      },
      {
        label: { vi: 'Hàm lượng dầu (Oil)', en: 'Oil Content' },
        value: { vi: '10% – 13% (Dầu thực vật không hydro hóa)', en: '10% – 13% (Non-hydrogenated Oil)' },
        tabular: true,
      },
      {
        label: { vi: 'Hương vị tùy chọn', en: 'Seasoning Options' },
        value: { vi: 'Nguyên vị / Muối biển / Phô mai / BBQ', en: 'Original / Sea Salt / Cheese / BBQ' },
      },
      {
        label: { vi: 'Hạn sử dụng (Shelf life)', en: 'Shelf Life' },
        value: { vi: '15 tháng (N2-flushed)', en: '15 months (N2-flushed)' },
        tabular: true,
      },
    ],
    packagingSpecs: [
      {
        label: { vi: 'OEM Retail Pouch', en: 'OEM Retail Pouch' },
        value: { vi: '80g / 150g / 300g (20 túi/thùng)', en: '80g / 150g / 300g (20 pouches/ctn)' },
        tabular: true,
      },
      {
        label: { vi: 'Bulk Export Carton', en: 'Bulk Export Carton' },
        value: { vi: '2 túi nhôm 2.5kg / thùng 5kg', en: '2 × 2.5kg foil bags / 5kg carton' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 20ft', en: '20ft Container Load' },
        value: { vi: '1,150 thùng (5.75 tấn Net)', en: '1,150 cartons (5.75 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Tải trọng Cont 40ft', en: '40ft Container Load' },
        value: { vi: '2,350 thùng (11.75 tấn Net)', en: '2,350 cartons (11.75 MT Net)' },
        tabular: true,
      },
      {
        label: { vi: 'Điều kiện Giao hàng', en: 'Incoterms & Payment' },
        value: { vi: 'FOB Cát Lái / CIF (T/T, L/C)', en: 'FOB Cat Lai / CIF (T/T, L/C)' },
      },
    ],
    packagingOptions: [
      { vi: 'OEM Stand-up Pouch (100g / 250g)', en: 'OEM Stand-up Pouch (100g / 250g)' },
      { vi: 'OEM Pillow Bag N2-Flushed (80g / 150g)', en: 'OEM Pillow Bag N2-Flushed (80g / 150g)' },
      { vi: 'Bulk 5kg Foil Bag + Carton', en: 'Bulk 5kg Foil Bag + Carton' },
    ],
  },
];
