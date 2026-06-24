'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export type Locale = 'zh' | 'en';

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Sidebar
    'nav.dashboard': 'Dashboard',
    'nav.keywords': 'Keywords',
    'nav.blog': 'Blog',
    'nav.allPosts': 'All Posts',
    'nav.aiGenerate': 'AI Generate',
    'nav.products': 'Products',
    'nav.competitors': 'Competitors',
    'nav.passwordVault': 'Password Vault',
    'nav.collapse': 'Collapse',
    'brand.title': 'Mahjong Brand OS',
    'brand.subtitle': 'B2B Content Platform',
    // Header
    'header.search': 'Search...',
    'header.signOut': 'Sign Out',
    'header.guest': 'Guest',
    'header.signIn': 'Sign In',
    // Dashboard
    'dash.title': 'Dashboard',
    'dash.welcome': 'Welcome to Mahjong Brand OS — your B2B content platform.',
    'dash.totalKeywords': 'Total Keywords',
    'dash.blogPosts': 'Blog Posts',
    'dash.products': 'Products',
    'dash.competitors': 'Competitors',
    'dash.addKeywords': 'Add keywords to get started',
    'dash.published': 'published',
    'dash.collections': 'Across 0 collections',
    'dash.trackCompetitors': 'Track your competitors',
    'dash.quickStart': 'Quick Start',
    'dash.step1': 'Go to Keywords and add your target keywords',
    'dash.step2': 'Use Blog → AI Generate to create SEO-optimized blog posts',
    'dash.step3': 'Manage your Products and auto-generate descriptions',
    'dash.step4': 'Add Competitors to analyze their content strategy',
    // Keywords
    'kw.title': 'Keywords',
    'kw.desc': 'Manage your target keywords for SEO content.',
    'kw.addNew': 'Add New Keyword',
    'kw.keyword': 'Keyword',
    'kw.volume': 'Volume',
    'kw.difficulty': 'Difficulty',
    'kw.intent': 'Intent',
    'kw.priority': 'Priority',
    'kw.noKeywords': 'No keywords yet. Add your first keyword above.',
    'kw.add': 'Add',
    // Blog
    'blog.title': 'Blog Posts',
    'blog.desc': 'Manage your SEO blog content.',
    'blog.generateNew': 'Generate New',
    'blog.noPosts': 'No blog posts yet.',
    'blog.generateFirst': 'Generate your first post',
    'blog.aiTitle': 'AI Blog Generator',
    'blog.aiDesc': 'Generate SEO-optimized blog posts powered by DeepSeek.',
    'blog.targetKeyword': 'Target Keyword',
    'blog.aiHelp': 'Enter a keyword and DeepSeek will write a complete blog post for you.',
    'blog.generating': 'Generating...',
    'blog.generate': 'Generate',
    'blog.seoPreview': 'SEO Preview',
    'blog.copyContent': 'Copy Content',
    'blog.copied': 'Copied',
    'blog.seoTitle': 'SEO Title',
    'blog.seoDesc': 'SEO Description',
    'blog.slug': 'Slug',
    'blog.content': 'Content',
    'blog.faq': 'FAQ Schema',
    // Products
    'prod.title': 'Products',
    'prod.desc': 'Manage your products and auto-generate descriptions with AI.',
    'prod.add': 'Add Product',
    'prod.addHelp': 'Enter a product name and DeepSeek will generate SEO copy automatically.',
    'prod.name': 'Product name...',
    'prod.collection': 'Collection (optional)',
    'prod.noProducts': 'No products yet. Add your first product above.',
    // Competitors
    'comp.title': 'Competitors',
    'comp.desc': 'Track and analyze your competitors.',
    'comp.add': 'Add Competitor',
    'comp.new': 'New Competitor',
    'comp.name': 'Competitor name...',
    'comp.website': 'Website URL...',
    'comp.notes': 'Notes (optional)...',
    'comp.save': 'Save',
    'comp.cancel': 'Cancel',
    'comp.noCompetitors': 'No competitors yet. Add your first competitor to start tracking.',
    'comp.lastAnalyzed': 'Last Analyzed',
    'comp.never': 'Never',
    'comp.analyze': 'Analyze',
    // Password Vault
    'vault.title': 'Password Vault',
    'vault.desc': 'Securely store and manage your account credentials.',
    'vault.add': 'Add Password',
    'vault.new': 'New Credential',
    'vault.encrypt': 'Passwords are encrypted before storage.',
    'vault.siteName': 'Site name',
    'vault.siteUrl': 'Site URL',
    'vault.username': 'Username',
    'vault.password': 'Password',
    'vault.notes': 'Notes (optional)',
    'vault.noPasswords': 'No passwords stored yet.',
    'vault.site': 'Site',
    'vault.added': 'Added',
    // Login
    'login.signIn': 'Sign In',
    'login.signUp': 'Create Account',
    'login.welcome': 'Welcome back to Mahjong Brand OS',
    'login.create': 'Create a new account to get started',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.wait': 'Please wait...',
    'login.noAccount': "Don't have an account?",
    'login.hasAccount': 'Already have an account?',
    'login.error': 'Authentication failed',
  },
  zh: {
    // Sidebar
    'nav.dashboard': '仪表盘',
    'nav.keywords': '关键词',
    'nav.blog': '博客',
    'nav.allPosts': '全部文章',
    'nav.aiGenerate': 'AI 生成',
    'nav.products': '产品',
    'nav.competitors': '竞品',
    'nav.passwordVault': '密码库',
    'nav.collapse': '收起',
    'brand.title': '麻将品牌 OS',
    'brand.subtitle': 'B2B 内容平台',
    // Header
    'header.search': '搜索...',
    'header.signOut': '退出登录',
    'header.guest': '访客',
    'header.signIn': '登录',
    // Dashboard
    'dash.title': '仪表盘',
    'dash.welcome': '欢迎使用麻将品牌 OS — 你的 B2B 内容平台。',
    'dash.totalKeywords': '关键词总数',
    'dash.blogPosts': '博客文章',
    'dash.products': '产品',
    'dash.competitors': '竞品',
    'dash.addKeywords': '添加关键词开始使用',
    'dash.published': '已发布',
    'dash.collections': '共 0 个系列',
    'dash.trackCompetitors': '追踪你的竞品',
    'dash.quickStart': '快速开始',
    'dash.step1': '前往 关键词 页面添加目标关键词',
    'dash.step2': '使用 博客 → AI 生成 创建 SEO 优化文章',
    'dash.step3': '管理 产品 并自动生成描述文案',
    'dash.step4': '添加 竞品 分析其内容策略',
    // Keywords
    'kw.title': '关键词',
    'kw.desc': '管理你的 SEO 目标关键词。',
    'kw.addNew': '添加新关键词',
    'kw.keyword': '关键词',
    'kw.volume': '搜索量',
    'kw.difficulty': '难度',
    'kw.intent': '意图',
    'kw.priority': '优先级',
    'kw.noKeywords': '暂无关键词，请在上方添加第一个。',
    'kw.add': '添加',
    // Blog
    'blog.title': '博客文章',
    'blog.desc': '管理你的 SEO 博客内容。',
    'blog.generateNew': '生成新文章',
    'blog.noPosts': '暂无博客文章。',
    'blog.generateFirst': '生成你的第一篇文章',
    'blog.aiTitle': 'AI 博客生成器',
    'blog.aiDesc': '由 DeepSeek 驱动，生成 SEO 优化的博客文章。',
    'blog.targetKeyword': '目标关键词',
    'blog.aiHelp': '输入关键词，DeepSeek 将为你撰写完整博客文章。',
    'blog.generating': '生成中...',
    'blog.generate': '生成',
    'blog.seoPreview': 'SEO 预览',
    'blog.copyContent': '复制内容',
    'blog.copied': '已复制',
    'blog.seoTitle': 'SEO 标题',
    'blog.seoDesc': 'SEO 描述',
    'blog.slug': '链接',
    'blog.content': '内容',
    'blog.faq': 'FAQ 结构化数据',
    // Products
    'prod.title': '产品',
    'prod.desc': '管理产品并自动生成 AI 描述文案。',
    'prod.add': '添加产品',
    'prod.addHelp': '输入产品名称，DeepSeek 将自动生成 SEO 文案。',
    'prod.name': '产品名称...',
    'prod.collection': '系列（可选）',
    'prod.noProducts': '暂无产品，请在上方添加第一个。',
    // Competitors
    'comp.title': '竞品',
    'comp.desc': '追踪和分析你的竞争对手。',
    'comp.add': '添加竞品',
    'comp.new': '新竞品',
    'comp.name': '竞品名称...',
    'comp.website': '网站地址...',
    'comp.notes': '备注（可选）...',
    'comp.save': '保存',
    'comp.cancel': '取消',
    'comp.noCompetitors': '暂无竞品，添加第一个开始追踪。',
    'comp.lastAnalyzed': '最后分析',
    'comp.never': '从未',
    'comp.analyze': '分析',
    // Password Vault
    'vault.title': '密码库',
    'vault.desc': '安全存储和管理你的账号凭证。',
    'vault.add': '添加密码',
    'vault.new': '新凭证',
    'vault.encrypt': '密码在存储前会被加密。',
    'vault.siteName': '网站名称',
    'vault.siteUrl': '网站地址',
    'vault.username': '用户名',
    'vault.password': '密码',
    'vault.notes': '备注（可选）',
    'vault.noPasswords': '暂无存储的密码。',
    'vault.site': '网站',
    'vault.added': '添加时间',
    // Login
    'login.signIn': '登录',
    'login.signUp': '创建账号',
    'login.welcome': '欢迎回到麻将品牌 OS',
    'login.create': '创建新账号开始使用',
    'login.email': '邮箱',
    'login.password': '密码',
    'login.wait': '请稍候...',
    'login.noAccount': '还没有账号？',
    'login.hasAccount': '已有账号？',
    'login.error': '认证失败',
  },
};

const I18nContext = createContext<I18nContextType>({
  locale: 'en',
  setLocale: () => {},
  t: (key: string) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');

  useEffect(() => {
    const saved = localStorage.getItem('locale') as Locale | null;
    if (saved && (saved === 'zh' || saved === 'en')) {
      setLocaleState(saved);
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem('locale', newLocale);
  }, []);

  const t = useCallback(
    (key: string) => {
      return translations[locale][key] || key;
    },
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
