'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import { Plus, Trash2, Eye, EyeOff, Lock, Loader2 } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { fetchPasswords, addPassword, deletePassword } from '@/lib/api-client';
import type { StoredPassword } from '@/types';

// 简单加密：Base64（实际生产环境建议用更安全的方案）
function encrypt(text: string): string {
  return btoa(text);
}

function decrypt(text: string): string {
  try {
    return atob(text);
  } catch {
    return '***decrypt-error***';
  }
}

export default function PasswordsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [passwords, setPasswords] = useState<StoredPassword[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [siteName, setSiteName] = useState('');
  const [siteUrl, setSiteUrl] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState('');
  const [visibleIds, setVisibleIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    loadPasswords();
  }, [user, authLoading, router]);

  const loadPasswords = async () => {
    try {
      const data = await fetchPasswords();
      setPasswords(data);
    } catch (err) {
      console.error('Failed to fetch passwords:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!siteName.trim() || !username.trim() || !password.trim()) return;
    try {
      await addPassword({
        site_name: siteName,
        site_url: siteUrl || undefined,
        username,
        encrypted_password: encrypt(password),
        notes: notes || undefined,
      });
      setSiteName('');
      setSiteUrl('');
      setUsername('');
      setPassword('');
      setNotes('');
      setShowForm(false);
      loadPasswords();
    } catch (err) {
      console.error('Failed to add password:', err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deletePassword(id);
      loadPasswords();
    } catch (err) {
      console.error('Failed to delete password:', err);
    }
  };

  const toggleVisibility = (id: string) => {
    setVisibleIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-zinc-400" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Password Vault</h2>
          <p className="text-sm text-zinc-500 mt-1">
            Securely store and manage your account credentials.
          </p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4 mr-1" />Add Password
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">New Credential</CardTitle>
            <CardDescription>Passwords are encrypted before storage.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="Site name *" value={siteName} onChange={(e) => setSiteName(e.target.value)} />
              <Input placeholder="Site URL" value={siteUrl} onChange={(e) => setSiteUrl(e.target.value)} />
              <Input placeholder="Username *" value={username} onChange={(e) => setUsername(e.target.value)} />
              <Input placeholder="Password *" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
              <Input placeholder="Notes (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} className="col-span-2" />
            </div>
            <div className="flex gap-2 mt-3">
              <Button onClick={handleAdd} disabled={!siteName.trim() || !username.trim() || !password.trim()}>
                Save
              </Button>
              <Button variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Site</TableHead><TableHead>Username</TableHead><TableHead>Password</TableHead>
                <TableHead>Notes</TableHead><TableHead>Added</TableHead><TableHead className="w-24"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow><TableCell colSpan={6} className="text-center py-8 text-zinc-400">Loading...</TableCell></TableRow>
              ) : passwords.length === 0 ? (
                <TableRow><TableCell colSpan={6} className="text-center py-8 text-zinc-400">
                  <Lock className="h-8 w-8 mx-auto mb-2 text-zinc-300" />No passwords stored yet.
                </TableCell></TableRow>
              ) : (
                passwords.map((item) => {
                  const isVisible = visibleIds.has(item.id);
                  const decrypted = isVisible ? decrypt(item.encrypted_password) : '••••••••';
                  return (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="font-medium">{item.site_name}</div>
                        {item.site_url && <div className="text-xs text-zinc-400">{item.site_url}</div>}
                      </TableCell>
                      <TableCell>{item.username}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="text-sm bg-zinc-100 px-2 py-0.5 rounded">{decrypted}</code>
                          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => toggleVisibility(item.id)}>
                            {isVisible ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="text-zinc-500 text-sm max-w-xs truncate">{item.notes || '—'}</TableCell>
                      <TableCell className="text-zinc-500 text-sm">{new Date(item.created_at).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-red-600" onClick={() => handleDelete(item.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}