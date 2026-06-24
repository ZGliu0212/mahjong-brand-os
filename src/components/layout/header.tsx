'use client';

import { Bell, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-white px-6 dark:bg-zinc-950">
      <div className="flex-1" />
      <div className="relative w-64">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
        <Input
          placeholder="Search..."
          className="h-9 pl-8 text-sm"
        />
      </div>
      <Button variant="ghost" size="icon" className="h-9 w-9">
        <Bell className="h-4 w-4" />
      </Button>
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-medium text-emerald-700">
        MB
      </div>
    </header>
  );
}