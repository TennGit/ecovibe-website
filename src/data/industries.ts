import type { L } from '../i18n';
import type { Point, QA } from './services';

// Industry landing pages. Every claim points at something we built (see products.ts / cases.ts).
export interface Industry {
    slug: string;
    icon: string;
    name: L;
    short: L;
    h1: L;
    lead: L;
    pains: L<Point[]>;
    build: L<Point[]>;
    proofIntro: L;
    products: string[]; // product slugs
    cases: string[]; // case-study slugs
    services: string[]; // service slugs
    need: string; // contact form preselect
    faq: L<QA[]>;
    metaTitle: L;
    metaDesc: L;
}

const ic = (inner: string) =>
    `<svg class="svc-icon" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#E3EEE6"/><g fill="none" stroke="#12312B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;

export const industries: Industry[] = [
    {
        slug: 'e-commerce',
        icon: ic('<path d="M15 17h4l3.5 16h14l3-11H21"/><circle cx="24" cy="38.5" r="2"/><circle cx="34" cy="38.5" r="2"/><circle cx="31" cy="26.5" r="2.4" fill="#E0A23B" stroke="none"/>'),
        name: { en: 'E-commerce', nl: 'E-commerce', zh: '电商' },
        short: {
            en: 'For bol.com and TikTok Shop sellers: stock, orders, invoices and product research without spreadsheets.',
            nl: 'Voor bol.com- en TikTok Shop-verkopers: voorraad, orders, facturen en productonderzoek zonder spreadsheets.',
            zh: '面向 bol.com 和 TikTok Shop 卖家：库存、订单、发票和选品，不再依赖表格。',
        },
        h1: {
            en: 'Software for marketplace sellers, <span class="gradient-text">built by people who run it</span>',
            nl: 'Software voor marketplace-verkopers, <span class="gradient-text">gebouwd door wie het zelf draait</span>',
            zh: '为平台卖家打造的软件，<span class="gradient-text">出自亲自运营它的团队</span>',
        },
        lead: {
            en: 'We build and operate three SaaS products for bol.com sellers. If you sell on bol.com or TikTok Shop, you can use them directly — or we build the integration your business needs on the same foundations.',
            nl: 'We bouwen en beheren drie SaaS-producten voor bol.com-verkopers. Verkoopt u via bol.com of TikTok Shop, dan kunt u ze direct gebruiken — of we bouwen op dezelfde basis de koppeling die uw bedrijf nodig heeft.',
            zh: '我们自主开发并运营三款面向 bol.com 卖家的 SaaS 产品。如果您在 bol.com 或 TikTok Shop 上销售，可以直接使用；也可以在同样的技术基础上，为您定制所需的集成。',
        },
        pains: {
            en: [
                { t: 'Stock is kept per shop', d: 'Several shops or marketplaces each have their own stock figure, and overselling is a matter of time.' },
                { t: 'Invoices are made by hand', d: 'Buyers are anonymised, yet every order needs a correct VAT invoice delivered through bol.com.' },
                { t: 'Picking from screens and paper', d: 'Orders are copied into lists and shipping labels are created one at a time.' },
                { t: 'Choosing products is guesswork', d: 'Search demand, competition and the margin after fees and VAT are hard to see.' },
            ],
            nl: [
                { t: 'Voorraad per winkel', d: 'Meerdere winkels of marketplaces hebben elk hun eigen voorraadstand, en oververkoop is een kwestie van tijd.' },
                { t: 'Facturen maken met de hand', d: 'Kopers zijn geanonimiseerd, toch heeft elke order een correcte btw-factuur via bol.com nodig.' },
                { t: 'Picken van scherm en papier', d: 'Orders worden overgenomen in lijstjes en verzendlabels één voor één aangemaakt.' },
                { t: 'Productkeuze op gevoel', d: 'Zoekvraag, concurrentie en de marge na kosten en btw zijn lastig te overzien.' },
            ],
            zh: [
                { t: '库存按店铺分散管理', d: '多个店铺或平台各有一套库存数字，超卖只是时间问题。' },
                { t: '发票靠手工开具', d: '买家信息是匿名的，但每笔订单仍需要通过 bol.com 交付一张正确的增值税发票。' },
                { t: '拣货靠屏幕和纸张', d: '订单要抄到清单上，物流面单只能一张张生成。' },
                { t: '选品全凭感觉', d: '搜索需求、竞争程度以及扣除费用和增值税后的利润都难以看清。' },
            ],
        },
        build: {
            en: [
                { t: 'One stock ledger across shops', d: 'Several bol.com shops plus TikTok Shop in one order queue, with stock reserved against a single ledger (BlueSKU).' },
                { t: 'Automatic VAT invoices', d: 'Shipments are synced, invoices and credit notes are created and delivered through bol.com (Verkoopmate).' },
                { t: 'Picking lists and labels', d: 'Device-locked picking lists and bol.com VVB shipping labels in bulk (BlueSKU).' },
                { t: 'Product research on bol.com data', d: 'Keyword and niche insights, trend snapshots and a profit calculator with NL/BE VAT and KOR (BlueScout).' },
                { t: 'Custom integrations', d: 'Connections between the bol.com Retailer API, TikTok Shop and your own webshop, ERP or accounting software.' },
            ],
            nl: [
                { t: 'Eén voorraadadministratie voor alle winkels', d: 'Meerdere bol.com-winkels plus TikTok Shop in één orderwachtrij, met voorraad gereserveerd in één administratie (BlueSKU).' },
                { t: 'Automatische btw-facturen', d: 'Zendingen worden gesynchroniseerd, facturen en creditnota’s aangemaakt en via bol.com afgeleverd (Verkoopmate).' },
                { t: 'Picklijsten en labels', d: 'Picklijsten per apparaat en bol.com VVB-verzendlabels in bulk (BlueSKU).' },
                { t: 'Productonderzoek op bol.com-data', d: 'Zoekwoord- en nicheinzichten, trendsnapshots en een winstcalculator met NL/BE-btw en KOR (BlueScout).' },
                { t: 'Koppelingen op maat', d: 'Verbindingen tussen de bol.com Retailer API, TikTok Shop en uw eigen webshop, ERP of boekhoudsoftware.' },
            ],
            zh: [
                { t: '多店铺共用一本库存账', d: '多个 bol.com 店铺和 TikTok Shop 的订单汇入同一队列，库存在统一账本中预留（BlueSKU）。' },
                { t: '自动开具增值税发票', d: '自动同步发货数据，生成发票和红字发票，并通过 bol.com 交付给买家（Verkoopmate）。' },
                { t: '拣货单与面单', d: '按设备锁定的拣货单，批量生成 bol.com VVB 物流面单（BlueSKU）。' },
                { t: '基于 bol.com 数据选品', d: '关键词与细分市场洞察、趋势快照，以及内置荷兰/比利时增值税和 KOR 规则的利润计算器（BlueScout）。' },
                { t: '定制集成', d: '打通 bol.com Retailer API、TikTok Shop 与您自己的网店、ERP 或财务软件。' },
            ],
        },
        proofIntro: {
            en: 'All three products are live and use the bol.com APIs every day.',
            nl: 'Alle drie de producten zijn live en gebruiken dagelijks de bol.com-API’s.',
            zh: '这三款产品均已上线，每天都在调用 bol.com 的 API。',
        },
        products: ['bluesku', 'verkoopmate', 'bluescout'],
        cases: ['bluesku', 'verkoopmate', 'bluescout'],
        services: ['api-integration', 'custom-software', 'web-development'],
        need: 'api',
        faq: {
            en: [
                { q: 'Can I use your products instead of a custom build?', a: 'Yes. BlueSKU, Verkoopmate and BlueScout each have their own subscription. A custom build only makes sense when your process really differs, and we will tell you if a product already covers it.' },
                { q: 'Do you work with marketplaces other than bol.com?', a: 'BlueSKU already syncs TikTok Shop orders and Amazon support is in preparation. For other platforms we build the integration on their official API.' },
                { q: 'Who owns a custom integration?', a: 'You do. Code, documentation and access are handed over as agreed in the quote, and we can maintain it under a support agreement.' },
            ],
            nl: [
                { q: 'Kan ik jullie producten gebruiken in plaats van maatwerk?', a: 'Ja. BlueSKU, Verkoopmate en BlueScout hebben elk een eigen abonnement. Maatwerk is alleen zinvol als uw proces echt afwijkt, en we zeggen het eerlijk als een product het al afdekt.' },
                { q: 'Werken jullie ook met andere marketplaces dan bol.com?', a: 'BlueSKU synchroniseert al orders van TikTok Shop en Amazon is in voorbereiding. Voor andere platforms bouwen we de koppeling op hun officiële API.' },
                { q: 'Van wie is een koppeling op maat?', a: 'Van u. Code, documentatie en toegang worden overgedragen zoals in de offerte afgesproken, en we kunnen het onderhouden met een supportovereenkomst.' },
            ],
            zh: [
                { q: '可以直接用你们的产品，而不是定制开发吗？', a: '可以。BlueSKU、Verkoopmate 和 BlueScout 都有各自的订阅方案。只有当您的流程确实与众不同时，定制开发才有意义；如果现有产品已经能满足需求，我们会如实告诉您。' },
                { q: '除了 bol.com，你们还支持其他平台吗？', a: 'BlueSKU 已经可以同步 TikTok Shop 订单，Amazon 正在接入中。对于其他平台，我们会基于其官方 API 开发集成。' },
                { q: '定制集成归谁所有？', a: '归您所有。代码、文档和访问权限按报价中的约定移交，也可以签订维护协议由我们持续维护。' },
            ],
        },
        metaTitle: {
            en: 'Software for bol.com & TikTok Shop Sellers | EcoVibe',
            nl: 'Software voor bol.com- en TikTok Shop-verkopers | EcoVibe',
            zh: '面向 bol.com 与 TikTok Shop 卖家的软件 | EcoVibe',
        },
        metaDesc: {
            en: 'Stock sync, automatic VAT invoices, picking and product research for bol.com and TikTok Shop sellers — from three live SaaS products and custom integrations.',
            nl: 'Voorraadsynchronisatie, automatische btw-facturen, picken en productonderzoek voor bol.com- en TikTok Shop-verkopers — met drie live SaaS-producten en koppelingen op maat.',
            zh: '为 bol.com 和 TikTok Shop 卖家提供库存同步、自动增值税发票、拣货与选品工具——三款已上线的 SaaS 产品，外加定制集成。',
        },
    },
    {
        slug: 'logistics',
        icon: ic('<path d="M13 20.5h18v14H13z"/><path d="M31 25h6.5l4.5 5v4.5H31"/><circle cx="19" cy="37" r="2.6"/><circle cx="36" cy="37" r="2.6"/><path d="M17 25.5h6" stroke="#E0A23B"/>'),
        name: { en: 'Logistics', nl: 'Logistiek', zh: '物流仓储' },
        short: {
            en: 'For fulfilment centres and 3PL warehouses: picking, labels, stock per client and a portal your clients log in to.',
            nl: 'Voor fulfilmentcentra en 3PL-magazijnen: picken, labels, voorraad per klant en een portaal waar uw klanten zelf inloggen.',
            zh: '面向履约中心和第三方物流仓库：拣货、面单、按客户管理库存，以及供客户自助登录的门户。',
        },
        h1: {
            en: 'Warehouse software that <span class="gradient-text">your clients can see into</span>',
            nl: 'Magazijnsoftware waar <span class="gradient-text">uw klanten zelf in meekijken</span>',
            zh: '让<span class="gradient-text">您的客户也能看得见</span>的仓储软件',
        },
        lead: {
            en: 'BlueSKU, our warehouse management system, runs picking, shipping labels and stock for several shops and gives each 3PL client their own portal. We use the same building blocks for logistics companies that need something of their own.',
            nl: 'BlueSKU, ons magazijnbeheersysteem, regelt picken, verzendlabels en voorraad voor meerdere winkels en geeft elke 3PL-klant een eigen portaal. Met dezelfde bouwstenen werken we voor logistieke bedrijven die iets eigens nodig hebben.',
            zh: '我们的仓储管理系统 BlueSKU 负责多店铺的拣货、物流面单和库存管理，并为每个 3PL 客户提供独立门户。对于需要专属系统的物流企业，我们使用同样的技术模块来构建。',
        },
        pains: {
            en: [
                { t: 'Clients email for every stock question', d: 'Stock levels, inbound shipments and order status are asked for by email and answered by hand.' },
                { t: 'Paper picking lists', d: 'Two people can pick the same order, and mistakes surface only at the packing table.' },
                { t: 'Labels one at a time', d: 'Shipping labels are created per order in each marketplace’s own screen.' },
                { t: 'Client data in one big file', d: 'Stock of several clients is mixed in shared spreadsheets, with no clear separation.' },
            ],
            nl: [
                { t: 'Klanten mailen voor elke voorraadvraag', d: 'Voorraad, inslag en orderstatus worden per mail gevraagd en handmatig beantwoord.' },
                { t: 'Picklijsten op papier', d: 'Twee mensen kunnen dezelfde order picken en fouten komen pas aan de paktafel boven.' },
                { t: 'Labels één voor één', d: 'Verzendlabels worden per order aangemaakt in het scherm van elke marketplace.' },
                { t: 'Klantdata in één groot bestand', d: 'Voorraad van meerdere klanten staat door elkaar in gedeelde spreadsheets, zonder duidelijke scheiding.' },
            ],
            zh: [
                { t: '客户每个库存问题都要发邮件', d: '库存、入库和订单状态都靠邮件询问，再由人工逐一回复。' },
                { t: '纸质拣货单', d: '两个人可能拣同一笔订单，错误要到打包台才被发现。' },
                { t: '面单只能逐张生成', d: '物流面单要在各平台自己的后台按订单逐一创建。' },
                { t: '客户数据混在一个大文件里', d: '多个客户的库存混在共享表格中，没有清晰的隔离。' },
            ],
        },
        build: {
            en: [
                { t: 'Client portal with your branding', d: 'Each 3PL client logs in to see inbound shipments, stock, orders and reports — under your brand, not ours.' },
                { t: 'Device-locked picking', d: 'A picking list belongs to the device that started it, so orders are not picked twice.' },
                { t: 'Labels in bulk', d: 'bol.com VVB shipping labels and QR codes for a whole batch at once.' },
                { t: 'Separation per client', d: 'Multi-tenant data model with isolation enforced in the database and covered by tests.' },
                { t: 'Integrations with your systems', d: 'Marketplaces, webshops and carriers connected through their official APIs, with retries and logging.' },
            ],
            nl: [
                { t: 'Klantportaal in uw huisstijl', d: 'Elke 3PL-klant logt in voor inslag, voorraad, orders en rapportages — onder uw merk, niet het onze.' },
                { t: 'Picken per apparaat', d: 'Een picklijst hoort bij het apparaat dat hem startte, zodat orders niet dubbel gepickt worden.' },
                { t: 'Labels in bulk', d: 'bol.com VVB-verzendlabels en QR-codes voor een hele batch tegelijk.' },
                { t: 'Scheiding per klant', d: 'Multi-tenant datamodel met isolatie afgedwongen in de database en afgedekt met tests.' },
                { t: 'Koppelingen met uw systemen', d: 'Marketplaces, webshops en vervoerders verbonden via hun officiële API’s, met retries en logging.' },
            ],
            zh: [
                { t: '带您品牌的客户门户', d: '每个 3PL 客户都可以登录查看入库、库存、订单和报表——使用您的品牌，而不是我们的。' },
                { t: '按设备锁定的拣货', d: '拣货单归属于开始操作的设备，避免同一订单被重复拣货。' },
                { t: '批量生成面单', d: '一次为整批订单生成 bol.com VVB 物流面单和二维码。' },
                { t: '按客户隔离数据', d: '多租户数据模型，在数据库层面强制隔离，并有测试覆盖。' },
                { t: '与您的系统集成', d: '通过官方 API 对接电商平台、网店和承运商，带重试机制和日志记录。' },
            ],
        },
        proofIntro: {
            en: 'BlueSKU is live at bluesku.nl and hosted in Amsterdam.',
            nl: 'BlueSKU draait live op bluesku.nl en wordt gehost in Amsterdam.',
            zh: 'BlueSKU 已在 bluesku.nl 上线，托管于阿姆斯特丹。',
        },
        products: ['bluesku'],
        cases: ['bluesku'],
        services: ['custom-software', 'api-integration'],
        need: 'software',
        faq: {
            en: [
                { q: 'Can we use BlueSKU as it is?', a: 'Yes, if your warehouse works mainly with bol.com and TikTok Shop orders. For other order sources or carriers we can extend it or build a separate system.' },
                { q: 'Can our clients see each other’s data?', a: 'No. Each client only sees its own data; the separation is enforced in the database itself, not only in the screens.' },
                { q: 'Can the portal carry our brand?', a: 'Yes. The client portal supports white-label branding, so your clients see your logo and colours.' },
            ],
            nl: [
                { q: 'Kunnen we BlueSKU gebruiken zoals het is?', a: 'Ja, als uw magazijn vooral met bol.com- en TikTok Shop-orders werkt. Voor andere orderbronnen of vervoerders kunnen we het uitbreiden of een apart systeem bouwen.' },
                { q: 'Kunnen onze klanten elkaars data zien?', a: 'Nee. Elke klant ziet alleen zijn eigen data; de scheiding wordt in de database zelf afgedwongen, niet alleen in de schermen.' },
                { q: 'Kan het portaal ons merk dragen?', a: 'Ja. Het klantportaal ondersteunt white-label branding, zodat uw klanten uw logo en kleuren zien.' },
            ],
            zh: [
                { q: '我们可以直接使用 BlueSKU 吗？', a: '可以，前提是您的仓库主要处理 bol.com 和 TikTok Shop 的订单。如果有其他订单来源或承运商，我们可以扩展它，或者单独开发一套系统。' },
                { q: '我们的客户能看到彼此的数据吗？', a: '不能。每个客户只能看到自己的数据，隔离在数据库层面强制执行，而不仅仅是在界面上隐藏。' },
                { q: '门户可以使用我们的品牌吗？', a: '可以。客户门户支持白标品牌设置，您的客户看到的是您的 logo 和配色。' },
            ],
        },
        metaTitle: {
            en: 'Software for 3PL & Fulfilment Warehouses | EcoVibe',
            nl: 'Software voor 3PL en fulfilment | Magazijnbeheer | EcoVibe',
            zh: '面向第三方物流与履约仓库的软件 | EcoVibe',
        },
        metaDesc: {
            en: 'Warehouse software for 3PL and fulfilment: device-locked picking, bulk bol.com labels, stock separated per client and a white-label client portal.',
            nl: 'Magazijnsoftware voor 3PL en fulfilment: picken per apparaat, bol.com-labels in bulk, voorraad gescheiden per klant en een white-label klantportaal.',
            zh: '面向 3PL 和履约仓库的仓储软件：按设备锁定拣货、批量生成 bol.com 面单、按客户隔离库存，以及白标客户门户。',
        },
    },
    {
        slug: 'professional-services',
        icon: ic('<rect x="15" y="20" width="26" height="18" rx="2.5"/><path d="M23 20v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/><path d="M15 27.5h26"/><circle cx="28" cy="27.5" r="2.4" fill="#E0A23B" stroke="none"/>'),
        name: { en: 'Professional services', nl: 'Zakelijke dienstverlening', zh: '专业服务' },
        short: {
            en: 'For firms that answer clients all day: inbox assistants, document intake and client portals — with people in control.',
            nl: 'Voor bedrijven die de hele dag klanten te woord staan: inboxassistenten, documentverwerking en klantportalen — met mensen aan het stuur.',
            zh: '面向整天都在回复客户的企业：收件箱助手、文档录入和客户门户——始终由人把控。',
        },
        h1: {
            en: 'Less time in the inbox, <span class="gradient-text">more time for clients</span>',
            nl: 'Minder tijd in de inbox, <span class="gradient-text">meer tijd voor klanten</span>',
            zh: '少花时间在收件箱，<span class="gradient-text">多花时间陪客户</span>',
        },
        lead: {
            en: 'Agencies, consultancies, offices and hospitality teams lose hours to repeat questions and retyping documents. We build assistants that prepare the work from your own information, while a person reviews and sends.',
            nl: 'Bureaus, adviseurs, kantoren en hospitalityteams verliezen uren aan terugkerende vragen en overtypen. We bouwen assistenten die het werk voorbereiden vanuit uw eigen informatie, terwijl een mens controleert en verstuurt.',
            zh: '代理机构、咨询公司、事务所和酒店团队，每天都在重复问答和录入文档上耗费大量时间。我们打造的助手基于您自己的资料把工作准备好，再由人审核并发送。',
        },
        pains: {
            en: [
                { t: 'The same questions, every day', d: 'Opening hours, prices, procedures and status updates are answered by hand, often in several languages.' },
                { t: 'Documents are typed over', d: 'Information from emails and PDFs is re-entered into a CRM, case file or spreadsheet.' },
                { t: 'Clients ask “what’s the status?”', d: 'Because they can’t see progress, they email or call — and someone has to look it up.' },
                { t: 'AI feels risky', d: 'Generic tools can invent facts and some send email by themselves; that is not acceptable with clients.' },
            ],
            nl: [
                { t: 'Elke dag dezelfde vragen', d: 'Openingstijden, prijzen, procedures en statusupdates worden handmatig beantwoord, vaak in meerdere talen.' },
                { t: 'Documenten worden overgetypt', d: 'Informatie uit e-mails en pdf’s wordt opnieuw ingevoerd in een CRM, dossier of spreadsheet.' },
                { t: 'Klanten vragen “hoe staat het ervoor?”', d: 'Omdat ze de voortgang niet zien, mailen of bellen ze — en iemand moet het opzoeken.' },
                { t: 'AI voelt riskant', d: 'Algemene tools kunnen feiten verzinnen en sommige versturen zelf e-mail; dat kan niet bij klanten.' },
            ],
            zh: [
                { t: '每天都是同样的问题', d: '营业时间、价格、流程和进度更新都靠人工回复，而且常常要用多种语言。' },
                { t: '文档靠人工重新录入', d: '邮件和 PDF 里的信息需要再录入到 CRM、案卷或表格中。' },
                { t: '客户总在问“进展如何？”', d: '客户看不到进度，只能发邮件或打电话——然后有人得去查。' },
                { t: '担心 AI 不靠谱', d: '通用工具可能编造信息，有些还会自动发邮件；面对客户，这是不能接受的。' },
            ],
        },
        build: {
            en: [
                { t: 'Inbox assistant with approval', d: 'Classifies incoming email and drafts replies only from your approved information, with sources. A person edits and sends.' },
                { t: 'Document intake', d: 'Key data from emails, forms and PDFs extracted into your systems, with a check step where it matters.' },
                { t: 'Client portal', d: 'Clients see status, documents and next steps themselves instead of asking by email.' },
                { t: 'Integrations with Microsoft 365 and your tools', d: 'Built on official APIs such as Microsoft Graph, with tokens encrypted at rest.' },
                { t: 'Guardrails by design', d: 'Prompt-injection checks, audit logs and no training on your data.' },
            ],
            nl: [
                { t: 'Inboxassistent met goedkeuring', d: 'Classificeert binnenkomende mail en schrijft conceptantwoorden uitsluitend uit uw goedgekeurde informatie, met bronnen. Een mens past aan en verstuurt.' },
                { t: 'Documentverwerking', d: 'Kerngegevens uit e-mails, formulieren en pdf’s in uw systemen, met een controlestap waar dat nodig is.' },
                { t: 'Klantportaal', d: 'Klanten zien zelf status, documenten en vervolgstappen in plaats van ernaar te mailen.' },
                { t: 'Koppelingen met Microsoft 365 en uw tools', d: 'Gebouwd op officiële API’s zoals Microsoft Graph, met tokens versleuteld opgeslagen.' },
                { t: 'Vangrails in het ontwerp', d: 'Controle op prompt injection, auditlogs en geen training op uw data.' },
            ],
            zh: [
                { t: '需人工审批的收件箱助手', d: '自动分类来信，仅依据您审核过的信息起草回复并附上来源。由人修改并发送。' },
                { t: '文档录入', d: '从邮件、表单和 PDF 中提取关键数据写入您的系统，关键环节设有人工核对。' },
                { t: '客户门户', d: '客户可以自行查看进度、文件和下一步，无需再发邮件询问。' },
                { t: '对接 Microsoft 365 及您的工具', d: '基于 Microsoft Graph 等官方 API 构建，令牌加密存储。' },
                { t: '设计层面的安全护栏', d: '提示词注入检测、审计日志，且不使用您的数据训练模型。' },
            ],
        },
        proofIntro: {
            en: 'Our email assistant is being built first for hotels. It is in development and labelled as such; the same approach fits any team that answers recurring client questions.',
            nl: 'Onze e-mailassistent wordt eerst voor hotels gebouwd. Hij is in ontwikkeling en zo gelabeld; dezelfde aanpak past bij elk team dat terugkerende klantvragen beantwoordt.',
            zh: '我们的邮件助手首先面向酒店开发，目前仍在开发中，并已如实标注。同样的思路适用于任何需要回答重复客户问题的团队。',
        },
        products: [],
        cases: ['ai-email-assistant'],
        services: ['ai-automation', 'custom-software', 'api-integration'],
        need: 'ai',
        faq: {
            en: [
                { q: 'Will the assistant reply to clients on its own?', a: 'Not unless you want it to. Our default is that the assistant prepares and a person approves; the email assistant we are building cannot send email at all.' },
                { q: 'Where is our client data processed?', a: 'We choose providers per project and prefer EU hosting. Sensitive fields can be masked before they reach an AI model, and every processor is listed for your GDPR records.' },
                { q: 'How do we start?', a: 'With a free discovery call, or with an Automation Scan (€395) if you want a written roadmap and quote first.' },
            ],
            nl: [
                { q: 'Gaat de assistent zelf klanten antwoorden?', a: 'Alleen als u dat wilt. Standaard bereidt de assistent voor en keurt een mens goed; de e-mailassistent die we bouwen kan helemaal geen e-mail versturen.' },
                { q: 'Waar worden onze klantgegevens verwerkt?', a: 'We kiezen leveranciers per project en geven de voorkeur aan EU-hosting. Gevoelige velden kunnen worden gemaskeerd voordat ze een AI-model bereiken, en elke verwerker wordt vastgelegd voor uw AVG-administratie.' },
                { q: 'Hoe beginnen we?', a: 'Met een gratis kennismakingsgesprek, of met een automatiseringsscan (€395) als u eerst een schriftelijke roadmap en offerte wilt.' },
            ],
            zh: [
                { q: '助手会自己回复客户吗？', a: '除非您希望如此。我们默认由助手准备、由人审批；我们正在开发的邮件助手在设计上根本不具备发信功能。' },
                { q: '我们的客户数据在哪里处理？', a: '我们按项目选择服务商，优先欧盟托管。敏感字段可以在发送给 AI 模型之前脱敏，所有数据处理方都会登记，方便您履行 GDPR 义务。' },
                { q: '从哪里开始？', a: '先预约一次免费咨询通话；如果希望先拿到书面路线图和报价，可以选择 €395 的自动化诊断。' },
            ],
        },
        metaTitle: {
            en: 'AI Automation for Professional Services | EcoVibe',
            nl: 'AI-automatisering voor zakelijke dienstverlening | EcoVibe',
            zh: '面向专业服务企业的 AI 自动化 | EcoVibe',
        },
        metaDesc: {
            en: 'Inbox assistants that draft from your own information, document intake and client portals for agencies, offices and hospitality — with human approval.',
            nl: 'Inboxassistenten die schrijven vanuit uw eigen informatie, documentverwerking en klantportalen voor bureaus, kantoren en hospitality — met menselijke goedkeuring.',
            zh: '为代理机构、事务所和酒店业提供基于自有资料起草回复的收件箱助手、文档录入和客户门户——全程人工把关。',
        },
    },
    {
        slug: 'small-businesses',
        icon: ic('<path d="M15 25l13-9 13 9"/><path d="M18 23.5V39h20V23.5"/><rect x="25" y="30" width="6" height="9" rx="1"/><circle cx="34" cy="28" r="2.2" fill="#E0A23B" stroke="none"/>'),
        name: { en: 'Small businesses', nl: 'Kleine bedrijven', zh: '小型企业' },
        short: {
            en: 'A website that brings in enquiries and a few smart automations — at fixed prices, without an IT department.',
            nl: 'Een website die aanvragen oplevert en een paar slimme automatiseringen — tegen vaste prijzen, zonder IT-afdeling.',
            zh: '一个能带来询盘的网站，加上几项实用的自动化——固定价格，无需 IT 部门。',
        },
        h1: {
            en: 'Technology that pays off <span class="gradient-text">for a small team</span>',
            nl: 'Technologie die zich terugverdient <span class="gradient-text">voor een klein team</span>',
            zh: '<span class="gradient-text">小团队</span>也用得起、用得值的技术',
        },
        lead: {
            en: 'You don’t need a big IT project. Most small businesses need a fast website, a working contact form and one or two automations that save hours each week. We quote a fixed price and keep it simple.',
            nl: 'U heeft geen groot IT-project nodig. De meeste kleine bedrijven hebben een snelle website, een werkend contactformulier en één of twee automatiseringen nodig die elke week uren besparen. We werken met een vaste prijs en houden het eenvoudig.',
            zh: '您不需要大型 IT 项目。大多数小企业需要的，是一个快速的网站、一个真正能用的联系表单，以及一两项每周能省下好几个小时的自动化。我们报固定价格，一切从简。',
        },
        pains: {
            en: [
                { t: 'The website brings in nothing', d: 'It is slow, hard to find in Google and the contact form ends up in a mail client — or nowhere.' },
                { t: 'Admin eats the evenings', d: 'Quotes, invoices and follow-ups are done by hand after the real work is finished.' },
                { t: 'No one to ask', d: 'There is no IT person, and agencies quote big projects for small questions.' },
                { t: 'Unclear prices', d: 'You don’t know what something should cost until the invoice arrives.' },
            ],
            nl: [
                { t: 'De website levert niets op', d: 'Hij is traag, slecht vindbaar in Google en het contactformulier opent een mailprogramma — of doet niets.' },
                { t: 'Administratie kost de avonden', d: 'Offertes, facturen en opvolging gebeuren handmatig nadat het echte werk klaar is.' },
                { t: 'Niemand om het aan te vragen', d: 'Er is geen IT’er, en bureaus offreren grote projecten voor kleine vragen.' },
                { t: 'Onduidelijke prijzen', d: 'U weet pas wat iets kost als de factuur binnenkomt.' },
            ],
            zh: [
                { t: '网站带不来任何生意', d: '加载慢、在 Google 上搜不到，联系表单要么跳到邮件客户端，要么干脆没反应。' },
                { t: '行政工作占满晚上', d: '报价、开票和跟进都要在正事做完后手动处理。' },
                { t: '没人可以请教', d: '公司没有 IT 人员，而外包机构对小问题也报大项目的价。' },
                { t: '价格不透明', d: '直到收到账单，您才知道一件事到底要花多少钱。' },
            ],
        },
        build: {
            en: [
                { t: 'A fast, findable website', d: 'From a one-page site to a multi-page site in several languages, with SEO basics, structured data and a contact form that really sends.' },
                { t: 'Automation Scan (€395)', d: 'We map your processes, pick the automations with the best payback and give you a written roadmap and quote.' },
                { t: 'Small automations', d: 'Enquiries into a spreadsheet or CRM, automatic confirmations, reminders and simple reports.' },
                { t: 'A tech lead on call', d: 'A fixed monthly arrangement for advice, small changes and checking quotes from other suppliers.' },
            ],
            nl: [
                { t: 'Een snelle, vindbare website', d: 'Van een onepager tot een meertalige website met meerdere pagina’s, met SEO-basis, gestructureerde data en een contactformulier dat echt verstuurt.' },
                { t: 'Automatiseringsscan (€395)', d: 'We brengen uw processen in kaart, kiezen de automatiseringen die zich het snelst terugverdienen en geven een schriftelijke roadmap en offerte.' },
                { t: 'Kleine automatiseringen', d: 'Aanvragen naar een spreadsheet of CRM, automatische bevestigingen, herinneringen en eenvoudige rapportages.' },
                { t: 'Een tech lead op afroep', d: 'Een vaste maandafspraak voor advies, kleine aanpassingen en het beoordelen van offertes van andere leveranciers.' },
            ],
            zh: [
                { t: '快速、易被搜到的网站', d: '从单页网站到多语言多页网站，包含 SEO 基础、结构化数据，以及真正能发出去的联系表单。' },
                { t: '自动化诊断（€395）', d: '我们梳理您的业务流程，挑出回报最快的自动化项目，并提供书面路线图和报价。' },
                { t: '小型自动化', d: '询盘自动写入表格或 CRM、自动确认邮件、提醒和简单报表。' },
                { t: '随叫随到的技术负责人', d: '按月固定合作，提供咨询、小改动，以及帮您审核其他供应商的报价。' },
            ],
        },
        proofIntro: {
            en: 'WijsGekozen is a content site we built and run ourselves, with automated publishing and structured data for search.',
            nl: 'WijsGekozen is een contentsite die we zelf bouwen en beheren, met geautomatiseerd publiceren en gestructureerde data voor zoekmachines.',
            zh: 'WijsGekozen 是我们自主开发并运营的内容网站，具备自动发布流程和面向搜索引擎的结构化数据。',
        },
        products: ['wijsgekozen'],
        cases: [],
        services: ['web-development', 'ai-automation', 'tech-consulting'],
        need: 'web',
        faq: {
            en: [
                { q: 'What does a website cost?', a: 'A one-page site starts at €350–500 and a multi-page business site at a fixed quote; see the pricing on the web development page. Prices exclude VAT.' },
                { q: 'Is the Automation Scan worth it for a small business?', a: 'It is meant for exactly that: a few hours of our time to find the one or two automations worth doing. The fee is credited if the project starts within 60 days.' },
                { q: 'What happens after launch?', a: 'Bugs are fixed free of charge for 30 days. After that you can choose a maintenance agreement or pay per change.' },
            ],
            nl: [
                { q: 'Wat kost een website?', a: 'Een onepager begint bij €350–500 en een zakelijke website met meerdere pagina’s krijgt een vaste offerte; zie de prijzen op de pagina webontwikkeling. Prijzen zijn exclusief btw.' },
                { q: 'Is de automatiseringsscan de moeite waard voor een klein bedrijf?', a: 'Daar is hij juist voor: een paar uur van onze tijd om de één of twee automatiseringen te vinden die het waard zijn. Het bedrag wordt verrekend als het project binnen 60 dagen start.' },
                { q: 'Wat gebeurt er na livegang?', a: 'Bugs lossen we 30 dagen kosteloos op. Daarna kiest u voor een onderhoudsovereenkomst of betaalt u per aanpassing.' },
            ],
            zh: [
                { q: '做一个网站要多少钱？', a: '单页网站 €350–500 起，多页企业网站按固定报价；详见网站开发页面的价格表。价格不含增值税。' },
                { q: '自动化诊断对小企业值得吗？', a: '它正是为此设计的：用我们几个小时的时间，帮您找出真正值得做的一两项自动化。如果项目在 60 天内启动，诊断费用可抵扣项目款。' },
                { q: '上线之后怎么办？', a: '上线后 30 天内免费修复 bug。之后您可以选择签订维护协议，或按次付费修改。' },
            ],
        },
        metaTitle: {
            en: 'Websites & Automation for Small Businesses | EcoVibe',
            nl: 'Website laten maken en automatiseren voor kleine bedrijven | EcoVibe',
            zh: '面向小型企业的网站与自动化 | EcoVibe',
        },
        metaDesc: {
            en: 'Fast websites with a contact form that really sends, an Automation Scan for €395 and small automations at fixed prices — for small businesses without IT staff.',
            nl: 'Snelle websites met een contactformulier dat echt verstuurt, een automatiseringsscan van €395 en kleine automatiseringen tegen vaste prijzen — voor kleine bedrijven zonder IT-afdeling.',
            zh: '为没有 IT 人员的小型企业提供：快速网站与真正可用的联系表单、€395 自动化诊断，以及固定价格的小型自动化。',
        },
    },
];
