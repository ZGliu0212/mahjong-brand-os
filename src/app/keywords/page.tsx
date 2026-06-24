'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Trash2 } from 'lucide-react';
import { fetchKeywords, addKeyword, deleteKeyword } from '@/lib/api-client';
import type { Keyword } from '@/types';

const intentColors: Record<string, string> = {
  Informational: 'bg-blue-100 text-blue-700',
  Commercial: 'bg-emerald-100 text-emerald-700',
  Navigational: 'bg-purple-100 text-purple-700',
  Transactional: 'bg-orange-100 text-orange-700',
};

const priorityColors: Record<string, string> = {
  High: 'bg-red-100 text-red-700',
  Medium: 'bg-yellow-100 text-yellow-700',
  Low: 'bg-zinc-100 text-zinc-700',
};

export default function KeywordsPage() {
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [loading, setLoading] = useState(true);
  const [newKeyword, setNewKeyword] = useState('');
  const [newVolume, setNewVolume] = useState('');
  const [newDifficulty, setNewDifficulty] = useState('');
  const [newIntent, setNewIntent] = useState('');
  const [newPriority, setNewPriority] = useState('');

  const load = async () => {
    try {
      const data = await fetchKeywords();
      setKeywords(data);
    } catch (err) {
      console.error('Failed to fetch keywords:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async () => {
    if (!newKeyword.trim()) return;
    try {
      await addKeyword({
        keyword: newKeyword,
        volume: newVolume ? parseInt(newVolume) : undefined,
        difficulty: newDifficulty ? parseInt(newDifficulty) : undefined,
        intent: newIntent || undefined,
        priority: newPriority || undefined,
      });
      setNewKeyword('');
      setNewVolume('');
      setNewDifficulty('');
      setNewIntent('');
      setNewPriority('');
      load();
    } catch (err) {
      console.error('Failed to add keyword:', err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteKeyword(id);
      load();
    } catch (err) {
      console.error('Failed to delete keyword:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Keywords</h2>
        <p className="text-sm text-zinc-500 mt-1">Manage your target keywords for SEO content.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Add New Keyword</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Input placeholder="Keyword..." value={newKeyword} onChange={(e) => setNewKeyword(e.target.value)} className="w-48" />
            <Input placeholder="Volume" type="number" value={newVolume} onChange={(e) => setNewVolume(e.target.value)} className="w-24" />
            <Input placeholder="Difficulty" type="number" value={newDifficulty} onChange={(e) => setNewDifficulty(e.target.value)} className="w-24" />
            <select value={newIntent} onChange={(e) => setNewIntent(e.target.value)} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm">
              <option value="">Intent</option>
              <option value="Informational">Informational</option>
              <option value="Commercial">Commercial</option>
              <option value="Navigational">Navigational</option>
              <option value="Transactional">Transactional</option>
            </select>
            <select value={newPriority} onChange={(e) => setNewPriority(e.target.value)} className="h-9 rounded-md border border-input bg-transparent px-3 text-sm">
              <option value="">Priority</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <Button onClick={handleAdd} size="sm"><Plus className="h-4 w-4 mr-1" />Add</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Keyword</TableHead><TableHead>Volume</TableHead><TableHead>Difficulty</TableHead>
                <TableHead>Intent</TableHead><TableHead>Priority</TableHead><TableHead className="w-16"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={6} className="text-center py-8 text-zinc-400">Loading...</TableCell></TableRow>
              ) : keywords.length === 0 ? (
                <TableRow><TableCell colSpan={6} className="text-center py-8 text-zinc-400">No keywords yet. Add your first keyword above.</TableCell></TableRow>
              ) : (
                keywords.map((kw) => (
                  <TableRow key={kw.id}>
                    <TableCell className="font-medium">{kw.keyword}</TableCell>
                    <TableCell>{kw.volume?.toLocaleString() || '—'}</TableCell>
                    <TableCell>{kw.difficulty ?? '—'}</TableCell>
                    <TableCell>{kw.intent ? <Badge className={intentColors[kw.intent] || ''} variant="secondary">{kw.intent}</Badge> : '—'}</TableCell>
                    <TableCell>{kw.priority ? <Badge className={priorityColors[kw.priority] || ''} variant="secondary">{kw.priority}</Badge> : '—'}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-red-600" onClick={() => handleDelete(kw.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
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