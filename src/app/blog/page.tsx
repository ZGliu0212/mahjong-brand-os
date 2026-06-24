'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import Link from 'next/link';
import { Plus, ExternalLink } from 'lucide-react';
import { fetchBlogs } from '@/lib/api-client';
import type { Blog } from '@/types';

const statusColors: Record<string, string> = {
  draft: 'bg-yellow-100 text-yellow-700',
  published: 'bg-emerald-100 text-emerald-700',
  archived: 'bg-zinc-100 text-zinc-700',
};

export default function BlogListPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogs()
      .then(setBlogs)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Blog Posts</h2>
          <p className="text-sm text-zinc-500 mt-1">Manage your SEO blog content.</p>
        </div>
        <Link href="/blog/generate">
          <Button><Plus className="h-4 w-4 mr-1" />Generate New</Button>
        </Link>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead><TableHead>Slug</TableHead><TableHead>Words</TableHead>
                <TableHead>Status</TableHead><TableHead>Created</TableHead><TableHead className="w-16"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={6} className="text-center py-8 text-zinc-400">Loading...</TableCell></TableRow>
              ) : blogs.length === 0 ? (
                <TableRow><TableCell colSpan={6} className="text-center py-8 text-zinc-400">
                  No blog posts yet. <Link href="/blog/generate" className="text-emerald-600 hover:underline">Generate your first post</Link>
                </TableCell></TableRow>
              ) : (
                blogs.map((blog) => (
                  <TableRow key={blog.id}>
                    <TableCell className="font-medium max-w-xs truncate">{blog.title || 'Untitled'}</TableCell>
                    <TableCell className="text-zinc-500">{blog.slug || '—'}</TableCell>
                    <TableCell>{blog.word_count || '—'}</TableCell>
                    <TableCell><Badge className={statusColors[blog.status] || ''} variant="secondary">{blog.status}</Badge></TableCell>
                    <TableCell className="text-zinc-500">{new Date(blog.created_at).toLocaleDateString()}</TableCell>
                    <TableCell><Button variant="ghost" size="icon" className="h-8 w-8"><ExternalLink className="h-4 w-4" /></Button></TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}