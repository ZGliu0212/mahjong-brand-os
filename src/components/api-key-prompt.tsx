'use client';

import { useState } from 'react';
import { Key, Eye, EyeOff, Loader2, Check, ExternalLink } from 'lucide-react';
import { setApiKey, hasApiKey } from '@/lib/ai/ai-client';

interface ApiKeyPromptProps {
  /** AI 功能类型描述，例如 "AI Blog Generator" */
  featureName: string;
  /** 子组件 */
  children: (props: { configured: boolean }) => React.ReactNode;
}

/**
 * API Key 配置守卫组件。
 * 当用户未配置 DeepSeek API Key 时显示设置界面；
 * 已配置时渲染子组件。
 */
export function ApiKeyPrompt({ featureName, children }: ApiKeyPromptProps) {
  const [configured, setConfigured] = useState(hasApiKey());
  const [inputKey, setInputKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    const key = inputKey.trim();
    if (!key) return;
    setSaving(true);
    // 小额延时让 UI 反馈更自然
    setTimeout(() => {
      setApiKey(key);
      setConfigured(true);
      setSaving(false);
    }, 300);
  };

  // 已配置 → 直接渲染子组件
  if (configured) {
    return <>{children({ configured: true })}</>;
  }

  // 未配置 → 显示 Key 设置界面（作为 children 的一部分嵌入）
  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950">
        <div className="flex items-start gap-3">
          <Key className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
          <div className="space-y-3 flex-1">
            <div>
              <p className="text-sm font-medium text-amber-800 dark:text-amber-200">
                需要 DeepSeek API Key 才能使用 {featureName}
              </p>
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                你的 Key 仅存储在浏览器本地，不会上传到服务器。可在
                <a
                  href="https://platform.deepseek.com/api_keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 underline mx-1"
                >
                  platform.deepseek.com
                  <ExternalLink className="h-3 w-3" />
                </a>
                免费获取。
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 max-w-sm">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={inputKey}
                  onChange={(e) => setInputKey(e.target.value)}
                  placeholder="sk-..."
                  onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                  className="w-full h-9 rounded-md border border-amber-300 bg-white px-3 pr-9 text-sm placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-amber-900 dark:border-amber-700 dark:text-amber-100"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <button
                onClick={handleSave}
                disabled={!inputKey.trim() || saving}
                className="inline-flex items-center gap-1.5 h-9 rounded-md bg-amber-600 px-4 text-sm font-medium text-white hover:bg-amber-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Check className="h-4 w-4" />
                )}
                确认
              </button>
            </div>
          </div>
        </div>
      </div>
      {children({ configured: false })}
    </div>
  );
}
