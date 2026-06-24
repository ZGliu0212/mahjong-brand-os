import OpenAI from 'openai';

let client: OpenAI | null = null;

function getClient(): OpenAI {
  if (client) return client;

  const apiKey = process.env.DEEPSEEK_API_KEY || process.env.NEXT_PUBLIC_DEEPSEEK_API_KEY;

  // 构建期不初始化 — 真正的调用只发生在浏览器端用户点击后
  if (typeof window === 'undefined') {
    return null as any;
  }

  if (!apiKey || apiKey === 'your_deepseek_api_key') {
    throw new Error(
      'DeepSeek API Key 未配置。请在部署平台的环境变量或 .env.local 中设置 DEEPSEEK_API_KEY'
    );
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
    throw new Error('AI 功能不可用：构建环境中未配置 API Key');
  }

  const response = await c.chat.completions.create({
    model: 'deepseek-chat',
    max_tokens: 4096,
    messages: [{ role: 'user', content: prompt }],
  });

  return response.choices[0].message.content ?? '';
}
