'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Loader2, Copy, Check } from 'lucide-react';
import { generateWithAI } from '@/lib/ai/ai-client';
import { prompts } from '@/lib/ai/prompts';
import { insertBlog } from '@/lib/api-client';
import { ApiKeyPrompt } from '@/components/api-key-prompt';
import type { BlogGenerateResult } from '@/types';

export default function BlogGeneratePage() {
  const [keyword, setKeyword] = useState('');
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<BlogGenerateResult | null>(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!keyword.trim()) return;
    setGenerating(true);
    setError('');
    setResult(null);

    try {
      const raw = await generateWithAI(prompts.blogFull(keyword));
      const clean = raw.replace(/```json|```/g, '').trim();
      const data = JSON.parse(clean);

      const blog = await insertBlog({
        title: data.seo_title,
        slug: data.slug,
        seo_title: data.seo_title,
        seo_description: data.seo_description,
        content: data.content,
        faq_schema: data.faq,
        word_count: data.content.split(' ').length,
        status: 'draft',
      });

      setResult({
        seo_title: blog.seo_title || data.seo_title,
        seo_description: blog.seo_description || data.seo_description,
        slug: blog.slug || data.slug,
        outline: data.outline || [],
        content: blog.content || data.content,
        faq: blog.faq_schema || data.faq || [],
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate blog');
    } finally {
      setGenerating(false);
    }
  };

  const copyContent = () => {
    if (result) {
      navigator.clipboard.writeText(result.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">AI Blog Generator</h2>
        <p className="text-sm text-zinc-500 mt-1">Generate SEO-optimized blog posts powered by DeepSeek.</p>
      </div>

      <ApiKeyPrompt featureName="AI Blog Generator">
        {({ configured }) => (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Target Keyword</CardTitle>
                <CardDescription>Enter a keyword and DeepSeek will write a complete blog post for you.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-3">
                  <Input placeholder="e.g. wholesale american mahjong sets" value={keyword} onChange={(e) => setKeyword(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && configured && handleGenerate()} className="flex-1" />
                  <Button onClick={handleGenerate} disabled={generating || !keyword.trim() || !configured}>
                    {generating ? <><Loader2 className="h-4 w-4 mr-1 animate-spin" />Generating...</> : <><Sparkles className="h-4 w-4 mr-1" />Generate</>}
                  </Button>
                </div>
                {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
              </CardContent>
            </Card>

            {result && (
              <>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">SEO Preview</CardTitle>
                      <Button variant="outline" size="sm" onClick={copyContent}>
                        {copied ? <><Check className="h-4 w-4 mr-1" /> Copied</> : <><Copy className="h-4 w-4 mr-1" /> Copy Content</>}
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div><p className="text-xs font-medium text-zinc-500 uppercase">SEO Title</p><p className="text-sm text-blue-700">{result.seo_title}</p></div>
                    <div><p className="text-xs font-medium text-zinc-500 uppercase">SEO Description</p><p className="text-sm text-zinc-600">{result.seo_description}</p></div>
                    <div><p className="text-xs font-medium text-zinc-500 uppercase">Slug</p><code className="text-sm text-zinc-500">/{result.slug}</code></div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader><CardTitle className="text-base">Content</CardTitle></CardHeader>
                  <CardContent><div className="prose prose-sm max-w-none dark:prose-invert whitespace-pre-wrap">{result.content}</div></CardContent>
                </Card>

                {result.faq.length > 0 && (
                  <Card>
                    <CardHeader><CardTitle className="text-base">FAQ Schema</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      {result.faq.map((item, i) => (
                        <div key={i}><p className="text-sm font-medium">{item.question}</p><p className="text-sm text-zinc-600 mt-1">{item.answer}</p></div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </>
        )}
      </ApiKeyPrompt>
    </div>
  );
}
