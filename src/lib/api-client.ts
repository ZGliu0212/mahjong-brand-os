import { createClient } from '@/lib/supabase/client';
import type { Keyword, Blog, Product, StoredPassword } from '@/types';

function getSupabase() {
  return createClient();
}

// ==================== Auth ====================
export async function signIn(email: string, password: string) {
  const { data, error } = await getSupabase().auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
}

export async function signUp(email: string, password: string) {
  const { data, error } = await getSupabase().auth.signUp({ email, password });
  if (error) throw error;
  return data;
}

export async function signOut() {
  const { error } = await getSupabase().auth.signOut();
  if (error) throw error;
}

export async function getUser() {
  const { data: { user } } = await getSupabase().auth.getUser();
  return user;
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

// ==================== Stored Passwords ====================
export async function fetchPasswords(): Promise<StoredPassword[]> {
  const { data, error } = await getSupabase()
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
  const { data, error } = await getSupabase()
    .from('stored_passwords')
    .insert(body)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deletePassword(id: string): Promise<void> {
  const { error } = await getSupabase().from('stored_passwords').delete().eq('id', id);
  if (error) throw error;
}