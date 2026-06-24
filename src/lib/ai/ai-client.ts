import OpenAI from 'openai';

const LS_KEY = 'mahjong_os_deepseek_key';

let client: OpenAI | null = null;

// ==================== 运行时 API Key 管理 ====================

/** 获取当前配置的 API Key（localStorage → 环境变量） */
export function getApiKey(): string | null {
  // 1. 优先读取用户运行时输入的 key（localStorage）
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(LS_KEY);
    if (stored && stored !== 'your_deepseek_api_key') return stored;
  }
  // 2. 回退到环境变量（仅在 dev / 构建时可用，Netlify 上不设 NEXT_PUBLIC_ 前缀版）
  const envKey = process.env.DEEPSEEK_API_KEY || process.env.NEXT_PUBLIC_DEEPSEEK_API_KEY;
  if (envKey && envKey !== 'your_deepseek_api_key') return envKey;
  return null;
}

/** 用户运行时设置 API Key（存入 localStorage） */
export function setApiKey(key: string): void {
  localStorage.setItem(LS_KEY, key);
  // 清除已有 client，下次调用时重新用新 key 创建
  client = null;
}

/** 用户清除已保存的 API Key */
export function clearApiKey(): void {
  localStorage.removeItem(LS_KEY);
  client = null;
}

/** 检查是否已配置 API Key */
export function hasApiKey(): boolean {
  return getApiKey() !== null;
}

// ==================== AI 调用 ====================

function getClient(): OpenAI {
  if (client) return client;

  if (typeof window === 'undefined') {
    return null as any;
  }

  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('NEED_API_KEY');
  }

  client = new OpenAI({
    baseURL: 'https://api.deepseek.com',
    apiKey,
    dangerouslyAllowBrowser: true,
  });
  return client;
}

export async function generateWithAI(prompt: string): Promise<string> {
  const c = getClient();
  if (!c) {
    throw new Error('AI 功能不可用：当前环境不支持');
  }

  const response = await c.chat.completions.create({
    model: 'deepseek-chat',
    max_tokens: 4096,
    messages: [{ role: 'user', content: prompt }],
  });

  return response.choices[0].message.content ?? '';
}
