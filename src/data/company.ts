import type { L } from '../i18n';
import type { Point } from './services';

// Founder details. Fill in `linkedin` when available;
// the About page hides the LinkedIn link until then (and shows a monogram if `photo` is empty).
export const founder = {
    name: 'Heng Luo',
    initials: 'HL',
    photo: '/img/founder.webp',
    linkedin: '',
};

export const steps: L<Point[]> = {
    en: [
        { t: 'Free discovery call', d: '20 minutes about the problem you want solved. No obligation, no sales pitch.' },
        { t: 'Plan & fixed quote', d: 'A written scope, architecture outline and fixed price. Automation can start with a €395 scan.' },
        { t: 'Build in small steps', d: 'You see working software early and often, connected to the tools you already use.' },
        { t: 'Launch & support', d: 'Documentation, hand-over, 30 days of bug fixes and optional ongoing maintenance.' },
    ],
    nl: [
        { t: 'Gratis kennismaking', d: '20 minuten over het probleem dat u wilt oplossen. Vrijblijvend, geen verkooppraatje.' },
        { t: 'Plan & vaste prijs', d: 'Een schriftelijke scope, architectuurschets en vaste prijs. Automatisering kan starten met een scan van €395.' },
        { t: 'Bouwen in kleine stappen', d: 'U ziet vroeg en vaak werkende software, gekoppeld aan de tools die u al gebruikt.' },
        { t: 'Livegang & support', d: 'Documentatie, overdracht, 30 dagen bugfixes en optioneel doorlopend onderhoud.' },
    ],
    zh: [
        { t: '免费咨询通话', d: '用 20 分钟聊聊您想解决的问题。无任何义务，也不会推销。' },
        { t: '方案与固定报价', d: '书面的项目范围、架构概要和固定价格。自动化项目可以从 €395 的诊断开始。' },
        { t: '小步迭代开发', d: '尽早、频繁地看到可运行的软件，并与您现有的工具对接。' },
        { t: '上线与支持', d: '提供文档和交接，上线后 30 天免费修复缺陷，并可选持续维护服务。' },
    ],
};

export const why: L<Point[]> = {
    en: [
        { t: 'We run our own software in production', d: 'BlueSKU, BlueScout and Verkoopmate are built, hosted, billed and supported by us. Your project gets the same engineering standards.' },
        { t: 'Direct contact with the person who builds it', d: 'No account managers and no hand-offs to juniors. You talk to the Tech Lead from first call to launch.' },
        { t: 'Works with your existing tools', d: 'Outlook, Excel, bol.com, your CRM or accounting software — no big migrations needed.' },
        { t: 'Fixed price, agreed up front', d: 'Clear scope and price before work starts. No hourly surprises.' },
    ],
    nl: [
        { t: 'We draaien eigen software in productie', d: 'BlueSKU, BlueScout en Verkoopmate bouwen, hosten, factureren en ondersteunen we zelf. Uw project krijgt dezelfde engineeringstandaard.' },
        { t: 'Direct contact met wie het bouwt', d: 'Geen accountmanagers en geen overdracht aan junioren. U spreekt de Tech Lead van eerste gesprek tot livegang.' },
        { t: 'Werkt met uw bestaande tools', d: 'Outlook, Excel, bol.com, uw CRM of boekhoudsoftware — geen grote migraties nodig.' },
        { t: 'Vaste prijs, vooraf afgesproken', d: 'Heldere scope en prijs voordat het werk begint. Geen verrassingen achteraf.' },
    ],
    zh: [
        { t: '我们自己的软件就在生产环境运行', d: 'BlueSKU、BlueScout 和 Verkoopmate 都由我们自主开发、托管、收费和提供支持。您的项目同样遵循这套工程标准。' },
        { t: '直接与开发者沟通', d: '没有客户经理，也不会转手给初级人员。从第一次通话到上线，您始终与技术负责人直接对接。' },
        { t: '兼容现有工具', d: 'Outlook、Excel、bol.com、CRM 或财务软件——无需大规模迁移。' },
        { t: '固定价格，事先约定', d: '开工前明确范围和价格，不会有按小时计费的意外。' },
    ],
};

export const credentials: L<string[]> = {
    en: ['Enterprise IT experience', 'AI & workflow automation', 'Cloud architecture', 'Custom software development', 'English / Nederlands / 中文'],
    nl: ['Enterprise IT-ervaring', 'AI & workflow-automatisering', 'Cloudarchitectuur', 'Maatwerk softwareontwikkeling', 'English / Nederlands / 中文'],
    zh: ['企业级 IT 经验', 'AI 与流程自动化', '云架构', '定制软件开发', 'English / Nederlands / 中文'],
};

export interface Promise {
    value: L;
    t: L;
    d: L;
}

// Service commitments shown on How we work and About.
export const promises: Promise[] = [
    {
        value: { en: '1 day', nl: '1 dag', zh: '1 天' },
        t: { en: 'Reply to every enquiry', nl: 'Reactie op elke aanvraag', zh: '咨询回复时间' },
        d: {
            en: 'You get a personal answer within one business day.',
            nl: 'U krijgt binnen één werkdag een persoonlijk antwoord.',
            zh: '一个工作日内给出人工回复。',
        },
    },
    {
        value: { en: '30 days', nl: '30 dagen', zh: '30 天' },
        t: { en: 'Bug fixes after launch', nl: 'Bugfixes na livegang', zh: '上线后免费修复' },
        d: {
            en: 'Anything that doesn’t work as agreed is fixed free of charge for 30 days.',
            nl: 'Alles wat niet werkt zoals afgesproken, herstellen we 30 dagen kosteloos.',
            zh: '上线 30 天内，凡与约定不符的问题均免费修复。',
        },
    },
    {
        value: { en: '100%', nl: '100%', zh: '100%' },
        t: { en: 'Your code, your accounts', nl: 'Uw code, uw accounts', zh: '代码和账户归您所有' },
        d: {
            en: 'Code, hosting and documentation are yours, so any developer can take over if needed.',
            nl: 'Code, hosting en documentatie zijn van u, zodat elke developer het zo nodig kan overnemen.',
            zh: '代码、托管和文档都归您所有，必要时任何开发者都能接手。',
        },
    },
];
