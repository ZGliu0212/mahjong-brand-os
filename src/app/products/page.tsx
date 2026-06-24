'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import { Sparkles, Loader2, Package } from 'lucide-react';
import { generateWithAI } from '@/lib/ai/ai-client';
import { prompts } from '@/lib/ai/prompts';
import { fetchProducts, insertProduct } from '@/lib/api-client';
import { ApiKeyPrompt } from '@/components/api-key-prompt';
import type { Product } from '@/types';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [newName, setNewName] = useState('');
  const [newCollection, setNewCollection] = useState('');
  const [generating, setGenerating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleGenerate = async () => {
    if (!newName.trim()) return;
    setGenerating(true);
    try {
      const raw = await generateWithAI(prompts.productDescription(newName, newCollection || ''));
      const clean = raw.replace(/```json|```/g, '').trim();
      const data = JSON.parse(clean);

      const product = await insertProduct({
        name: newName,
        collection: newCollection || null,
        short_description: data.short_description,
        long_description: data.long_description,
        seo_title: data.seo_title,
        seo_description: data.seo_description,
        faq: data.faq,
        status: 'active',
      });

      setProducts((prev) => [product, ...prev]);
      setNewName('');
      setNewCollection('');
    } catch (err) {
      console.error('Failed to generate product:', err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Products</h2>
        <p className="text-sm text-zinc-500 mt-1">Manage your products and auto-generate descriptions with AI.</p>
      </div>

      <ApiKeyPrompt featureName="AI Product Description Generator">
        {({ configured }) => (
          <>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Add Product</CardTitle>
                <CardDescription>Enter a product name and DeepSeek will generate SEO copy automatically.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  <Input placeholder="Product name..." value={newName} onChange={(e) => setNewName(e.target.value)} className="w-64" />
                  <Input placeholder="Collection (optional)" value={newCollection} onChange={(e) => setNewCollection(e.target.value)} className="w-48" />
                  <Button onClick={handleGenerate} disabled={generating || !newName.trim() || !configured}>
                    {generating ? <><Loader2 className="h-4 w-4 mr-1 animate-spin" />Generating...</> : <><Sparkles className="h-4 w-4 mr-1" />Generate</>}
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead><TableHead>Collection</TableHead><TableHead>SEO Title</TableHead><TableHead>Status</TableHead><TableHead>Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loading ? (
                      <TableRow><TableCell colSpan={5} className="text-center py-8 text-zinc-400">Loading...</TableCell></TableRow>
                    ) : products.length === 0 ? (
                      <TableRow><TableCell colSpan={5} className="text-center py-8 text-zinc-400">
                        <Package className="h-8 w-8 mx-auto mb-2 text-zinc-300" />No products yet. Add your first product above.
                      </TableCell></TableRow>
                    ) : (
                      products.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell className="font-medium">{product.name}</TableCell>
                          <TableCell>{product.collection ? <Badge variant="secondary">{product.collection}</Badge> : '—'}</TableCell>
                          <TableCell className="max-w-xs truncate text-zinc-500">{product.seo_title || '—'}</TableCell>
                          <TableCell><Badge className={product.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-700'} variant="secondary">{product.status}</Badge></TableCell>
                          <TableCell className="text-zinc-500">{new Date(product.created_at).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}
      </ApiKeyPrompt>
    </div>
  );
}
