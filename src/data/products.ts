import type { L } from '../i18n';

export interface Product {
    slug: string;
    name: string;
    domain: string;
    url: string;
    status: 'live' | 'dev';
    tag: L;
    tagline: L;
    desc: L;
    features: L<string[]>;
    audience: L;
    caseSlug?: string;
    image: string;
    imageAlt: L;
}

export const products: Product[] = [
    {
        slug: 'bluesku',
        name: 'BlueSKU',
        domain: 'bluesku.nl',
        url: 'https://bluesku.nl',
        status: 'live',
        tag: { en: 'WMS · SaaS', nl: 'WMS · SaaS', zh: '仓储管理 · SaaS' },
        tagline: {
            en: 'Warehouse management for e-commerce sellers',
            nl: 'Magazijnbeheer voor e-commerceverkopers',
            zh: '面向电商卖家的仓储管理系统',
        },
        desc: {
            en: 'Inventory, orders, picking, shipping labels and marketplace integrations in one system — for sellers on bol.com and TikTok Shop, and for 3PL warehouses that serve them.',
            nl: 'Voorraad, orders, picken, verzendlabels en marketplace-koppelingen in één systeem — voor verkopers op bol.com en TikTok Shop, en voor 3PL-magazijnen die hen bedienen.',
            zh: '库存、订单、拣货、物流面单和电商平台集成一站搞定——服务 bol.com 和 TikTok Shop 卖家，以及为他们提供服务的第三方仓库（3PL）。',
        },
        features: {
            en: ['Multi-shop bol.com sync with stock reservation', 'Picking lists and bol.com VVB shipping labels', 'TikTok Shop integration, Amazon coming soon', '3PL client portal with white-label branding'],
            nl: ['Multi-shop bol.com-synchronisatie met voorraadreservering', 'Picklijsten en bol.com VVB-verzendlabels', 'Koppeling met TikTok Shop, Amazon binnenkort', '3PL-klantportaal met white-label branding'],
            zh: ['多店铺 bol.com 同步与库存预留', '拣货单及 bol.com VVB 物流面单', 'TikTok Shop 集成（Amazon 即将支持）', '支持白标品牌的 3PL 客户门户'],
        },
        audience: {
            en: 'Marketplace sellers and 3PL warehouses',
            nl: 'Marketplace-verkopers en 3PL-magazijnen',
            zh: '电商平台卖家与第三方仓库',
        },
        caseSlug: 'bluesku',
        image: '/img/products/bluesku.webp',
        imageAlt: { en: 'BlueSKU website', nl: 'Website van BlueSKU', zh: 'BlueSKU 网站' },
    },
    {
        slug: 'bluescout',
        name: 'BlueScout',
        domain: 'bluescout.nl',
        url: 'https://bluescout.nl',
        status: 'live',
        tag: { en: 'AI · SaaS', nl: 'AI · SaaS', zh: 'AI · SaaS' },
        tagline: {
            en: 'AI product intelligence for marketplace sellers',
            nl: 'AI-productonderzoek voor marketplace-verkopers',
            zh: '面向电商卖家的 AI 选品情报工具',
        },
        desc: {
            en: 'Product research for bol.com sellers: search demand, trends, competition and real margins after fees and VAT, with an AI advisor that explains what the numbers mean.',
            nl: 'Productonderzoek voor bol.com-verkopers: zoekvraag, trends, concurrentie en echte marges na kosten en btw, met een AI-adviseur die uitlegt wat de cijfers betekenen.',
            zh: '为 bol.com 卖家提供选品研究：搜索需求、趋势、竞争情况，以及扣除平台费用和增值税后的真实利润，并由 AI 顾问解读数据含义。',
        },
        features: {
            en: ['Keyword insights with search volume and trends', 'Niche Finder and Trend Radar', 'Profit calculator including NL/BE VAT and KOR', 'AI product advisor and weekly watchlist digest'],
            nl: ['Zoekwoordinzichten met zoekvolume en trends', 'Niche Finder en Trend Radar', 'Winstcalculator inclusief NL/BE-btw en KOR', 'AI-productadviseur en wekelijkse watchlist-update'],
            zh: ['关键词洞察：搜索量与趋势', '细分市场发现与趋势雷达', '含荷兰/比利时增值税及 KOR 的利润计算器', 'AI 选品顾问与每周关注清单摘要'],
        },
        audience: { en: 'bol.com sellers', nl: 'bol.com-verkopers', zh: 'bol.com 卖家' },
        caseSlug: 'bluescout',
        image: '/img/products/bluescout.webp',
        imageAlt: { en: 'BlueScout website', nl: 'Website van BlueScout', zh: 'BlueScout 网站' },
    },
    {
        slug: 'verkoopmate',
        name: 'Verkoopmate',
        domain: 'verkoopmate.nl',
        url: 'https://verkoopmate.nl',
        status: 'live',
        tag: { en: 'Automation · SaaS', nl: 'Automatisering · SaaS', zh: '自动化 · SaaS' },
        tagline: {
            en: 'Automated VAT invoicing for bol.com sellers',
            nl: 'Automatische btw-facturen voor bol.com-verkopers',
            zh: '为 bol.com 卖家自动开具增值税发票',
        },
        desc: {
            en: 'bol.com does not send VAT invoices on behalf of external sellers. Verkoopmate syncs every shipment, creates the invoice and delivers it to the buyer — including credit notes for returns.',
            nl: 'bol.com verstuurt geen btw-facturen namens externe verkopers. Verkoopmate synchroniseert elke zending, maakt de factuur en levert die af bij de koper — inclusief creditnota’s bij retouren.',
            zh: 'bol.com 不会代第三方卖家开具增值税发票。Verkoopmate 同步每一笔发货，自动生成发票并送达买家，退货时还会自动开具红字发票（Credit Note）。',
        },
        features: {
            en: ['Shipment sync with the bol.com Retailer API', 'Sequentially numbered VAT invoice PDFs', 'Upload to bol.com and delivery by email', 'Credit notes and a VAT report'],
            nl: ['Synchronisatie van zendingen via de bol.com Retailer API', 'Doorlopend genummerde btw-facturen als pdf', 'Upload naar bol.com en levering per e-mail', 'Creditnota’s en een btw-rapport'],
            zh: ['通过 bol.com Retailer API 同步发货', '连续编号的增值税发票 PDF', '上传至 bol.com 并通过邮件送达', '红字发票与增值税报表'],
        },
        audience: { en: 'bol.com sellers', nl: 'bol.com-verkopers', zh: 'bol.com 卖家' },
        caseSlug: 'verkoopmate',
        image: '/img/cases/verkoopmate/dashboard-zendingen.webp',
        imageAlt: { en: 'Verkoopmate shipments dashboard', nl: 'Verkoopmate-dashboard met zendingen', zh: 'Verkoopmate 发货管理面板' },
    },
    {
        slug: 'wijsgekozen',
        name: 'WijsGekozen',
        domain: 'wijsgekozen.nl',
        url: 'https://www.wijsgekozen.nl',
        status: 'live',
        tag: { en: 'Content platform', nl: 'Contentplatform', zh: '内容平台' },
        tagline: {
            en: 'Product discovery and comparison platform',
            nl: 'Platform voor productvergelijking en koopadvies',
            zh: '商品发现与比较平台',
        },
        desc: {
            en: 'Dutch buying guides and product comparisons. Prices and stock sync daily from the bol.com catalogue, and new articles go through an automated quality check before a person approves them.',
            nl: 'Nederlandse koopgidsen en productvergelijkingen. Prijzen en voorraad worden dagelijks gesynchroniseerd met de bol.com-catalogus en nieuwe artikelen doorlopen een automatische kwaliteitscheck voordat een mens ze goedkeurt.',
            zh: '荷兰语购物指南与商品对比网站。价格和库存每天从 bol.com 商品目录同步，新文章先经过自动质量检查，再由人工审核发布。',
        },
        features: {
            en: ['Daily price and stock sync from the bol.com Marketing Catalog API', 'Automated article pipeline that opens a pull request for review', 'Quality gate for images, EANs, FAQ schema and affiliate links', 'Static Astro site, fast and search-friendly'],
            nl: ['Dagelijkse prijs- en voorraadsync via de bol.com Marketing Catalog API', 'Geautomatiseerde artikelpipeline die een pull request ter review opent', 'Kwaliteitscheck op afbeeldingen, EAN’s, FAQ-schema en affiliate-links', 'Statische Astro-site, snel en zoekmachinevriendelijk'],
            zh: ['通过 bol.com Marketing Catalog API 每日同步价格与库存', '自动化文章流程，生成 Pull Request 供人工审核', '对图片、EAN、FAQ 结构化数据和推广链接进行质量检查', '基于 Astro 的静态网站，速度快、对搜索引擎友好'],
        },
        audience: { en: 'Dutch consumers', nl: 'Nederlandse consumenten', zh: '荷兰消费者' },
        image: '/img/products/wijsgekozen.webp',
        imageAlt: { en: 'WijsGekozen website', nl: 'Website van WijsGekozen', zh: 'WijsGekozen 网站' },
    },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug)!;
