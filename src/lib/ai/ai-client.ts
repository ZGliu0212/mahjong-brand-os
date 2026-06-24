import OpenAI from 'openai';

let client: OpenAI | null = null;

function getClient(): OpenAI {
  if (client) return client;

  const apiKey = process.env.NEXT_PUBLIC_DEEPSEEK_API_KEY;
  if (!apiKey || apiKey === 'your_deepseek_api_key') {
    throw new Error('DeepSeek API Key must be configured in .env.local');
  }

  client = new OpenAI({
    baseURL: 'https://api.deepseek.com',
    apiKey,
    dangerouslyAllowBrowser: true,
  });
  return client;
}

export async function generateWithAI(prompt: string): Promise<string> {
  const response = await getClient().chat.completions.create({
    model: 'deepseek-chat',
    max_tokens: 4096,
    messages: [{ role: 'user', content: prompt }],
  });

  return response.choices[0].message.content ?? '';
}