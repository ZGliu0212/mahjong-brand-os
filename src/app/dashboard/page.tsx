'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Key, FileText, Package, TrendingUp } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

export default function DashboardPage() {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{t('dash.title')}</h2>
        <p className="text-sm text-zinc-500 mt-1">{t('dash.welcome')}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-500">{t('dash.totalKeywords')}</CardTitle>
            <Key className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-zinc-400 mt-1">{t('dash.addKeywords')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-500">{t('dash.blogPosts')}</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-zinc-400 mt-1">0 {t('dash.published')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-500">{t('dash.products')}</CardTitle>
            <Package className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-zinc-400 mt-1">{t('dash.collections')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-500">{t('dash.competitors')}</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-zinc-400 mt-1">{t('dash.trackCompetitors')}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('dash.quickStart')}</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal list-inside space-y-2 text-sm text-zinc-600">
            <li>{t('dash.step1')}</li>
            <li>{t('dash.step2')}</li>
            <li>{t('dash.step3')}</li>
            <li>{t('dash.step4')}</li>
          </ol>
        </CardContent>
      </Card>
    </div>
  );
}