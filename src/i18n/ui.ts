import type { L } from './index';

// Strings shared by the layout, navigation, footer and common call-to-actions.
export const ui = {
    tagline: {
        en: 'Software engineering and AI for European businesses, backed by SaaS products we build and run ourselves.',
        nl: 'Software engineering en AI voor Europese bedrijven, onderbouwd met SaaS-producten die we zelf bouwen en draaien.',
        zh: '为欧洲企业提供软件工程与 AI 解决方案，并以我们自主开发、自主运营的 SaaS 产品为实力背书。',
    },
    nav: {
        services: { en: 'Services', nl: 'Diensten', zh: '服务' },
        products: { en: 'Products', nl: 'Producten', zh: '产品' },
        cases: { en: 'Case Studies', nl: 'Cases', zh: '案例' },
        industries: { en: 'Industries', nl: 'Sectoren', zh: '行业' },
        allIndustries: { en: 'All industries', nl: 'Alle sectoren', zh: '全部行业' },
        whiteLabel: { en: 'White-label development', nl: 'White-label ontwikkeling', zh: '白标开发' },
        bolIntegration: { en: 'bol.com integration', nl: 'bol.com-koppeling', zh: 'bol.com 对接' },
        about: { en: 'About', nl: 'Over ons', zh: '关于我们' },
        how: { en: 'How we work', nl: 'Werkwijze', zh: '合作方式' },
        contact: { en: 'Contact', nl: 'Contact', zh: '联系我们' },
        allServices: { en: 'All services & pricing', nl: 'Alle diensten & prijzen', zh: '全部服务与价格' },
        allProducts: { en: 'All products', nl: 'Alle producten', zh: '全部产品' },
        menu: { en: 'Menu', nl: 'Menu', zh: '菜单' },
        language: { en: 'Language', nl: 'Taal', zh: '语言' },
    },
    footer: {
        services: { en: 'Services', nl: 'Diensten', zh: '服务' },
        products: { en: 'Products', nl: 'Producten', zh: '产品' },
        company: { en: 'Company', nl: 'Bedrijf', zh: '公司' },
        industries: { en: 'Industries', nl: 'Sectoren', zh: '行业' },
        legal: { en: 'Legal', nl: 'Juridisch', zh: '法律信息' },
        privacy: { en: 'Privacy Policy', nl: 'Privacybeleid', zh: '隐私政策' },
        terms: { en: 'Terms of Service', nl: 'Algemene voorwaarden', zh: '服务条款' },
        rights: { en: 'All rights reserved.', nl: 'Alle rechten voorbehouden.', zh: '保留所有权利。' },
        kvk: { en: 'KVK 95066675 · Netherlands', nl: 'KVK 95066675 · Nederland', zh: 'KVK 95066675 · 荷兰' },
    },
    cta: {
        call: { en: 'Request a free discovery call', nl: 'Vraag een gratis kennismakingsgesprek aan', zh: '申请免费咨询通话' },
        callShort: { en: 'Free discovery call', nl: 'Gratis kennismaking', zh: '免费咨询' },
        talk: { en: 'Discuss your project', nl: 'Bespreek uw project', zh: '聊聊您的项目' },
        cases: { en: 'See our case studies', nl: 'Bekijk onze cases', zh: '查看案例' },
        readCase: { en: 'Read the case study', nl: 'Lees de case', zh: '阅读案例' },
        viewProduct: { en: 'View product', nl: 'Bekijk product', zh: '查看产品' },
        visit: { en: 'Visit', nl: 'Bezoek', zh: '访问' },
        learnMore: { en: 'Learn more', nl: 'Meer informatie', zh: '了解更多' },
        pricing: { en: 'See pricing', nl: 'Bekijk prijzen', zh: '查看价格' },
    },
    band: {
        title: {
            en: 'Have a process that should <span class="gradient-text">run itself?</span>',
            nl: 'Een proces dat <span class="gradient-text">vanzelf zou moeten gaan?</span>',
            zh: '有想要<span class="gradient-text">自动运转</span>的业务流程？',
        },
        desc: {
            en: 'Describe the problem in a few sentences. You get a reply within one business day and, if it fits, a free 20-minute discovery call.',
            nl: 'Beschrijf het probleem in een paar zinnen. U krijgt binnen één werkdag antwoord en, als het past, een gratis kennismakingsgesprek van 20 minuten.',
            zh: '用几句话描述您遇到的问题。我们会在一个工作日内回复；如果合适，安排一次 20 分钟的免费咨询通话。',
        },
    },
    status: {
        live: { en: 'Live', nl: 'Live', zh: '已上线' },
        dev: { en: 'In development', nl: 'In ontwikkeling', zh: '开发中' },
    },
    vat: { en: 'All prices excl. 21% VAT.', nl: 'Alle prijzen excl. 21% btw.', zh: '所有价格均不含 21% 增值税。' },
    from: { en: 'from', nl: 'vanaf', zh: '起' },
} satisfies Record<string, unknown>;

export type UI = typeof ui;
export const t = <T>(v: L<T>, lang: keyof L<T>): T => v[lang];
