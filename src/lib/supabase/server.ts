import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createClient() {
  // 静态导出模式下（output: 'export'）没有请求上下文，cookies() 会抛错
  // 此时返回 null，让调用方处理
  let cookieStore;
  try {
    cookieStore = await cookies();
  } catch {
    // 构建期或静态导出模式下静默跳过
    return null;
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key || url === 'your_supabase_project_url') {
    return null;
  }

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Server Component 中无法 set cookies，忽略
        }
      },
    },
  });
}
