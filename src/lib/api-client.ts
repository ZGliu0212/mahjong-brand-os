import { createClient } from '@/lib/supabase/client';
import type { Keyword, Blog, Product } from '@/types';

function getSupabase() {
  return createClient();
}

// ==================== Keywords ====================
export async function fetchKeywords(): Promise<Keyword[]> {
  const { data, error } = await getSupabase()
    .from('keywords')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function addKeyword(body: {
  keyword: string;
  volume?: number;
  difficulty?: number;
  intent?: string;
  priority?: string;
  notes?: string;
}): Promise<Keyword> {
  const { data, error } = await getSupabase()
    .from('keywords')
    .insert(body)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteKeyword(id: string): Promise<void> {
  const { error } = await getSupabase().from('keywords').delete().eq('id', id);
  if (error) throw error;
}

// ==================== Blogs ====================
export async function fetchBlogs(): Promise<Blog[]> {
  const { data, error } = await getSupabase()
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function insertBlog(blog: Partial<Blog>): Promise<Blog> {
  const { data, error } = await getSupabase()
    .from('blogs')
    .insert(blog)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ==================== Products ====================
export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await getSupabase()
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function insertProduct(product: Partial<Product>): Promise<Product> {
  const { data, error } = await getSupabase()
    .from('products')
    .insert(product)
    .select()
    .single();
  if (error) throw error;
  return data;
}