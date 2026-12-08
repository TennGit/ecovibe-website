import type { L } from '../i18n';

export interface PriceRow {
    id: string;
    service: string; // slug in services.ts
    name: L;
    desc: L;
    price: L;
    note?: L;
}

export const priceRows: PriceRow[] = [
    {
        id: 'onepage',
        service: 'web-development',
        name: { en: 'One-page website', nl: 'Onepager', zh: '单页网站' },
        desc: {
            en: 'A personal page, CV site or landing page with a working contact form.',
            nl: 'Een persoonlijke pagina, cv-site of landingspagina met een werkend contactformulier.',
            zh: '个人主页、简历网站或落地页，附带可用的联系表单。',
        },
        price: { en: '€350–500', nl: '€350–500', zh: '€350–500' },
    },
    {
        id: 'portfolio',
        service: 'web-development',
        name: { en: 'Portfolio website', nl: 'Portfoliowebsite', zh: '作品集网站' },
        desc: {
            en: 'Galleries and a page per project, optionally with a blog you update yourself.',
            nl: 'Galerijen en een pagina per project, desgewenst met een blog dat u zelf bijhoudt.',
            zh: '作品图库和独立项目页面，可选配自己即可更新的博客。',
        },
        price: { en: '€650–950', nl: '€650–950', zh: '€650–950' },
    },
    {
        id: 'business',
        service: 'web-development',
        name: { en: 'Business website', nl: 'Bedrijfswebsite', zh: '企业官网' },
        desc: {
            en: 'Several pages for services, team and contact, multilingual if needed, set up for search engines.',
            nl: 'Meerdere pagina’s voor diensten, team en contact, desgewenst meertalig en ingericht voor zoekmachines.',
            zh: '服务、团队、联系等多个页面，可做多语言版本，并完成搜索引擎基础优化。',
        },
        price: { en: '€1,200–2,500', nl: '€1.200–2.500', zh: '€1,200–2,500' },
    },
    {
        id: 'ecommerce',
        service: 'web-development',
        name: { en: 'E-commerce website', nl: 'Webshop', zh: '电商网站' },
        desc: {
            en: 'A webshop with iDEAL/card payments, product management, shipping and VAT set up correctly.',
            nl: 'Een webshop met iDEAL- en kaartbetalingen, productbeheer, verzending en correct ingestelde btw.',
            zh: '支持 iDEAL 和银行卡支付的网店，包含商品管理、物流配送及正确的增值税设置。',
        },
        price: { en: '€2,000–5,000', nl: '€2.000–5.000', zh: '€2,000–5,000' },
    },
    {
        id: 'api',
        service: 'api-integration',
        name: { en: 'API integration', nl: 'API-koppeling', zh: 'API 集成' },
        desc: {
            en: 'Connect two systems so data moves by itself: webshop, marketplace, accounting, CRM or carrier.',
            nl: 'Twee systemen koppelen zodat data vanzelf meegaat: webshop, marketplace, boekhouding, CRM of vervoerder.',
            zh: '打通两个系统，让数据自动流转：网店、电商平台、财务软件、CRM 或物流承运商。',
        },
        price: { en: 'from €995', nl: 'vanaf €995', zh: '€995 起' },
    },
    {
        id: 'scan',
        service: 'ai-automation',
        name: { en: 'Automation Scan', nl: 'Automatiseringsscan', zh: '自动化诊断（Automation Scan）' },
        desc: {
            en: 'A fixed-price review of your processes with a written report, roadmap and formal quote.',
            nl: 'Een vaste-prijsanalyse van uw processen met een schriftelijk rapport, roadmap en offerte.',
            zh: '固定价格的业务流程诊断，提供书面报告、实施路线图和正式报价。',
        },
        price: { en: '€395 fixed', nl: '€395 vast', zh: '固定价 €395' },
    },
    {
        id: 'workflow',
        service: 'ai-automation',
        name: { en: 'AI workflow automation', nl: 'AI-workflowautomatisering', zh: 'AI 工作流自动化' },
        desc: {
            en: 'One process automated end to end, for example email triage, document extraction or reporting.',
            nl: 'Eén proces van begin tot eind geautomatiseerd, bijvoorbeeld e-mailtriage, documentverwerking of rapportages.',
            zh: '端到端自动化一个流程，例如邮件分拣、文档信息提取或报表生成。',
        },
        price: { en: '€1,500–4,000', nl: '€1.500–4.000', zh: '€1,500–4,000' },
    },
    {
        id: 'bizauto',
        service: 'ai-automation',
        name: { en: 'Business automation', nl: 'Bedrijfsautomatisering', zh: '企业级流程自动化' },
        desc: {
            en: 'Several connected workflows with AI assistants, monitoring and a management dashboard.',
            nl: 'Meerdere gekoppelde workflows met AI-assistenten, monitoring en een managementdashboard.',
            zh: '多个相互衔接的工作流，配备 AI 助手、运行监控和管理看板。',
        },
        price: { en: '€3,000–8,000', nl: '€3.000–8.000', zh: '€3,000–8,000' },
    },
    {
        id: 'webapp',
        service: 'custom-software',
        name: { en: 'Custom web application', nl: 'Maatwerk webapplicatie', zh: '定制 Web 应用' },
        desc: {
            en: 'A customer portal, internal tool or SaaS MVP with logins, roles, data and integrations.',
            nl: 'Een klantportaal, interne tool of SaaS-MVP met logins, rollen, data en koppelingen.',
            zh: '客户门户、内部工具或 SaaS 最小可行产品，包含登录、权限、数据和系统集成。',
        },
        price: { en: '€3,000–12,000', nl: '€3.000–12.000', zh: '€3,000–12,000' },
    },
    {
        id: 'enterprise',
        service: 'custom-software',
        name: { en: 'Custom enterprise software', nl: 'Maatwerk bedrijfssoftware', zh: '企业定制软件' },
        desc: {
            en: 'Multi-tenant platforms, complex integrations and systems that handle business-critical data.',
            nl: 'Multi-tenant platforms, complexe integraties en systemen voor bedrijfskritische data.',
            zh: '多租户平台、复杂系统集成，以及处理关键业务数据的系统。',
        },
        price: { en: 'from €8,000', nl: 'vanaf €8.000', zh: '€8,000 起' },
    },
    {
        id: 'cto',
        service: 'tech-consulting',
        name: { en: 'Fractional Tech Lead', nl: 'Fractional Tech Lead', zh: '兼职技术负责人（Fractional Tech Lead）' },
        desc: {
            en: 'Senior technical leadership without a full-time hire: architecture, vendor choices, security and an AI roadmap.',
            nl: 'Senior technisch leiderschap zonder vaste aanstelling: architectuur, leverancierskeuze, security en een AI-roadmap.',
            zh: '无需全职招聘即可获得资深技术领导：架构设计、供应商选型、安全把关和 AI 路线规划。',
        },
        price: { en: 'from €750/month', nl: 'vanaf €750/maand', zh: '€750/月起' },
        note: {
            en: 'Starter plan: up to 8 hours a month, one planning call, replies within one business day. Extra hours €95.',
            nl: 'Instapplan: tot 8 uur per maand, één planningsgesprek, reactie binnen één werkdag. Extra uren €95.',
            zh: '入门套餐：每月最多 8 小时、一次规划会议、一个工作日内回复。超出部分每小时 €95。',
        },
    },
];

export const scanDeliverables: L<string[]> = {
    en: [
        'A 60–90 minute session mapping how work flows through your business',
        '3–5 processes that are realistic to automate',
        'An estimate of the hours and cost those processes take today',
        'A technical feasibility check against the tools you already use',
        'ROI scenarios: what each automation could return, and when',
        'An implementation roadmap and a formal quote',
    ],
    nl: [
        'Een sessie van 60–90 minuten waarin we uw werkprocessen in kaart brengen',
        '3–5 processen die realistisch te automatiseren zijn',
        'Een inschatting van de uren en kosten die deze processen nu vragen',
        'Een technische haalbaarheidscheck met de tools die u al gebruikt',
        'ROI-scenario’s: wat elke automatisering kan opleveren, en wanneer',
        'Een implementatieroadmap en een formele offerte',
    ],
    zh: [
        '60–90 分钟业务流程梳理',
        '找出 3–5 个切实可自动化的流程',
        '估算这些流程目前耗费的工时和成本',
        '基于您现有工具的技术可行性评估',
        'ROI 情景分析：每项自动化可能带来的回报及回本时间',
        '实施路线图及正式报价',
    ],
};

export const scanCredit: L = {
    en: 'Start the project within 60 days and the €395 is deducted from the project price.',
    nl: 'Start u binnen 60 dagen met het project, dan wordt de €395 verrekend met de projectprijs.',
    zh: '若在 60 天内启动实施项目，€395 诊断费将从项目费用中抵扣。',
};

export const rowsFor = (service: string) => priceRows.filter((r) => r.service === service);
