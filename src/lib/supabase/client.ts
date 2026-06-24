import { createBrowserClient } from '@supabase/ssr';

let client: ReturnType<typeof createBrowserClient> | null = null;

export function createClient() {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // 环境变量未配置时：构建阶段静默通过，运行时给出友好提示
  if (!url || !key || url === 'your_supabase_project_url') {
    // 构建期/SSR 不抛错 — 真正的数据库调用只在浏览器端 useEffect 中发生
    if (typeof window === 'undefined') {
      return null as any;
    }
    // 浏览器端运行时才提示用户
    throw new Error(
      'Supabase 未配置。请在部署平台的环境变量或 .env.local 中设置 NEXT_PUBLIC_SUPABASE_URL 和 NEXT_PUBLIC_SUPABASE_ANON_KEY'
    );
  }

  client = createBrowserClient(url, key);
  return client;
}

export async function getCurrentUser() {
  const supabase = createClient();
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

export async function signOut() {
  const supabase = createClient();
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function signInWithEmail(email: string, password: string) {
  const supabase = createClient();
  if (!supabase) return { data: null, error: new Error('Supabase 未配置') };
  return supabase.auth.signInWithPassword({ email, password });
}

export async function signUpWithEmail(email: string, password: string) {
  const supabase = createClient();
  if (!supabase) return { data: null, error: new Error('Supabase 未配置') };
  return supabase.auth.signUp({ email, password });
}
