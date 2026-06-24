'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Key,
  FileText,
  Package,
  Users,
  Sparkles,
  ChevronLeft,
  Lock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n-context';

export function AppSidebar() {
  const pathname = usePathname();
  const { t } = useI18n();

  const navItems = [
    { href: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
    { href: '/keywords', label: t('nav.keywords'), icon: Key },
    {
      label: t('nav.blog'),
      icon: FileText,
      children: [
        { href: '/blog', label: t('nav.allPosts') },
        { href: '/blog/generate', label: t('nav.aiGenerate'), icon: Sparkles },
      ],
    },
    { href: '/products', label: t('nav.products'), icon: Package },
    { href: '/competitors', label: t('nav.competitors'), icon: Users },
    { href: '/passwords', label: t('nav.passwordVault'), icon: Lock },
  ];

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r bg-white dark:bg-zinc-950">
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white font-bold text-sm">
          MB
        </div>
        <div>
          <h1 className="text-sm font-semibold">{t('brand.title')}</h1>
          <p className="text-xs text-zinc-500">{t('brand.subtitle')}</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isParent = 'children' in item;
            const isActive = isParent
              ? item.children?.some((c) => pathname === c.href)
              : pathname === item.href;

            if (isParent) {
              return (
                <li key={item.label}>
                  <div className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-zinc-500">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </div>
                  <ul className="ml-4 mt-1 space-y-1">
                    {item.children?.map((child) => {
                      const ChildIcon = child.icon;
                      return (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className={cn(
                              'flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
                              pathname === child.href
                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                            )}
                          >
                            {ChildIcon && <ChildIcon className="h-4 w-4" />}
                            {child.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            }

            return (
              <li key={item.href}>
                <Link
                  href={item.href!}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t p-3">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm" className="w-full justify-start text-zinc-500">
            <ChevronLeft className="h-4 w-4" />
            {t('nav.collapse')}
          </Button>
        </Link>
      </div>
    </aside>
  );
}
