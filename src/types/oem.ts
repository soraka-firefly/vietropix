export type Language = 'vi' | 'en';

export type PageRoute =
  | 'home'
  | 'catalog'
  | 'factory'
  | 'oem-packaging'
  | 'product-detail';

export type DryingTech = 'soft' | 'freeze' | 'vacuum';
export type CatalogFilter = 'all' | DryingTech;

export interface BilingualText {
  vi: string;
  en: string;
}

export interface ProductSpecRow {
  label: BilingualText;
  value: BilingualText;
  tabular?: boolean;
}

export interface B2BProduct {
  slug: string;
  tech: DryingTech;
  hsCode: string;
  moq: string;
  leadTime: BilingualText;
  shelfLife: BilingualText;
  image: string;
  imageAlt: BilingualText;
  name: BilingualText;
  detailTitle: BilingualText;
  catalogSummary: BilingualText;
  detailDescription: BilingualText;
  highlights: BilingualText[];
  technicalSpecs: ProductSpecRow[];
  packagingSpecs: ProductSpecRow[];
  packagingOptions: BilingualText[];
}

export interface RfqSubmission {
  id: string;
  submittedAt: string;
  source: 'product-rfq' | 'oem-contact' | 'virtual-audit';
  company: string;
  email: string;
  details: string;
}
