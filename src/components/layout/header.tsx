'use client';

import { Bell, Search, Globe, LogOut, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/lib/auth-context';
import { useI18n } from '@/lib/i18n-context';
import { signOut } from '@/lib/api-client';
import { useRouter } from 'next/navigation';

export function Header() {
  const router = useRouter();
  const { user } = useAuth();
  const { locale, setLocale, t } = useI18n();

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-white px-6 dark:bg-zinc-950">
      <div className="flex-1" />
      <div className="relative w-64">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-400" />
        <Input placeholder={t('header.search')} className="h-9 pl-8 text-sm" />
      </div>

      {/* Language Switcher */}
      <Button
        variant="ghost"
        size="sm"
        className="h-9 gap-1 text-zinc-500"
        onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')}
      >
        <Globe className="h-4 w-4" />
        {locale === 'en' ? 'EN' : '中文'}
      </Button>

      <Button variant="ghost" size="icon" className="h-9 w-9">
        <Bell className="h-4 w-4" />
      </Button>

      {user ? (
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-xs font-medium text-emerald-700">
            {user.email?.charAt(0).toUpperCase() || 'U'}
          </div>
          <Button variant="ghost" size="sm" className="h-8 text-zinc-500" onClick={handleSignOut}>
            <LogOut className="h-4 w-4 mr-1" />
            {t('header.signOut')}
          </Button>
        </div>
      ) : (
        <Button variant="ghost" size="sm" className="h-8 text-zinc-500" onClick={() => router.push('/login')}>
          <User className="h-4 w-4 mr-1" />
          {t('header.signIn')}
        </Button>
      )}
    </header>
  );
}
