
export interface Factory {
  id: string;
  name: string;
  country: string;
  city: string;
  whatsapp: string;
  description: string;
  tags: string[];
  verified: boolean;
  patent_owner: boolean;
  video_url: string;
  created_at: string;
}

export interface Product {
  id: string;
  factory_id: string;
  name: string;
  category: string;
  price_range: string;
  moq: string;
  images: string[];
  specs: Record<string, string>;
  patent_files: string[];
  is_panwei: boolean;
  created_at: string;
  factory?: Factory; // Populated in joins
}

export interface Lead {
  id: string;
  name: string;
  country: string;
  whatsapp: string;
  email?: string;
  product_id?: string;
  quantity?: string;
  budget?: string;
  message: string;
  created_at: string;
  product_name?: string; // Joined field
}
