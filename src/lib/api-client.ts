import { createClient } from '@/lib/supabase/client';
import type { Keyword, Blog, Product, StoredPassword } from '@/types';

function getSupabase() {
  return createClient();
}

// 安全执行 Supabase 查询，构建期返回空数据，运行时报错
function safeDb() {
  const supabase = getSupabase();
  if (!supabase) {
    // 构建期返回一个桩对象，避免抛错
    const stubQuery = {
      select: () => Promise.resolve({ data: null, error: new Error('Supabase 未配置') }),
      insert: () => Promise.resolve({ data: null, error: new Error('Supabase 未配置') }),
      delete: () => Promise.resolve({ error: new Error('Supabase 未配置') }),
      update: () => Promise.resolve({ data: null, error: new Error('Supabase 未配置') }),
      eq: () => Promise.resolve({ data: null, error: new Error('Supabase 未配置') }),
      order: () => Promise.resolve({ data: null, error: new Error('Supabase 未配置') }),
      single: () => Promise.resolve({ data: null, error: new Error('Supabase 未配置') }),
    };
    return { from: () => stubQuery } as typeof supabase;
  }
  return supabase;
}

// ==================== Auth ====================
export async function signIn(email: string, password: string) {
  const supabase = getSupabase();
  if (!supabase) throw new Error('Supabase 未配置，请先设置环境变量');
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signUp(email: string, password: string) {
  const supabase = getSupabase();
  if (!supabase) throw new Error('Supabase 未配置，请先设置环境变量');
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const supabase = getSupabase();
  if (!supabase) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function getUser() {
  const supabase = getSupabase();
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

// ==================== Keywords ====================
export async function fetchKeywords(): Promise<Keyword[]> {
  const { data, error } = await safeDb()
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
  const { data, error } = await safeDb()
    .from('keywords')
    .insert(body)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteKeyword(id: string): Promise<void> {
  const { error } = await safeDb().from('keywords').delete().eq('id', id);
  if (error) throw error;
}

// ==================== Blogs ====================
export async function fetchBlogs(): Promise<Blog[]> {
  const { data, error } = await safeDb()
    .from('blogs')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function insertBlog(blog: Partial<Blog>): Promise<Blog> {
  const { data, error } = await safeDb()
    .from('blogs')
    .insert(blog)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ==================== Products ====================
export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await safeDb()
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function insertProduct(product: Partial<Product>): Promise<Product> {
  const { data, error } = await safeDb()
    .from('products')
    .insert(product)
    .select()
    .single();
  if (error) throw error;
  return data;
}

// ==================== Stored Passwords ====================
export async function fetchPasswords(): Promise<StoredPassword[]> {
  const { data, error } = await safeDb()
    .from('stored_passwords')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function addPassword(body: {
  site_name: string;
  site_url?: string;
  username: string;
  encrypted_password: string;
  notes?: string;
}): Promise<StoredPassword> {
  const { data, error } = await safeDb()
    .from('stored_passwords')
    .insert(body)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deletePassword(id: string): Promise<void> {
  const { error } = await safeDb().from('stored_passwords').delete().eq('id', id);
  if (error) throw error;
}
