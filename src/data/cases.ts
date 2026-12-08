import type { L } from '../i18n';
import type { Point } from './services';

export interface ArchColumn {
    title: L;
    items: (string | L)[];
}

export interface Shot {
    src: string;
    alt: L;
}

export interface CaseStudy {
    slug: string;
    product?: string;
    name: string;
    status: 'live' | 'dev';
    url?: string;
    sector: L;
    title: L;
    summary: L;
    challenge: L<string[]>;
    solution: L<string[]>;
    archIntro: L;
    arch: ArchColumn[];
    stack: { group: L; items: (string | L)[] }[];
    features: L<Point[]>;
    impact: L<string[]>;
    shots: Shot[];
    liveNote: L;
    services: string[]; // related service slugs
    metaDesc: L;
}

const G = {
    frontend: { en: 'Frontend', nl: 'Frontend', zh: '前端' },
    backend: { en: 'Backend', nl: 'Backend', zh: '后端' },
    data: { en: 'Data', nl: 'Data', zh: '数据' },
    integrations: { en: 'Integrations', nl: 'Koppelingen', zh: '外部集成' },
    infra: { en: 'Hosting & quality', nl: 'Hosting & kwaliteit', zh: '托管与质量' },
    ai: { en: 'AI', nl: 'AI', zh: 'AI' },
};

const COL = {
    users: { en: 'Users', nl: 'Gebruikers', zh: '用户' },
    app: { en: 'Application', nl: 'Applicatie', zh: '应用层' },
    jobs: { en: 'Background jobs', nl: 'Achtergrondtaken', zh: '后台任务' },
    data: { en: 'Data', nl: 'Data', zh: '数据层' },
    external: { en: 'External services', nl: 'Externe diensten', zh: '外部服务' },
};

export const cases: CaseStudy[] = [
    {
        slug: 'bluesku',
        product: 'bluesku',
        name: 'BlueSKU',
        status: 'live',
        url: 'https://bluesku.nl',
        sector: { en: 'E-commerce · Logistics', nl: 'E-commerce · Logistiek', zh: '电商 · 物流' },
        title: {
            en: 'One stock ledger for every sales channel',
            nl: 'Eén voorraadadministratie voor elk verkoopkanaal',
            zh: '所有销售渠道共用一本库存账',
        },
        summary: {
            en: 'A warehouse management system that syncs orders from bol.com and TikTok Shop, reserves stock against one ledger and prints the shipping labels — with a portal for 3PL warehouses and their clients.',
            nl: 'Een magazijnbeheersysteem dat orders van bol.com en TikTok Shop synchroniseert, voorraad reserveert in één administratie en de verzendlabels print — met een portaal voor 3PL-magazijnen en hun klanten.',
            zh: '一套仓储管理系统：同步 bol.com 和 TikTok Shop 的订单，基于统一库存账预留库存并打印物流面单，同时为第三方仓库及其客户提供门户。',
        },
        challenge: {
            en: [
                'Sellers who run several bol.com shops — and increasingly TikTok Shop too — keep stock in spreadsheets or in each marketplace separately. Stock drifts between channels, which leads to overselling and cancelled orders.',
                'Picking and shipping are manual: orders are printed, labels are created one by one, and returns are booked back by hand. Warehouses that do fulfilment for several sellers (3PL) have no way to give those clients their own view.',
            ],
            nl: [
                'Verkopers met meerdere bol.com-winkels — en steeds vaker ook TikTok Shop — houden voorraad bij in spreadsheets of per marketplace. Voorraad loopt tussen kanalen uit de pas, met oververkoop en geannuleerde orders als gevolg.',
                'Picken en verzenden gebeurt handmatig: orders worden geprint, labels één voor één aangemaakt en retouren met de hand teruggeboekt. Magazijnen die fulfilment voor meerdere verkopers doen (3PL) kunnen hun klanten geen eigen overzicht geven.',
            ],
            zh: [
                '经营多个 bol.com 店铺（并且越来越多地同时经营 TikTok Shop）的卖家，往往用表格或在各平台分别管理库存。渠道之间库存不一致，导致超卖和订单取消。',
                '拣货和发货依赖人工：打印订单、逐个创建面单、手动登记退货。为多个卖家提供履约服务的第三方仓库（3PL），也无法为客户提供独立的查看入口。',
            ],
        },
        solution: {
            en: [
                'BlueSKU connects every shop through its marketplace API. Incoming orders reserve stock in a single ledger, and stock changes are pushed back to each channel, so every sale is counted once.',
                'The warehouse works from picking lists that are locked to the device that started them, prints bol.com VVB shipping labels in bulk and handles returns and backorders in the same flow. 3PL warehouses invite their clients into a branded portal to see stock, inbound shipments, orders and reports.',
            ],
            nl: [
                'BlueSKU koppelt elke winkel via de API van de marketplace. Binnenkomende orders reserveren voorraad in één administratie en voorraadwijzigingen gaan terug naar elk kanaal, zodat elke verkoop één keer meetelt.',
                'Het magazijn werkt met picklijsten die vastzitten aan het apparaat dat ze startte, print bol.com VVB-verzendlabels in bulk en verwerkt retouren en backorders in dezelfde flow. 3PL-magazijnen nodigen hun klanten uit in een portaal in eigen huisstijl met voorraad, inslag, orders en rapportages.',
            ],
            zh: [
                'BlueSKU 通过各平台 API 连接每一个店铺。新订单在统一库存账中预留库存，库存变动再同步回各渠道，确保每笔销售只计算一次。',
                '仓库按拣货单作业，每张拣货单锁定在开始操作的设备上；可批量打印 bol.com VVB 物流面单，退货和缺货补发也在同一流程中处理。第三方仓库可以邀请客户进入带有自有品牌的门户，查看库存、入库、订单和报表。',
            ],
        },
        archIntro: {
            en: 'A TypeScript monorepo: a Next.js frontend talks to an Express REST API. Marketplace sync runs as queued background jobs, and live updates reach the warehouse floor over WebSockets.',
            nl: 'Een TypeScript-monorepo: een Next.js-frontend praat met een Express REST API. Marketplace-synchronisatie draait als achtergrondtaken in een queue en live updates bereiken de magazijnvloer via WebSockets.',
            zh: '采用 TypeScript monorepo：Next.js 前端调用 Express REST API。平台同步以队列化的后台任务运行，实时更新通过 WebSocket 推送到仓库现场。',
        },
        arch: [
            { title: COL.users, items: [{ en: 'Sellers', nl: 'Verkopers', zh: '卖家' }, { en: 'Warehouse staff', nl: 'Magazijnmedewerkers', zh: '仓库人员' }, { en: '3PL clients', nl: '3PL-klanten', zh: '3PL 客户' }] },
            { title: COL.app, items: ['Next.js 15 / React 19', 'Express REST API', 'Socket.io'] },
            { title: COL.jobs, items: ['Bull queues on Redis', { en: 'Order & stock sync', nl: 'Order- & voorraadsync', zh: '订单与库存同步' }, { en: 'Label generation', nl: 'Labels genereren', zh: '面单生成' }] },
            { title: COL.data, items: ['PostgreSQL', { en: 'Stock ledger', nl: 'Voorraadadministratie', zh: '库存账' }, { en: 'Encrypted credentials', nl: 'Versleutelde gegevens', zh: '加密凭证' }] },
            { title: COL.external, items: ['bol.com Retailer API', 'TikTok Shop API', { en: 'Amazon SP-API (coming soon)', nl: 'Amazon SP-API (binnenkort)', zh: 'Amazon SP-API（即将推出）' }, 'Stripe', 'Resend'] },
        ],
        stack: [
            { group: G.frontend, items: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'] },
            { group: G.backend, items: ['Node.js', 'Express', 'Socket.io', 'Bull', 'pdfkit / pdf-lib'] },
            { group: G.data, items: ['PostgreSQL', 'Knex', 'Redis'] },
            { group: G.infra, items: ['Fly.io (Amsterdam)', 'Docker', 'Jest', 'Playwright', 'CodeQL'] },
        ],
        features: {
            en: [
                { t: 'Multi-shop sync', d: 'Several bol.com shops plus TikTok Shop in one order queue; Amazon is in preparation.' },
                { t: 'Stock ledger with reservations', d: 'Orders reserve stock; changes are pushed back to every channel.' },
                { t: 'Picking and labels', d: 'Device-locked picking lists, bulk bol.com VVB labels and QR codes.' },
                { t: 'Returns and backorders', d: 'Handled in the same flow as outbound orders.' },
                { t: 'Repricing and stock alerts', d: 'Notifications before a product runs out or loses its price position.' },
                { t: '3PL client portal', d: 'White-label portal for inbound, stock, orders and reports per client.' },
            ],
            nl: [
                { t: 'Multi-shop synchronisatie', d: 'Meerdere bol.com-winkels plus TikTok Shop in één orderwachtrij; Amazon is in voorbereiding.' },
                { t: 'Voorraadadministratie met reserveringen', d: 'Orders reserveren voorraad; wijzigingen gaan terug naar elk kanaal.' },
                { t: 'Picken en labels', d: 'Picklijsten per apparaat, bol.com VVB-labels in bulk en QR-codes.' },
                { t: 'Retouren en backorders', d: 'Verwerkt in dezelfde flow als uitgaande orders.' },
                { t: 'Repricing en voorraadmeldingen', d: 'Een melding voordat een product opraakt of zijn prijspositie verliest.' },
                { t: '3PL-klantportaal', d: 'White-label portaal voor inslag, voorraad, orders en rapportages per klant.' },
            ],
            zh: [
                { t: '多店铺同步', d: '多个 bol.com 店铺及 TikTok Shop 的订单汇入同一个队列；Amazon 正在接入中。' },
                { t: '带预留机制的库存账', d: '订单自动预留库存，库存变动同步回所有渠道。' },
                { t: '拣货与面单', d: '按设备锁定的拣货单、批量生成 bol.com VVB 面单和二维码。' },
                { t: '退货与缺货补发', d: '与出库订单在同一流程中处理。' },
                { t: '调价与库存提醒', d: '在商品断货或失去价格优势之前发出提醒。' },
                { t: '3PL 客户门户', d: '白标门户，按客户查看入库、库存、订单和报表。' },
            ],
        },
        impact: {
            en: [
                'Running in production at bluesku.nl, hosted in Amsterdam',
                'One stock ledger across bol.com shops and TikTok Shop, designed to prevent overselling',
                'Marketplace credentials encrypted at rest with AES-256-GCM, with key rotation',
                'Tenant isolation between sellers and 3PL clients, covered by automated tests',
                'Subscriptions and billing handled with Stripe',
            ],
            nl: [
                'Draait in productie op bluesku.nl, gehost in Amsterdam',
                'Eén voorraadadministratie voor bol.com-winkels en TikTok Shop, ontworpen om oververkoop te voorkomen',
                'Marketplace-gegevens versleuteld opgeslagen met AES-256-GCM, met sleutelrotatie',
                'Scheiding van data tussen verkopers en 3PL-klanten, afgedekt met geautomatiseerde tests',
                'Abonnementen en facturatie via Stripe',
            ],
            zh: [
                '已在 bluesku.nl 正式运行，服务器位于阿姆斯特丹',
                '多个 bol.com 店铺与 TikTok Shop 共用一本库存账，从设计上防止超卖',
                '平台凭证使用 AES-256-GCM 加密存储，并支持密钥轮换',
                '卖家与 3PL 客户之间的数据隔离有自动化测试覆盖',
                '通过 Stripe 处理订阅与计费',
            ],
        },
        shots: [{ src: '/img/products/bluesku.webp', alt: { en: 'BlueSKU website', nl: 'Website van BlueSKU', zh: 'BlueSKU 网站' } }],
        liveNote: {
            en: 'BlueSKU is live with a 30-day free trial.',
            nl: 'BlueSKU is live, met een gratis proefperiode van 30 dagen.',
            zh: 'BlueSKU 已上线，提供 30 天免费试用。',
        },
        services: ['custom-software', 'api-integration'],
        metaDesc: {
            en: 'Case study: BlueSKU, a warehouse management system with bol.com and TikTok Shop integrations, a stock ledger and a 3PL client portal.',
            nl: 'Case: BlueSKU, een magazijnbeheersysteem met koppelingen voor bol.com en TikTok Shop, voorraadadministratie en een 3PL-klantportaal.',
            zh: '案例：BlueSKU 仓储管理系统，集成 bol.com 与 TikTok Shop，提供统一库存账和 3PL 客户门户。',
        },
    },
    {
        slug: 'bluescout',
        product: 'bluescout',
        name: 'BlueScout',
        status: 'live',
        url: 'https://bluescout.nl',
        sector: { en: 'E-commerce · AI', nl: 'E-commerce · AI', zh: '电商 · AI' },
        title: {
            en: 'Product research based on marketplace data, not guesswork',
            nl: 'Productonderzoek op basis van marketplace-data, niet op gevoel',
            zh: '用平台数据而非直觉做选品',
        },
        summary: {
            en: 'A SaaS platform that turns bol.com search, rank and offer data into product decisions: what people search for, how crowded a niche is and what is left after fees and VAT.',
            nl: 'Een SaaS-platform dat zoek-, ranking- en aanboddata van bol.com vertaalt naar productbeslissingen: waar mensen naar zoeken, hoe druk een niche is en wat er overblijft na kosten en btw.',
            zh: '一个 SaaS 平台，把 bol.com 的搜索、排名和报价数据转化为选品决策：用户在搜什么、细分市场竞争有多激烈、扣除费用和增值税后还剩多少利润。',
        },
        challenge: {
            en: [
                'Choosing what to sell on bol.com is mostly guesswork. Search demand is hard to see, competition changes weekly, and the margin after commission, shipping and VAT is easy to get wrong.',
                'Generic research tools are built for Amazon and other markets; they don’t understand Dutch and Belgian VAT, the small-business scheme (KOR) or bol.com’s own data.',
            ],
            nl: [
                'Bepalen wat je op bol.com verkoopt is vaak gokken. Zoekvraag is lastig te zien, concurrentie verandert wekelijks en de marge na commissie, verzending en btw wordt snel verkeerd ingeschat.',
                'Algemene onderzoekstools zijn gebouwd voor Amazon en andere markten; ze kennen de Nederlandse en Belgische btw, de kleineondernemersregeling (KOR) en de eigen data van bol.com niet.',
            ],
            zh: [
                '在 bol.com 上卖什么，大多靠猜。搜索需求难以看清，竞争每周都在变，扣除佣金、运费和增值税后的利润也很容易算错。',
                '通用选品工具都是为 Amazon 等市场设计的，不了解荷兰和比利时的增值税、小企业免税政策（KOR），也用不上 bol.com 自身的数据。',
            ],
        },
        solution: {
            en: [
                'BlueScout collects bol.com search-term insights, product ranks and competing offers on a schedule and stores snapshots, so trends become visible over time instead of as one-off lookups.',
                'Sellers explore keywords and niches, check a product’s profit with NL/BE VAT and KOR built in, track products on a watchlist and ask an AI advisor to explain the opportunity in plain language. Sellers who connect their own shop also get their orders, returns and shipments in a shop cockpit.',
            ],
            nl: [
                'BlueScout verzamelt volgens een schema zoektermdata, productrankings en concurrerend aanbod van bol.com en bewaart snapshots, zodat trends over tijd zichtbaar worden in plaats van als losse zoekopdracht.',
                'Verkopers verkennen zoekwoorden en niches, rekenen de winst van een product door met NL/BE-btw en KOR ingebouwd, volgen producten op een watchlist en laten een AI-adviseur de kans in gewone taal uitleggen. Wie de eigen winkel koppelt, ziet ook orders, retouren en zendingen in een shopcockpit.',
            ],
            zh: [
                'BlueScout 按计划采集 bol.com 的搜索词数据、商品排名和竞争报价并保存快照，让趋势随时间清晰呈现，而不是一次性的查询结果。',
                '卖家可以探索关键词和细分市场，用内置荷兰/比利时增值税及 KOR 规则的计算器核算利润，把商品加入关注清单，并让 AI 顾问用通俗语言解读机会。绑定自有店铺的卖家，还可以在店铺驾驶舱中查看订单、退货和发货。',
            ],
        },
        archIntro: {
            en: 'A Next.js application on Vercel with Supabase Postgres. Eighteen scheduled jobs collect marketplace data and build trend snapshots; row-level security keeps every seller’s data separate.',
            nl: 'Een Next.js-applicatie op Vercel met Supabase Postgres. Achttien geplande taken verzamelen marketplace-data en bouwen trendsnapshots; row-level security houdt de data van elke verkoper gescheiden.',
            zh: '基于 Vercel 的 Next.js 应用，搭配 Supabase Postgres。18 个定时任务负责采集平台数据并生成趋势快照；行级安全策略（RLS）确保每位卖家的数据相互隔离。',
        },
        arch: [
            { title: COL.users, items: [{ en: 'Sellers', nl: 'Verkopers', zh: '卖家' }, { en: '6 languages', nl: '6 talen', zh: '6 种语言' }] },
            { title: COL.app, items: ['Next.js 16 on Vercel', { en: 'Profit calculator', nl: 'Winstcalculator', zh: '利润计算器' }, { en: 'AI advisor', nl: 'AI-adviseur', zh: 'AI 顾问' }] },
            { title: COL.jobs, items: ['18 Vercel cron jobs', { en: 'Keyword discovery', nl: 'Zoekwoorden ontdekken', zh: '关键词发现' }, { en: 'Trend snapshots', nl: 'Trendsnapshots', zh: '趋势快照' }, { en: 'Weekly digest', nl: 'Wekelijkse update', zh: '每周摘要' }] },
            { title: COL.data, items: ['Supabase Postgres', { en: 'Row-level security', nl: 'Row-level security', zh: '行级安全（RLS）' }, 'Upstash Redis'] },
            { title: COL.external, items: ['bol.com Retailer API', 'bol.com Marketing Catalog API', 'Google Gemini', 'Stripe', 'Resend'] },
        ],
        stack: [
            { group: G.frontend, items: ['Next.js 16', 'React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'next-intl'] },
            { group: G.data, items: ['Supabase Postgres', { en: 'Row-level security', nl: 'Row-level security', zh: '行级安全（RLS）' }, 'Upstash Redis'] },
            { group: G.ai, items: ['Vercel AI SDK', 'Google Gemini 2.5 Flash'] },
            { group: G.infra, items: ['Vercel', 'Vercel Cron', 'Vitest', 'Playwright'] },
        ],
        features: {
            en: [
                { t: 'Keyword insights', d: 'Search volume, trend and related terms from bol.com data.' },
                { t: 'Niche Finder and Trend Radar', d: 'Rising categories and seasonal themes, built from stored snapshots.' },
                { t: 'Profit calculator', d: 'Commission, shipping, NL/BE VAT and KOR in one margin.' },
                { t: 'AI product advisor', d: 'Explains an opportunity and its risks in plain language.' },
                { t: 'Hijack score', d: 'Shows how likely other sellers are to join a listing.' },
                { t: 'Watchlist and shop cockpit', d: 'Tracked products with a weekly digest, and your own shop’s orders and returns.' },
            ],
            nl: [
                { t: 'Zoekwoordinzichten', d: 'Zoekvolume, trend en gerelateerde termen uit bol.com-data.' },
                { t: 'Niche Finder en Trend Radar', d: 'Opkomende categorieën en seizoensthema’s op basis van bewaarde snapshots.' },
                { t: 'Winstcalculator', d: 'Commissie, verzending, NL/BE-btw en KOR in één marge.' },
                { t: 'AI-productadviseur', d: 'Legt een kans en de risico’s uit in gewone taal.' },
                { t: 'Hijackscore', d: 'Laat zien hoe waarschijnlijk het is dat andere verkopers aanhaken.' },
                { t: 'Watchlist en shopcockpit', d: 'Gevolgde producten met een wekelijkse update, plus orders en retouren van uw eigen winkel.' },
            ],
            zh: [
                { t: '关键词洞察', d: '基于 bol.com 数据的搜索量、趋势和相关词。' },
                { t: '细分市场发现与趋势雷达', d: '根据历史快照识别上升品类和季节性主题。' },
                { t: '利润计算器', d: '佣金、运费、荷兰/比利时增值税和 KOR 一并计算。' },
                { t: 'AI 选品顾问', d: '用通俗语言解释机会与风险。' },
                { t: '跟卖风险评分', d: '评估其他卖家跟卖同一商品的可能性。' },
                { t: '关注清单与店铺驾驶舱', d: '关注商品每周摘要，以及自有店铺的订单与退货。' },
            ],
        },
        impact: {
            en: [
                'Live at bluescout.nl with paid subscription plans and a free trial',
                'Marketplace data collected and stored over time instead of one-off lookups',
                'Each seller’s shop data isolated with row-level security and per-seller API credentials',
                'AI input sanitised and rate-limited',
                'Available in Dutch, English, German, French, Polish and Chinese',
            ],
            nl: [
                'Live op bluescout.nl met betaalde abonnementen en een gratis proefperiode',
                'Marketplace-data wordt over tijd verzameld en bewaard, niet als losse zoekopdracht',
                'Winkeldata per verkoper gescheiden met row-level security en eigen API-gegevens',
                'AI-invoer wordt opgeschoond en begrensd',
                'Beschikbaar in het Nederlands, Engels, Duits, Frans, Pools en Chinees',
            ],
            zh: [
                '已在 bluescout.nl 上线，提供付费订阅和免费试用',
                '平台数据长期采集留存，而非一次性查询',
                '通过行级安全策略和卖家专属 API 凭证隔离每位卖家的店铺数据',
                'AI 输入经过清洗并设有调用频率限制',
                '支持荷兰语、英语、德语、法语、波兰语和中文',
            ],
        },
        shots: [{ src: '/img/products/bluescout.webp', alt: { en: 'BlueScout website', nl: 'Website van BlueScout', zh: 'BlueScout 网站' } }],
        liveNote: {
            en: 'BlueScout is live with a free trial.',
            nl: 'BlueScout is live, met een gratis proefperiode.',
            zh: 'BlueScout 已上线，提供免费试用。',
        },
        services: ['custom-software', 'ai-automation'],
        metaDesc: {
            en: 'Case study: BlueScout, an AI product-research SaaS for bol.com sellers built on Next.js, Supabase and the bol.com APIs.',
            nl: 'Case: BlueScout, een AI-tool voor productonderzoek voor bol.com-verkopers, gebouwd met Next.js, Supabase en de bol.com-API’s.',
            zh: '案例：BlueScout，面向 bol.com 卖家的 AI 选品 SaaS，基于 Next.js、Supabase 和 bol.com API 构建。',
        },
    },
    {
        slug: 'verkoopmate',
        product: 'verkoopmate',
        name: 'Verkoopmate',
        status: 'live',
        url: 'https://verkoopmate.nl',
        sector: { en: 'E-commerce · Finance', nl: 'E-commerce · Financiën', zh: '电商 · 财务' },
        title: {
            en: 'Every bol.com order gets its VAT invoice, automatically',
            nl: 'Elke bol.com-order krijgt automatisch zijn btw-factuur',
            zh: '每一笔 bol.com 订单都自动开出增值税发票',
        },
        summary: {
            en: 'An invoicing SaaS that syncs bol.com shipments, generates sequentially numbered VAT invoices, uploads them to bol.com and emails them to the buyer — with credit notes for returns and a VAT report.',
            nl: 'Een facturatie-SaaS die bol.com-zendingen synchroniseert, doorlopend genummerde btw-facturen maakt, ze uploadt naar bol.com en mailt naar de koper — met creditnota’s bij retouren en een btw-rapport.',
            zh: '一款开票 SaaS：同步 bol.com 发货记录，生成连续编号的增值税发票，上传至 bol.com 并邮件发送给买家；退货自动开具红字发票，并提供增值税报表。',
        },
        challenge: {
            en: [
                'bol.com does not send VAT invoices on behalf of external sellers. Business buyers expect one, and every invoice must have a unique, sequential number and the correct VAT.',
                'Buyer addresses are anonymised and invoices have to be delivered through bol.com’s relay within a set period. Doing this by hand means opening every order, building a PDF and emailing it — and returns need credit notes too.',
            ],
            nl: [
                'bol.com verstuurt geen btw-facturen namens externe verkopers. Zakelijke kopers verwachten er wel een, en elke factuur moet een uniek, doorlopend nummer en de juiste btw hebben.',
                'Adressen van kopers zijn geanonimiseerd en facturen moeten binnen een vaste termijn via de relay van bol.com worden afgeleverd. Handmatig betekent dat elke order openen, een pdf maken en mailen — en retouren vragen ook nog om creditnota’s.',
            ],
            zh: [
                'bol.com 不会代第三方卖家开具增值税发票。企业买家需要发票，而每张发票都必须有唯一且连续的编号和正确的税额。',
                '买家地址经过匿名处理，发票必须在规定期限内通过 bol.com 的中转邮箱送达。手工处理意味着逐单打开、制作 PDF、发送邮件，退货时还要另开红字发票。',
            ],
        },
        solution: {
            en: [
                'Verkoopmate connects to the seller’s bol.com account through the Retailer API and syncs shipments in the background. For each shipment it generates a VAT invoice PDF with the seller’s logo and sequential numbering.',
                'A scheduler uploads the invoice to bol.com, where the buyer can download it, and an email queue delivers it to the anonymised relay address. Returns produce credit notes automatically, and a VAT report summarises everything for the tax return.',
            ],
            nl: [
                'Verkoopmate koppelt via de Retailer API met het bol.com-account van de verkoper en synchroniseert zendingen op de achtergrond. Voor elke zending maakt het een btw-factuur als pdf, met het logo van de verkoper en doorlopende nummering.',
                'Een planner uploadt de factuur naar bol.com, waar de koper hem kan downloaden, en een e-mailwachtrij levert hem af op het geanonimiseerde relay-adres. Retouren leveren automatisch creditnota’s op en een btw-rapport vat alles samen voor de aangifte.',
            ],
            zh: [
                'Verkoopmate 通过 Retailer API 连接卖家的 bol.com 账户，在后台同步发货记录，并为每笔发货生成带卖家 Logo、连续编号的增值税发票 PDF。',
                '调度程序将发票上传到 bol.com 供买家下载，邮件队列同时把发票发送到匿名中转邮箱。退货会自动生成红字发票，增值税报表则汇总所有数据，方便报税。',
            ],
        },
        archIntro: {
            en: 'A pnpm monorepo with a Next.js application and a separate, typed client for the bol.com Retailer API. Sync, invoice scheduling and email delivery run as background processes next to the web app.',
            nl: 'Een pnpm-monorepo met een Next.js-applicatie en een aparte, getypeerde client voor de bol.com Retailer API. Synchronisatie, factuurplanning en e-mailbezorging draaien als achtergrondprocessen naast de webapp.',
            zh: '采用 pnpm monorepo，包含一个 Next.js 应用和一个独立的、带类型定义的 bol.com Retailer API 客户端。同步、发票调度和邮件投递作为后台进程与 Web 应用并行运行。',
        },
        arch: [
            { title: COL.users, items: [{ en: 'bol.com sellers', nl: 'bol.com-verkopers', zh: 'bol.com 卖家' }, { en: 'Admin', nl: 'Beheerder', zh: '管理员' }] },
            { title: COL.app, items: ['Next.js 15 (Server Actions)', 'NextAuth', { en: 'PDF generation', nl: 'Pdf-generatie', zh: 'PDF 生成' }] },
            { title: COL.jobs, items: [{ en: 'Shipment sync', nl: 'Zendingsync', zh: '发货同步' }, { en: 'Invoice scheduler', nl: 'Factuurplanner', zh: '发票调度' }, { en: 'Email queue', nl: 'E-mailwachtrij', zh: '邮件队列' }] },
            { title: COL.data, items: ['PostgreSQL + Prisma', { en: 'Encrypted bol.com credentials', nl: 'Versleutelde bol.com-gegevens', zh: '加密的 bol.com 凭证' }] },
            { title: COL.external, items: ['bol.com Retailer API v10', 'SMTP relay', 'Mollie', 'Stripe', 'Sentry'] },
        ],
        stack: [
            { group: G.frontend, items: ['Next.js 15', 'React 19', 'TypeScript'] },
            { group: G.backend, items: ['Server Actions', 'NextAuth', 'pdfkit', 'nodemailer', 'pino'] },
            { group: G.data, items: ['PostgreSQL', 'Prisma', 'Upstash Redis'] },
            { group: G.infra, items: ['Railway', 'Docker', 'Sentry', 'pnpm workspaces'] },
        ],
        features: {
            en: [
                { t: 'Shipment sync', d: 'New bol.com shipments are picked up automatically.' },
                { t: 'VAT invoices', d: 'PDF invoices with sequential numbering, your logo and per-country VAT rates.' },
                { t: 'Delivery to the buyer', d: 'Uploaded to bol.com and emailed to the anonymised relay address.' },
                { t: 'Credit notes', d: 'Generated for returns, linked to the original invoice.' },
                { t: 'VAT report', d: 'An overview and export for your VAT return.' },
                { t: 'Subscriptions', d: 'Trial and paid plans with iDEAL and card via Mollie and Stripe.' },
            ],
            nl: [
                { t: 'Synchronisatie van zendingen', d: 'Nieuwe bol.com-zendingen worden automatisch opgehaald.' },
                { t: 'Btw-facturen', d: 'Pdf-facturen met doorlopende nummering, uw logo en btw-tarieven per land.' },
                { t: 'Levering aan de koper', d: 'Geüpload naar bol.com en gemaild naar het geanonimiseerde relay-adres.' },
                { t: 'Creditnota’s', d: 'Aangemaakt bij retouren, gekoppeld aan de oorspronkelijke factuur.' },
                { t: 'Btw-rapport', d: 'Een overzicht en export voor uw btw-aangifte.' },
                { t: 'Abonnementen', d: 'Proefperiode en betaalde plannen met iDEAL en kaart via Mollie en Stripe.' },
            ],
            zh: [
                { t: '发货同步', d: '自动获取 bol.com 新的发货记录。' },
                { t: '增值税发票', d: '连续编号、带您 Logo、按国家适用税率的 PDF 发票。' },
                { t: '送达买家', d: '上传至 bol.com，并发送到匿名中转邮箱。' },
                { t: '红字发票', d: '退货时自动生成，并关联原始发票。' },
                { t: '增值税报表', d: '用于申报增值税的汇总与导出。' },
                { t: '订阅计费', d: '试用及付费套餐，支持通过 Mollie 和 Stripe 使用 iDEAL 和银行卡付款。' },
            ],
        },
        impact: {
            en: [
                'In production since version 1.0 in December 2025',
                'Invoice creation and delivery run without manual steps once a shop is connected',
                'bol.com credentials encrypted with AES-256-GCM; every record scoped to its own account',
                'CSRF protection, rate limiting, verified webhooks and redacted logs',
                'Available in Dutch, English, French and Chinese',
            ],
            nl: [
                'In productie sinds versie 1.0 in december 2025',
                'Facturen maken en afleveren gebeurt zonder handwerk zodra een winkel is gekoppeld',
                'bol.com-gegevens versleuteld met AES-256-GCM; elk record hoort bij één account',
                'CSRF-bescherming, rate limiting, geverifieerde webhooks en afgeschermde logs',
                'Beschikbaar in het Nederlands, Engels, Frans en Chinees',
            ],
            zh: [
                '自 2025 年 12 月发布 1.0 版起正式运行',
                '店铺绑定后，开票和送达全程无需人工操作',
                'bol.com 凭证使用 AES-256-GCM 加密，每条数据都归属于对应账户',
                '具备 CSRF 防护、请求限流、Webhook 签名校验和日志脱敏',
                '支持荷兰语、英语、法语和中文',
            ],
        },
        shots: [
            { src: '/img/cases/verkoopmate/dashboard-zendingen.webp', alt: { en: 'Shipments dashboard', nl: 'Dashboard met zendingen', zh: '发货管理面板' } },
            { src: '/img/cases/verkoopmate/voorbeeld-btw-factuur.webp', alt: { en: 'Example VAT invoice', nl: 'Voorbeeld van een btw-factuur', zh: '增值税发票示例' } },
            { src: '/img/cases/verkoopmate/retouren-creditnota.webp', alt: { en: 'Returns and credit notes', nl: 'Retouren en creditnota’s', zh: '退货与红字发票' } },
            { src: '/img/cases/verkoopmate/btw-rapport.webp', alt: { en: 'VAT report', nl: 'Btw-rapport', zh: '增值税报表' } },
        ],
        liveNote: {
            en: 'Verkoopmate is live with a free trial.',
            nl: 'Verkoopmate is live, met een gratis proefperiode.',
            zh: 'Verkoopmate 已上线，提供免费试用。',
        },
        services: ['ai-automation', 'api-integration', 'custom-software'],
        metaDesc: {
            en: 'Case study: Verkoopmate automates VAT invoices and credit notes for bol.com sellers with the Retailer API, Next.js and PostgreSQL.',
            nl: 'Case: Verkoopmate automatiseert btw-facturen en creditnota’s voor bol.com-verkopers met de Retailer API, Next.js en PostgreSQL.',
            zh: '案例：Verkoopmate 基于 Retailer API、Next.js 和 PostgreSQL，为 bol.com 卖家自动开具增值税发票和红字发票。',
        },
    },
    {
        slug: 'ai-email-assistant',
        name: 'AI Email Assistant',
        status: 'dev',
        sector: { en: 'Hospitality · AI automation', nl: 'Hospitality · AI-automatisering', zh: '酒店业 · AI 自动化' },
        title: {
            en: 'An AI inbox assistant that drafts, while people decide',
            nl: 'Een AI-inboxassistent die voorbereidt, terwijl mensen beslissen',
            zh: 'AI 负责起草，人来做决定的智能收件箱助手',
        },
        summary: {
            en: 'An email assistant for small and medium-sized hotels: it classifies guest emails and drafts replies only from the hotel’s approved facts. Staff edit and approve; the reply is saved as an Outlook draft and a person sends it.',
            nl: 'Een e-mailassistent voor kleine en middelgrote hotels: hij classificeert gastmails en schrijft conceptantwoorden uitsluitend op basis van goedgekeurde hotelinformatie. Medewerkers passen aan en keuren goed; het antwoord wordt een concept in Outlook en een mens verstuurt het.',
            zh: '一款面向中小型酒店的邮件助手：对宾客邮件自动分类，并仅依据酒店审核过的信息起草回复。员工修改并批准后，回复保存为 Outlook 草稿，由人工发送。',
        },
        challenge: {
            en: [
                'Hotel reception teams answer the same questions every day — check-in times, parking, breakfast, cancellations — in several languages, between guests at the desk.',
                'Generic AI tools are risky here: they can invent facts about prices or policies and some send email automatically. A hotel needs answers grounded in its own information and a person accountable for every message.',
            ],
            nl: [
                'Receptieteams beantwoorden elke dag dezelfde vragen — inchecktijden, parkeren, ontbijt, annuleringen — in meerdere talen, tussen de gasten aan de balie door.',
                'Algemene AI-tools zijn hier riskant: ze kunnen feiten over prijzen of voorwaarden verzinnen en sommige versturen zelf e-mail. Een hotel heeft antwoorden nodig die op eigen informatie zijn gebaseerd, en een mens die voor elk bericht verantwoordelijk is.',
            ],
            zh: [
                '酒店前台每天都要用多种语言回答同样的问题——入住时间、停车、早餐、取消预订——还要同时接待前台的客人。',
                '通用 AI 工具在这里风险很大：它们可能编造价格或政策信息，有些还会自动发送邮件。酒店需要基于自身信息的回答，并且每封邮件都要有人负责。',
            ],
        },
        solution: {
            en: [
                'The assistant reads the inbox through Microsoft Graph, classifies each email and drafts a reply using only facts from the hotel’s knowledge base, with citations and a “check before you approve” list of anything it could not answer.',
                'A receptionist edits and approves the draft, which is saved as a reply draft in Outlook. By design the application requests no permission to send mail and has no send function: a person always presses send.',
            ],
            nl: [
                'De assistent leest de inbox via Microsoft Graph, classificeert elke e-mail en schrijft een concept met uitsluitend feiten uit de kennisbank van het hotel, met bronvermelding en een lijst ‘controleer vóór goedkeuring’ voor alles wat hij niet kon beantwoorden.',
                'Een receptionist past het concept aan en keurt het goed, waarna het als antwoordconcept in Outlook staat. De applicatie vraagt bewust geen toestemming om e-mail te versturen en heeft geen verzendfunctie: een mens drukt altijd zelf op verzenden.',
            ],
            zh: [
                '助手通过 Microsoft Graph 读取收件箱，对每封邮件分类，并仅使用酒店知识库中的信息起草回复，附上信息来源，同时列出“批准前请核实”的未能回答事项。',
                '前台人员修改并批准草稿后，回复会保存为 Outlook 草稿。应用在设计上不申请发信权限，也没有发送功能：始终由人亲自点击发送。',
            ],
        },
        archIntro: {
            en: 'A Next.js frontend in Dutch and English proxies to a Python FastAPI backend with a job worker. Microsoft 365 access goes through the official Graph API; AI calls are isolated so a demo can run fully offline.',
            nl: 'Een Next.js-frontend in het Nederlands en Engels praat via een proxy met een Python FastAPI-backend met een job worker. Toegang tot Microsoft 365 loopt via de officiële Graph API; AI-aanroepen zijn afgeschermd zodat een demo volledig offline kan draaien.',
            zh: 'Next.js 前端（荷兰语和英语）通过代理连接 Python FastAPI 后端及任务处理进程。Microsoft 365 访问通过官方 Graph API 完成；AI 调用相互隔离，演示模式可完全离线运行。',
        },
        arch: [
            { title: COL.users, items: [{ en: 'Reception staff', nl: 'Receptie', zh: '前台人员' }, { en: 'Hotel manager', nl: 'Hotelmanager', zh: '酒店经理' }] },
            { title: COL.app, items: ['Next.js 16 (NL/EN)', 'FastAPI', { en: 'Approval workflow', nl: 'Goedkeuringsflow', zh: '审批流程' }] },
            { title: COL.jobs, items: [{ en: 'Inbox sync worker', nl: 'Inbox-synchronisatie', zh: '收件箱同步' }, { en: 'Classification', nl: 'Classificatie', zh: '邮件分类' }, { en: 'Draft generation', nl: 'Concepten schrijven', zh: '草稿生成' }, { en: 'Retention purge', nl: 'Automatische opschoning', zh: '到期数据清除' }] },
            { title: COL.data, items: ['PostgreSQL 16', { en: 'Knowledge base', nl: 'Kennisbank', zh: '知识库' }, { en: 'Encrypted tokens', nl: 'Versleutelde tokens', zh: '加密令牌' }, { en: 'Audit log', nl: 'Auditlog', zh: '审计日志' }] },
            { title: COL.external, items: [{ en: 'Microsoft Graph (drafts only)', nl: 'Microsoft Graph (alleen concepten)', zh: 'Microsoft Graph（仅草稿）' }, 'OpenAI API'] },
        ],
        stack: [
            { group: G.frontend, items: ['Next.js 16', 'TypeScript', 'Tailwind CSS'] },
            { group: G.backend, items: ['Python', 'FastAPI', 'SQLAlchemy 2', 'Alembic', 'MSAL'] },
            { group: G.data, items: ['PostgreSQL 16'] },
            { group: G.ai, items: ['OpenAI SDK', { en: 'Deterministic offline mock for demos', nl: 'Offline mock voor demo’s', zh: '演示用离线模拟' }] },
            { group: G.infra, items: ['Docker Compose', 'pytest', 'Vitest', 'Playwright'] },
        ],
        features: {
            en: [
                { t: 'Prioritised inbox', d: 'To do, approved and done, with urgent emails first.' },
                { t: 'Grounded drafts', d: 'Replies use only the hotel’s approved facts, with citations.' },
                { t: '“Check before you approve”', d: 'Lists information the assistant could not find instead of guessing.' },
                { t: 'Prompt-injection guardrails', d: 'Suspicious instructions inside emails are flagged for staff.' },
                { t: 'Knowledge base editor', d: 'The hotel maintains the facts the assistant may use.' },
                { t: 'Privacy controls', d: 'PII redaction, encrypted tokens, audit log and automatic retention purge.' },
            ],
            nl: [
                { t: 'Geprioriteerde inbox', d: 'Te doen, goedgekeurd en afgerond, met urgente e-mails bovenaan.' },
                { t: 'Onderbouwde concepten', d: 'Antwoorden gebruiken alleen goedgekeurde hotelinformatie, met bronvermelding.' },
                { t: '‘Controleer vóór goedkeuring’', d: 'Noemt informatie die de assistent niet kon vinden, in plaats van te gokken.' },
                { t: 'Bescherming tegen prompt injection', d: 'Verdachte instructies in e-mails worden gemarkeerd voor medewerkers.' },
                { t: 'Kennisbankeditor', d: 'Het hotel beheert de feiten die de assistent mag gebruiken.' },
                { t: 'Privacymaatregelen', d: 'Afscherming van persoonsgegevens, versleutelde tokens, auditlog en automatische opschoning.' },
            ],
            zh: [
                { t: '按优先级排列的收件箱', d: '分为待处理、已批准和已完成，紧急邮件置顶。' },
                { t: '有据可依的草稿', d: '回复只使用酒店审核过的信息，并注明出处。' },
                { t: '“批准前请核实”', d: '列出助手找不到的信息，而不是凭空猜测。' },
                { t: '防提示词注入', d: '邮件中可疑的指令会被标记，提醒员工注意。' },
                { t: '知识库编辑器', d: '由酒店自行维护助手可使用的信息。' },
                { t: '隐私保护', d: '个人信息脱敏、令牌加密、审计日志及到期自动清除。' },
            ],
        },
        impact: {
            en: [
                'Status: in development — not yet in use by hotels; a public demo is being prepared',
                'Cannot send email: no send permission is requested and no send function exists',
                'Every draft is traceable to the facts it used',
                'Microsoft Graph and OpenAI paths are covered by automated tests with mocked responses',
                'The same pattern applies to any business with a busy shared inbox',
            ],
            nl: [
                'Status: in ontwikkeling — nog niet in gebruik bij hotels; een publieke demo is in voorbereiding',
                'Kan geen e-mail versturen: er wordt geen verzendrecht gevraagd en er is geen verzendfunctie',
                'Elk concept is herleidbaar tot de feiten die het gebruikte',
                'Microsoft Graph- en OpenAI-paden zijn afgedekt met geautomatiseerde tests met gesimuleerde antwoorden',
                'Hetzelfde patroon werkt voor elk bedrijf met een drukke gedeelde inbox',
            ],
            zh: [
                '状态：开发中——尚未在酒店实际使用，公开演示正在准备中',
                '无法发送邮件：既不申请发信权限，也没有发送功能',
                '每一份草稿都能追溯到所引用的信息',
                'Microsoft Graph 与 OpenAI 调用路径均有基于模拟响应的自动化测试覆盖',
                '同样的模式适用于任何共享邮箱繁忙的企业',
            ],
        },
        shots: [],
        liveNote: {
            en: 'This project is in development. Ask us for a walkthrough of the demo.',
            nl: 'Dit project is in ontwikkeling. Vraag ons gerust om een rondleiding door de demo.',
            zh: '该项目仍在开发中，欢迎联系我们预约演示讲解。',
        },
        services: ['ai-automation', 'api-integration'],
        metaDesc: {
            en: 'Case study: an AI email assistant for hotels that drafts grounded replies in Outlook while staff stay in control. Built with FastAPI, Next.js and Microsoft Graph.',
            nl: 'Case: een AI-e-mailassistent voor hotels die onderbouwde conceptantwoorden in Outlook klaarzet terwijl medewerkers de controle houden. Gebouwd met FastAPI, Next.js en Microsoft Graph.',
            zh: '案例：面向酒店的 AI 邮件助手，在 Outlook 中生成有据可依的回复草稿，由员工掌控发送。基于 FastAPI、Next.js 和 Microsoft Graph 构建。',
        },
    },
];

export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug)!;
