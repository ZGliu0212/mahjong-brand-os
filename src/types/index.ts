// ==================== 关键词 ====================
export interface Keyword {
  id: string;
  keyword: string;
  volume: number | null;
  difficulty: number | null;
  intent: 'Informational' | 'Commercial' | 'Navigational' | 'Transactional' | null;
  priority: 'High' | 'Medium' | 'Low' | null;
  status: string;
  notes: string | null;
  created_at: string;
}

export type KeywordIntent = 'Informational' | 'Commercial' | 'Navigational' | 'Transactional';
export type KeywordPriority = 'High' | 'Medium' | 'Low';

// ==================== 博客 ====================
export interface Blog {
  id: string;
  title: string | null;
  slug: string | null;
  keyword_id: string | null;
  status: 'draft' | 'published' | 'archived';
  seo_title: string | null;
  seo_description: string | null;
  content: string | null;
  faq_schema: FAQItem[] | null;
  word_count: number | null;
  created_at: string;
  updated_at: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogGenerateResult {
  seo_title: string;
  seo_description: string;
  slug: string;
  outline: string[];
  content: string;
  faq: FAQItem[];
}

// ==================== 产品 ====================
export interface Product {
  id: string;
  name: string;
  collection: string | null;
  short_description: string | null;
  long_description: string | null;
  seo_title: string | null;
  seo_description: string | null;
  faq: FAQItem[] | null;
  status: string;
  created_at: string;
}

export interface ProductGenerateResult {
  short_description: string;
  long_description: string;
  seo_title: string;
  seo_description: string;
  faq: FAQItem[];
}

// ==================== 竞品 ====================
export interface Competitor {
  id: string;
  name: string;
  website: string | null;
  notes: string | null;
  blogs: unknown;
  products: unknown;
  faqs: unknown;
  collections: unknown;
  last_analyzed: string | null;
  created_at: string;
}

// ==================== Collection ====================
export interface Collection {
  id: string;
  name: string;
  story: string | null;
  color_palette: string[] | null;
  hero_copy: string | null;
  description: string | null;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
}

export interface CollectionGenerateResult {
  story: string;
  hero_copy: string;
  description: string;
  color_palette: string[];
  seo_title: string;
  seo_description: string;
}

// ==================== 加密存储密码 ====================
export interface StoredPassword {
  id: string;
  user_id: string;
  site_name: string;
  site_url: string | null;
  username: string;
  encrypted_password: string;
  notes: string | null;
  created_at: string;
}