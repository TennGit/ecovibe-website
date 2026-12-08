import type { L } from '../i18n';

export interface QA { q: string; a: string }
export interface Point { t: string; d: string }

export interface Service {
    slug: string;
    icon: string;
    name: L;
    short: L;
    h1: L;
    lead: L;
    problems: L<Point[]>;
    deliverables: L<string[]>;
    proof: string[]; // case-study slugs
    faq: L<QA[]>;
    metaDesc: L;
}

const ic = (inner: string) =>
    `<svg class="svc-icon" viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="28" fill="#E3EEE6"/><g fill="none" stroke="#12312B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;

export const services: Service[] = [
    {
        slug: 'ai-automation',
        icon: ic('<path d="M17.5 25.5a11 11 0 0 1 19.3-6.3"/><path d="M37.5 14v5.5H32"/><path d="M38.5 30.5a11 11 0 0 1-19.3 6.3"/><path d="M18.5 42v-5.5H24"/><circle cx="28" cy="28" r="3.6" fill="#E0A23B" stroke="none"/>'),
        name: { en: 'AI Automation', nl: 'AI-automatisering', zh: 'AI 自动化' },
        short: {
            en: 'Email triage, document extraction, reporting and AI assistants that work inside your existing tools — with a human in control.',
            nl: 'E-mailtriage, documentverwerking, rapportages en AI-assistenten in uw bestaande tools — met een mens aan het stuur.',
            zh: '邮件分拣、文档信息提取、自动报表和 AI 助手，嵌入您现有的工具中运行，关键决策始终由人把关。',
        },
        h1: {
            en: 'AI automation that <span class="gradient-text">takes work off your plate</span>',
            nl: 'AI-automatisering die <span class="gradient-text">werk uit handen neemt</span>',
            zh: '让 AI <span class="gradient-text">接手重复性工作</span>',
        },
        lead: {
            en: 'We automate the repetitive parts of your operation — the inbox, the PDFs, the spreadsheets — and keep people in charge of every decision that matters.',
            nl: 'We automatiseren het repetitieve deel van uw werk — de inbox, de pdf’s, de spreadsheets — en houden mensen verantwoordelijk voor elke beslissing die ertoe doet.',
            zh: '我们把收件箱、PDF、表格这类重复性工作自动化，同时让每一个关键决定都由人来做。',
        },
        problems: {
            en: [
                { t: 'The shared inbox never empties', d: 'The same questions arrive every day and someone answers them by hand.' },
                { t: 'Data is typed over from PDFs', d: 'Invoices, orders and forms are read and re-entered into another system.' },
                { t: 'Reports take a day to assemble', d: 'Figures are copied from three tools into a spreadsheet every week.' },
                { t: 'Knowledge lives in people’s heads', d: 'New staff ask the same questions because procedures are hard to find.' },
            ],
            nl: [
                { t: 'De gedeelde inbox raakt nooit leeg', d: 'Elke dag komen dezelfde vragen binnen en iemand beantwoordt ze handmatig.' },
                { t: 'Gegevens worden overgetypt uit pdf’s', d: 'Facturen, orders en formulieren worden gelezen en opnieuw ingevoerd.' },
                { t: 'Rapportages kosten een dag', d: 'Elke week worden cijfers uit drie tools naar een spreadsheet gekopieerd.' },
                { t: 'Kennis zit in hoofden', d: 'Nieuwe collega’s stellen steeds dezelfde vragen omdat procedures lastig te vinden zijn.' },
            ],
            zh: [
                { t: '共享邮箱永远处理不完', d: '每天都有相同的问题，需要有人逐封手动回复。' },
                { t: '数据靠人工从 PDF 里抄', d: '发票、订单和表单要先看一遍，再录入另一个系统。' },
                { t: '做一份报表要花一整天', d: '每周都要把三个系统里的数字复制到同一张表格里。' },
                { t: '经验只存在于员工脑中', d: '流程文档难找，新员工总在问同样的问题。' },
            ],
        },
        deliverables: {
            en: [
                'Email classification and reply drafts grounded in your own approved information',
                'Extraction of data from invoices, orders and forms into your systems',
                'Scheduled reports and alerts built from the data you already have',
                'Internal assistants that answer from your documents, with sources',
                'Human-in-the-loop approval, audit logs and guardrails against prompt injection',
                'Privacy by design: data minimisation, EU hosting where possible, no training on your data',
            ],
            nl: [
                'E-mailclassificatie en conceptantwoorden op basis van uw eigen goedgekeurde informatie',
                'Gegevens uit facturen, orders en formulieren automatisch in uw systemen',
                'Geplande rapportages en signaleringen op basis van data die u al heeft',
                'Interne assistenten die antwoorden vanuit uw documenten, met bronvermelding',
                'Menselijke goedkeuring, auditlogs en beveiliging tegen prompt injection',
                'Privacy by design: dataminimalisatie, waar mogelijk EU-hosting, geen training op uw data',
            ],
            zh: [
                '邮件自动分类，并依据您审核过的资料生成回复草稿',
                '从发票、订单和表单中提取数据并写入您的系统',
                '基于现有数据的定时报表与异常提醒',
                '基于企业内部文档作答并注明出处的内部助手',
                '人工审批环节、审计日志及防提示词注入机制',
                '隐私优先设计：数据最小化，尽可能使用欧盟托管，不用您的数据训练模型',
            ],
        },
        proof: ['ai-email-assistant', 'verkoopmate'],
        faq: {
            en: [
                { q: 'Will AI send messages to my customers on its own?', a: 'Only if you want that. Our default is that AI prepares the work and a person approves it. The AI email assistant we are building cannot send email at all by design.' },
                { q: 'Where is my data processed?', a: 'We choose providers per project and prefer EU hosting. Sensitive fields can be redacted before anything reaches an AI model, and we document every processor for your GDPR records.' },
                { q: 'Where do we start?', a: 'With a free discovery call, or with the €395 Automation Scan if you want a written roadmap and quote first.' },
            ],
            nl: [
                { q: 'Stuurt AI zelfstandig berichten naar mijn klanten?', a: 'Alleen als u dat wilt. Standaard bereidt AI het werk voor en keurt een mens het goed. De AI-e-mailassistent die we bouwen kan bewust helemaal geen e-mail versturen.' },
                { q: 'Waar worden mijn gegevens verwerkt?', a: 'We kiezen per project de leveranciers en geven de voorkeur aan EU-hosting. Gevoelige velden kunnen worden afgeschermd voordat iets een AI-model bereikt, en we documenteren elke verwerker voor uw AVG-administratie.' },
                { q: 'Waar beginnen we?', a: 'Met een gratis kennismakingsgesprek, of met de Automatiseringsscan van €395 als u eerst een schriftelijke roadmap en offerte wilt.' },
            ],
            zh: [
                { q: 'AI 会自己给客户发消息吗？', a: '只有在您需要时才会。我们的默认做法是由 AI 准备、由人审批。我们正在开发的 AI 邮件助手在设计上就完全不具备发信功能。' },
                { q: '我的数据在哪里处理？', a: '我们按项目选择服务商，优先使用欧盟托管。敏感字段可以在发送给 AI 模型之前脱敏，每个数据处理方都会记录在案，方便您履行 GDPR 义务。' },
                { q: '从哪里开始？', a: '先预约一次免费咨询通话；如果希望先拿到书面路线图和报价，可以选择 €395 的自动化诊断。' },
            ],
        },
        metaDesc: {
            en: 'AI automation for SMEs in the Netherlands: email triage, document extraction, reporting and AI assistants with human approval. Automation Scan €395.',
            nl: 'AI-automatisering voor het mkb: e-mailtriage, documentverwerking, rapportages en AI-assistenten met menselijke controle. Automatiseringsscan €395.',
            zh: '为荷兰中小企业提供 AI 自动化：邮件分拣、文档提取、自动报表和人工把关的 AI 助手。自动化诊断 €395。',
        },
    },
    {
        slug: 'custom-software',
        icon: ic('<rect x="14.5" y="16.5" width="27" height="23" rx="3"/><path d="M14.5 22.5h27"/><rect x="19" y="29" width="4" height="6" rx="1" fill="#E0A23B" stroke="none"/><path d="M27 35v-8M33 35v-4"/>'),
        name: { en: 'Custom Software', nl: 'Maatwerk software', zh: '定制软件' },
        short: {
            en: 'Portals, internal systems and SaaS platforms built around how your business actually works — and maintained after launch.',
            nl: 'Portalen, interne systemen en SaaS-platforms die passen bij hoe uw bedrijf echt werkt — en onderhouden na livegang.',
            zh: '围绕您真实的业务方式打造客户门户、内部系统和 SaaS 平台，上线后持续维护。',
        },
        h1: {
            en: 'Custom software that <span class="gradient-text">fits your operation</span>',
            nl: 'Maatwerk software die <span class="gradient-text">past bij uw bedrijf</span>',
            zh: '<span class="gradient-text">贴合业务</span>的定制软件',
        },
        lead: {
            en: 'When off-the-shelf tools force workarounds, we design and build the system you need — the same way we build and run our own SaaS products.',
            nl: 'Als standaardsoftware tot omwegen dwingt, ontwerpen en bouwen we het systeem dat u nodig heeft — op dezelfde manier als onze eigen SaaS-producten.',
            zh: '当现成软件只能让您绕路时，我们为您设计并开发真正需要的系统——方法与我们开发和运营自有 SaaS 产品完全一致。',
        },
        problems: {
            en: [
                { t: 'Spreadsheets have become the system', d: 'Critical data lives in files that break, conflict and cannot be shared safely.' },
                { t: 'Standard software almost fits', d: 'You pay for features you don’t use and work around the ones you need.' },
                { t: 'Customers email for every update', d: 'Order status, documents and stock levels should be self-service.' },
                { t: 'An idea for a SaaS product', d: 'You need a technical partner to build a secure, billable first version.' },
            ],
            nl: [
                { t: 'Spreadsheets zijn het systeem geworden', d: 'Kritieke data staat in bestanden die breken, botsen en niet veilig te delen zijn.' },
                { t: 'Standaardsoftware past bijna', d: 'U betaalt voor functies die u niet gebruikt en werkt om de functies heen die u mist.' },
                { t: 'Klanten mailen voor elke update', d: 'Orderstatus, documenten en voorraad zouden selfservice moeten zijn.' },
                { t: 'Een idee voor een SaaS-product', d: 'U zoekt een technische partner voor een veilige eerste versie met betalingen.' },
            ],
            zh: [
                { t: '表格成了核心系统', d: '关键数据散落在容易出错、互相冲突、无法安全共享的文件里。' },
                { t: '标准软件“差一点”合适', d: '为用不到的功能付费，真正需要的功能却要绕着走。' },
                { t: '客户事事都要发邮件询问', d: '订单状态、文件和库存本应让客户自助查询。' },
                { t: '有一个 SaaS 产品构想', d: '需要技术伙伴开发出安全、可收费的第一个版本。' },
            ],
        },
        deliverables: {
            en: [
                'Requirements turned into a clear scope, data model and fixed quote',
                'Web applications with logins, roles and multi-tenant data isolation',
                'Customer portals and internal dashboards',
                'Subscriptions and payments with Stripe or Mollie',
                'Automated tests, CI/CD and monitoring from day one',
                'Documentation, hand-over and an optional maintenance agreement',
            ],
            nl: [
                'Wensen vertaald naar een heldere scope, datamodel en vaste offerte',
                'Webapplicaties met logins, rollen en multi-tenant scheiding van data',
                'Klantportalen en interne dashboards',
                'Abonnementen en betalingen via Stripe of Mollie',
                'Geautomatiseerde tests, CI/CD en monitoring vanaf dag één',
                'Documentatie, overdracht en een optioneel onderhoudscontract',
            ],
            zh: [
                '把需求梳理成清晰的范围、数据模型和固定报价',
                '带登录、角色权限和多租户数据隔离的 Web 应用',
                '客户门户和内部管理看板',
                '基于 Stripe 或 Mollie 的订阅与支付',
                '从第一天起就具备自动化测试、CI/CD 和监控',
                '完整文档、项目交接，以及可选的维护协议',
            ],
        },
        proof: ['bluesku', 'bluescout', 'verkoopmate'],
        faq: {
            en: [
                { q: 'Who owns the code?', a: 'You do, once the project is paid. The code lives in your repository and the hosting runs on accounts you own.' },
                { q: 'What happens after launch?', a: 'Bug fixes for 30 days are included. After that you can choose a maintenance agreement or call us in when you need changes.' },
                { q: 'Can you work with our existing system?', a: 'Yes. We regularly extend existing software, connect it to new tools or migrate it step by step.' },
            ],
            nl: [
                { q: 'Wie is eigenaar van de code?', a: 'U, zodra het project is betaald. De code staat in uw repository en de hosting draait op accounts die van u zijn.' },
                { q: 'Wat gebeurt er na livegang?', a: 'Bugfixes gedurende 30 dagen zijn inbegrepen. Daarna kiest u voor een onderhoudscontract of schakelt u ons in wanneer u wijzigingen nodig heeft.' },
                { q: 'Kunnen jullie met ons bestaande systeem werken?', a: 'Ja. We breiden regelmatig bestaande software uit, koppelen die aan nieuwe tools of migreren stap voor stap.' },
            ],
            zh: [
                { q: '代码归谁所有？', a: '项目款项结清后归您所有。代码存放在您的代码仓库，服务器托管也使用您名下的账户。' },
                { q: '上线后怎么办？', a: '上线后 30 天内免费修复缺陷。之后可以签订维护协议，也可以在需要修改时再找我们。' },
                { q: '能在我们现有系统的基础上开发吗？', a: '可以。我们经常为现有软件扩展功能、对接新工具，或分步骤完成迁移。' },
            ],
        },
        metaDesc: {
            en: 'Custom software development in the Netherlands: web applications, customer portals and SaaS platforms with tests, CI/CD and maintenance.',
            nl: 'Maatwerk software laten ontwikkelen: webapplicaties, klantportalen en SaaS-platforms met tests, CI/CD en onderhoud.',
            zh: '荷兰定制软件开发：Web 应用、客户门户和 SaaS 平台，配备自动化测试、CI/CD 与后续维护。',
        },
    },
    {
        slug: 'api-integration',
        icon: ic('<circle cx="18" cy="28" r="5"/><circle cx="38" cy="19" r="5"/><circle cx="38" cy="37" r="5"/><path d="M22.5 26l11-5M22.5 30l11 5"/><circle cx="18" cy="28" r="2" fill="#E0A23B" stroke="none"/>'),
        name: { en: 'API Integration', nl: 'API-koppelingen', zh: 'API 集成' },
        short: {
            en: 'Connect marketplaces, webshops, accounting, CRM and carriers so orders, stock and invoices move without copy-paste.',
            nl: 'Koppel marketplaces, webshops, boekhouding, CRM en vervoerders zodat orders, voorraad en facturen vanzelf meegaan.',
            zh: '打通电商平台、网店、财务、CRM 和物流承运商，让订单、库存和发票自动流转，告别复制粘贴。',
        },
        h1: {
            en: 'Integrations that <span class="gradient-text">keep your data in sync</span>',
            nl: 'Koppelingen die <span class="gradient-text">uw data in sync houden</span>',
            zh: '让数据<span class="gradient-text">始终同步</span>的系统集成',
        },
        lead: {
            en: 'We build reliable connections between the systems you already use — with retries, rate-limit handling and logging, because production APIs fail in creative ways.',
            nl: 'We bouwen betrouwbare koppelingen tussen de systemen die u al gebruikt — met retries, rate-limitafhandeling en logging, want productie-API’s falen op creatieve manieren.',
            zh: '我们在您已在使用的系统之间建立可靠的连接——内置重试、限流处理和日志，因为生产环境的 API 总会以意想不到的方式出错。',
        },
        problems: {
            en: [
                { t: 'Orders are copied between systems', d: 'Marketplace orders are re-entered in the warehouse or accounting tool.' },
                { t: 'Stock levels drift apart', d: 'Overselling happens because channels update at different times.' },
                { t: 'Invoices are made by hand', d: 'Each shipment means another document someone has to create and send.' },
                { t: 'An integration breaks silently', d: 'A token expires or an API changes and nobody notices for days.' },
            ],
            nl: [
                { t: 'Orders worden overgezet tussen systemen', d: 'Marketplace-orders worden opnieuw ingevoerd in magazijn- of boekhoudsoftware.' },
                { t: 'Voorraad loopt uit de pas', d: 'Er wordt oververkocht omdat kanalen op verschillende momenten bijwerken.' },
                { t: 'Facturen worden handmatig gemaakt', d: 'Elke zending betekent weer een document dat iemand moet maken en versturen.' },
                { t: 'Een koppeling faalt ongemerkt', d: 'Een token verloopt of een API verandert en niemand merkt het dagenlang.' },
            ],
            zh: [
                { t: '订单在系统间来回复制', d: '平台订单需要重新录入仓储或财务软件。' },
                { t: '各渠道库存对不上', d: '各渠道更新时间不同步，导致超卖。' },
                { t: '发票全靠手工开具', d: '每发一单货，就要有人再做一份单据并发送出去。' },
                { t: '集成悄无声息地失效', d: '令牌过期或 API 变更，好几天都没人发现。' },
            ],
        },
        deliverables: {
            en: [
                'Marketplace integrations: bol.com Retailer API, TikTok Shop, Amazon SP-API',
                'Payments and billing: Stripe, Mollie, iDEAL',
                'Microsoft 365 / Outlook via Microsoft Graph, email via SMTP or Resend',
                'Webhooks, scheduled sync jobs and queues with retries',
                'Encrypted storage of API credentials (AES-256-GCM)',
                'Monitoring and alerts when a sync fails',
            ],
            nl: [
                'Marketplace-koppelingen: bol.com Retailer API, Amazon SP-API, TikTok Shop',
                'Betalingen en facturatie: Stripe, Mollie, iDEAL',
                'Microsoft 365 / Outlook via Microsoft Graph, e-mail via SMTP of Resend',
                'Webhooks, geplande synchronisaties en queues met retries',
                'Versleutelde opslag van API-gegevens (AES-256-GCM)',
                'Monitoring en meldingen als een synchronisatie mislukt',
            ],
            zh: [
                '电商平台集成：bol.com Retailer API、Amazon SP-API、TikTok Shop',
                '支付与计费：Stripe、Mollie、iDEAL',
                '通过 Microsoft Graph 对接 Microsoft 365 / Outlook，通过 SMTP 或 Resend 发送邮件',
                'Webhook、定时同步任务和带重试机制的队列',
                'API 凭证加密存储（AES-256-GCM）',
                '同步失败时的监控与告警',
            ],
        },
        proof: ['bluesku', 'verkoopmate', 'bluescout'],
        faq: {
            en: [
                { q: 'Which systems can you connect?', a: 'Anything with a documented API, webhooks or a reliable export. We have production experience with bol.com, TikTok Shop, Stripe, Mollie and Resend, and build Microsoft 365 integrations on Microsoft Graph.' },
                { q: 'What does an integration cost to run?', a: 'Usually a few euros a month in hosting. We tell you the running costs before you decide.' },
            ],
            nl: [
                { q: 'Welke systemen kunnen jullie koppelen?', a: 'Alles met een gedocumenteerde API, webhooks of een betrouwbare export. We hebben productie-ervaring met bol.com, TikTok Shop, Stripe, Mollie en Resend, en bouwen Microsoft 365-koppelingen op Microsoft Graph.' },
                { q: 'Wat kost een koppeling in gebruik?', a: 'Meestal enkele euro’s per maand aan hosting. U hoort de lopende kosten voordat u beslist.' },
            ],
            zh: [
                { q: '能对接哪些系统？', a: '凡是有文档化 API、Webhook 或可靠导出功能的系统都可以。我们在 bol.com、TikTok Shop、Stripe、Mollie 和 Resend 上都有生产环境经验，也基于 Microsoft Graph 开发 Microsoft 365 集成。' },
                { q: '集成上线后的运行成本是多少？', a: '通常每月只需几欧元的托管费用。我们会在您决定前说明运行成本。' },
            ],
        },
        metaDesc: {
            en: 'API integration in the Netherlands: bol.com, TikTok Shop, Stripe, Mollie and Microsoft 365 connected reliably, with monitoring. From €995.',
            nl: 'API-koppelingen laten bouwen: bol.com, TikTok Shop, Stripe, Mollie en Microsoft 365 betrouwbaar gekoppeld, met monitoring. Vanaf €995.',
            zh: '荷兰 API 集成服务：可靠对接 bol.com、TikTok Shop、Stripe、Mollie 与 Microsoft 365，并配备监控。€995 起。',
        },
    },
    {
        slug: 'web-development',
        icon: ic('<rect x="13.5" y="16.5" width="29" height="23" rx="3"/><path d="M13.5 22.5h29"/><circle cx="17.5" cy="19.5" r=".6" fill="#12312B"/><circle cx="20.5" cy="19.5" r=".6" fill="#12312B"/><rect x="18" y="27" width="9" height="8" rx="1.2" fill="#E0A23B" stroke="none"/><path d="M31 28h7M31 32h5"/>'),
        name: { en: 'Web Development', nl: 'Webontwikkeling', zh: '网站开发' },
        short: {
            en: 'Fast, multilingual websites and webshops that are easy to find on Google and easy to maintain.',
            nl: 'Snelle, meertalige websites en webshops die goed vindbaar zijn in Google en eenvoudig te onderhouden.',
            zh: '加载快速、支持多语言的网站与网店，易于被 Google 收录，也便于日后维护。',
        },
        h1: {
            en: 'Websites that <span class="gradient-text">load fast and get found</span>',
            nl: 'Websites die <span class="gradient-text">snel laden en gevonden worden</span>',
            zh: '<span class="gradient-text">快速加载、容易被找到</span>的网站',
        },
        lead: {
            en: 'From a one-page site to a multilingual webshop: clean code, good search-engine foundations and a fixed price agreed up front.',
            nl: 'Van onepager tot meertalige webshop: nette code, een goede basis voor zoekmachines en een vaste prijs vooraf.',
            zh: '从单页网站到多语言网店：代码规范、搜索引擎基础扎实，价格事先确定。',
        },
        problems: {
            en: [
                { t: 'The current site is slow or outdated', d: 'It doesn’t work well on phones and visitors leave before it loads.' },
                { t: 'Nobody finds you on Google', d: 'Missing titles, structure and language versions keep you out of search results.' },
                { t: 'Updating content needs a developer', d: 'Small text changes turn into support tickets.' },
            ],
            nl: [
                { t: 'De huidige site is traag of verouderd', d: 'Hij werkt slecht op telefoons en bezoekers haken af voordat hij geladen is.' },
                { t: 'Niemand vindt u in Google', d: 'Ontbrekende titels, structuur en taalversies houden u buiten de zoekresultaten.' },
                { t: 'Voor elke tekstwijziging is een developer nodig', d: 'Kleine aanpassingen worden supporttickets.' },
            ],
            zh: [
                { t: '现有网站又慢又旧', d: '在手机上体验差，访客还没等到加载完就离开了。' },
                { t: '在 Google 上搜不到您', d: '缺少标题、结构和多语言版本，网站进不了搜索结果。' },
                { t: '改一段文字都得找开发者', d: '小小的修改也变成了工单。' },
            ],
        },
        deliverables: {
            en: [
                'Responsive design that works on phone, tablet and desktop',
                'Multilingual pages with correct hreflang, canonical URLs and sitemap',
                'Structured data (Organization, Service, FAQ) for richer search results',
                'Contact forms that deliver to your inbox, with spam protection',
                'Webshops with Mollie or Stripe payments and VAT set up correctly',
                'Hosting set up on your own accounts, with SSL and backups',
            ],
            nl: [
                'Responsive design voor telefoon, tablet en desktop',
                'Meertalige pagina’s met correcte hreflang, canonieke URL’s en sitemap',
                'Gestructureerde data (Organization, Service, FAQ) voor rijkere zoekresultaten',
                'Contactformulieren die in uw inbox aankomen, met spambescherming',
                'Webshops met Mollie- of Stripe-betalingen en correct ingestelde btw',
                'Hosting op uw eigen accounts, met SSL en back-ups',
            ],
            zh: [
                '适配手机、平板和电脑的响应式设计',
                '多语言页面，正确设置 hreflang、规范链接和站点地图',
                '结构化数据（Organization、Service、FAQ），获得更丰富的搜索展示',
                '可直接送达您邮箱、带防垃圾机制的联系表单',
                '接入 Mollie 或 Stripe 支付、正确配置增值税的网店',
                '托管在您自己的账户下，配置 SSL 证书和备份',
            ],
        },
        proof: [],
        faq: {
            en: [
                { q: 'Can I edit the site myself?', a: 'Yes. For blogs and frequently changing pages we set up a simple editor; for small sites we can also make changes for you.' },
                { q: 'Are domain and hosting included?', a: 'They are set up on your own accounts so you stay in control. Running costs are usually €0–20 a month and are agreed up front.' },
            ],
            nl: [
                { q: 'Kan ik de site zelf aanpassen?', a: 'Ja. Voor blogs en pagina’s die vaak veranderen richten we een eenvoudige editor in; bij kleine sites kunnen we wijzigingen ook voor u doen.' },
                { q: 'Zijn domein en hosting inbegrepen?', a: 'Die worden op uw eigen accounts ingericht, zodat u de controle houdt. De lopende kosten zijn meestal €0–20 per maand en worden vooraf afgesproken.' },
            ],
            zh: [
                { q: '我能自己修改网站吗？', a: '可以。博客和经常更新的页面我们会配置简单的编辑器；小型网站也可以由我们代为修改。' },
                { q: '域名和托管包含在内吗？', a: '我们会把它们设置在您自己的账户下，方便您掌控。运行费用通常每月 €0–20，事先确认。' },
            ],
        },
        metaDesc: {
            en: 'Website development in the Netherlands: one-page sites from €350, business websites and webshops, multilingual and built to rank.',
            nl: 'Website laten maken: onepagers vanaf €350, bedrijfswebsites en webshops, meertalig en gebouwd om gevonden te worden.',
            zh: '荷兰网站开发：单页网站 €350 起，企业官网与网店，多语言并注重搜索排名。',
        },
    },
    {
        slug: 'tech-consulting',
        icon: ic('<circle cx="28" cy="28" r="12.5"/><path d="M28 19l3.6 9h-7.2z" fill="#E0A23B" stroke="none"/><path d="M24.4 28h7.2L28 37z" fill="#12312B" stroke="none"/>'),
        name: { en: 'Tech Consulting', nl: 'Tech consultancy', zh: '技术顾问' },
        short: {
            en: 'A Fractional Tech Lead for architecture, vendor choices, security reviews and an AI roadmap — without a full-time hire.',
            nl: 'Een Fractional Tech Lead voor architectuur, leverancierskeuzes, securityreviews en een AI-roadmap — zonder vaste aanstelling.',
            zh: '兼职技术负责人：负责架构设计、供应商选型、安全评审和 AI 路线规划，无需全职招聘。',
        },
        h1: {
            en: 'Senior tech leadership, <span class="gradient-text">part-time</span>',
            nl: 'Senior technisch leiderschap, <span class="gradient-text">parttime</span>',
            zh: '资深技术领导力，<span class="gradient-text">按需使用</span>',
        },
        lead: {
            en: 'For businesses without their own CTO: someone who has built and operated production systems, on your side of the table when you choose, buy or build technology.',
            nl: 'Voor bedrijven zonder eigen CTO: iemand die productiesystemen heeft gebouwd en beheerd, aan uw kant van de tafel bij het kiezen, kopen of bouwen van technologie.',
            zh: '适合没有自己 CTO 的企业：一位亲手构建并运营过生产系统的人，在您选择、采购或开发技术时站在您这一边。',
        },
        problems: {
            en: [
                { t: 'Vendor proposals are hard to judge', d: 'Quotes differ by a factor of five and you can’t tell which one is realistic.' },
                { t: 'The system grew without a plan', d: 'Tools were added one by one and nobody owns the overall picture.' },
                { t: 'AI is on the agenda, but where to start?', d: 'You want a realistic roadmap, not a demo that never reaches production.' },
            ],
            nl: [
                { t: 'Voorstellen van leveranciers zijn lastig te beoordelen', d: 'Offertes verschillen een factor vijf en u kunt niet zien welke realistisch is.' },
                { t: 'Het systeem is zonder plan gegroeid', d: 'Tools zijn één voor één toegevoegd en niemand overziet het geheel.' },
                { t: 'AI staat op de agenda, maar waar te beginnen?', d: 'U wilt een realistische roadmap, geen demo die nooit in productie komt.' },
            ],
            zh: [
                { t: '供应商方案难以判断', d: '报价相差五倍，却看不出哪个才切合实际。' },
                { t: '系统在没有规划的情况下不断膨胀', d: '工具一个接一个地加，没有人对整体负责。' },
                { t: 'AI 已列入议程，却不知从何下手', d: '您需要切实可行的路线图，而不是永远上不了线的演示。' },
            ],
        },
        deliverables: {
            en: [
                'Architecture and technology choices, written down as decisions you can revisit',
                'Review of vendor proposals, quotes and contracts',
                'Security and GDPR check of your current setup',
                'An AI roadmap ranked by business value and feasibility',
                'Hands-on support for your developers or freelancers',
                'A monthly planning call and direct contact by email',
            ],
            nl: [
                'Architectuur- en technologiekeuzes, vastgelegd als besluiten die u later kunt toetsen',
                'Beoordeling van voorstellen, offertes en contracten van leveranciers',
                'Security- en AVG-check van uw huidige inrichting',
                'Een AI-roadmap gerangschikt op bedrijfswaarde en haalbaarheid',
                'Praktische ondersteuning van uw developers of freelancers',
                'Een maandelijks planningsgesprek en direct contact per e-mail',
            ],
            zh: [
                '架构与技术选型，并以可回溯的决策记录形式存档',
                '评审供应商方案、报价和合同',
                '对现有系统进行安全与 GDPR 合规检查',
                '按业务价值和可行性排序的 AI 路线图',
                '为您的开发人员或外包团队提供实际支持',
                '每月一次规划会议，并可直接邮件联系',
            ],
        },
        proof: ['bluesku', 'bluescout'],
        faq: {
            en: [
                { q: 'What is included in €750 a month?', a: 'Up to 8 hours a month, one planning call and replies within one business day. Extra hours are €95. Larger engagements are quoted separately.' },
                { q: 'Can I stop at any time?', a: 'Yes, the arrangement runs per month with one month’s notice.' },
            ],
            nl: [
                { q: 'Wat zit er in €750 per maand?', a: 'Tot 8 uur per maand, één planningsgesprek en reactie binnen één werkdag. Extra uren kosten €95. Grotere trajecten krijgen een aparte offerte.' },
                { q: 'Kan ik op elk moment stoppen?', a: 'Ja, de afspraak loopt per maand met een opzegtermijn van één maand.' },
            ],
            zh: [
                { q: '每月 €750 包含哪些内容？', a: '每月最多 8 小时、一次规划会议，一个工作日内回复。超出部分每小时 €95。更大的合作项目另行报价。' },
                { q: '可以随时终止吗？', a: '可以，按月合作，提前一个月通知即可。' },
            ],
        },
        metaDesc: {
            en: 'Fractional Tech Lead for SMEs: architecture, vendor reviews, security and an AI roadmap. From €750/month with clear included hours.',
            nl: 'Fractional Tech Lead voor het mkb: architectuur, leveranciersbeoordeling, security en een AI-roadmap. Vanaf €750/maand met duidelijke uren.',
            zh: '面向中小企业的兼职技术负责人：架构设计、供应商评审、安全和 AI 路线图。€750/月起，工时明确。',
        },
    },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;

// <title> per service page, worded for what people search in each language.
export const serviceTitles: Record<string, L> = {
    'ai-automation': {
        en: 'AI Automation for SMEs in the Netherlands | EcoVibe',
        nl: 'AI-automatisering voor het mkb | EcoVibe',
        zh: 'AI 自动化服务 · 荷兰中小企业 | EcoVibe',
    },
    'custom-software': {
        en: 'Custom Software Development in the Netherlands | EcoVibe',
        nl: 'Maatwerk software laten maken | EcoVibe',
        zh: '定制软件开发 · 荷兰 | EcoVibe',
    },
    'api-integration': {
        en: 'API Integration Services — Marketplaces, ERP & Accounting | EcoVibe',
        nl: 'API-koppeling laten maken | Marketplaces, ERP & boekhouding | EcoVibe',
        zh: 'API 系统集成 · 电商平台、ERP 与财务软件 | EcoVibe',
    },
    'web-development': {
        en: 'Business Website Development, Fixed Prices | EcoVibe',
        nl: 'Website laten maken tegen vaste prijzen | EcoVibe',
        zh: '企业网站开发 · 固定价格 | EcoVibe',
    },
    'tech-consulting': {
        en: 'Fractional Tech Lead & Technical Consulting | EcoVibe',
        nl: 'Tech lead inhuren & technisch advies | EcoVibe',
        zh: '兼职技术负责人与技术咨询 | EcoVibe',
    },
};
