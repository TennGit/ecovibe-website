import type { L } from '../i18n';
import type { Point } from './services';

// Security & data-handling commitments (About + How we work).
export const security: L<Point[]> = {
    en: [
        { t: 'GDPR by default', d: 'Data minimisation, clear retention periods and a data processing agreement (verwerkersovereenkomst) on request.' },
        { t: 'Secrets stay secret', d: 'API keys and tokens are encrypted at rest (AES-256-GCM or equivalent) and never stored in code.' },
        { t: 'Isolation between customers', d: 'Multi-tenant systems separate data per customer, enforced in the database and covered by tests.' },
        { t: 'Hosting you can choose', d: 'EU regions where the provider offers them; every processor is listed for your records.' },
        { t: 'AI with guardrails', d: 'Human approval for outbound actions, prompt-injection checks and no training on your data.' },
        { t: 'Tested and monitored', d: 'Automated tests, CI/CD, error monitoring and backups are part of the delivery, not extras.' },
    ],
    nl: [
        { t: 'Standaard AVG-proof', d: 'Dataminimalisatie, duidelijke bewaartermijnen en op verzoek een verwerkersovereenkomst.' },
        { t: 'Geheimen blijven geheim', d: 'API-sleutels en tokens worden versleuteld opgeslagen (AES-256-GCM of gelijkwaardig) en nooit in code.' },
        { t: 'Scheiding tussen klanten', d: 'Multi-tenant systemen scheiden data per klant, afgedwongen in de database en afgedekt met tests.' },
        { t: 'Hosting naar keuze', d: 'EU-regio’s waar de leverancier die biedt; elke verwerker wordt vastgelegd voor uw administratie.' },
        { t: 'AI met vangrails', d: 'Menselijke goedkeuring voor uitgaande acties, controle op prompt injection en geen training op uw data.' },
        { t: 'Getest en gemonitord', d: 'Geautomatiseerde tests, CI/CD, foutmonitoring en back-ups horen bij de oplevering, niet als extra.' },
    ],
    zh: [
        { t: '默认符合 GDPR', d: '数据最小化、明确的保存期限，并可应要求签署数据处理协议（DPA）。' },
        { t: '密钥妥善保管', d: 'API 密钥和令牌加密存储（AES-256-GCM 或同等方案），绝不写入代码。' },
        { t: '客户间数据隔离', d: '多租户系统按客户隔离数据，在数据库层面强制执行并有测试覆盖。' },
        { t: '托管位置可选', d: '服务商支持时优先选择欧盟区域；所有数据处理方均登记备查。' },
        { t: '有护栏的 AI', d: '对外操作需人工批准，防范提示词注入，不使用您的数据训练模型。' },
        { t: '测试与监控', d: '自动化测试、CI/CD、错误监控和备份都是交付的一部分，而非额外收费项。' },
    ],
};

export const maintenance: L<Point[]> = {
    en: [
        { t: 'Included after launch', d: '30 days of bug fixes, a hand-over session and written documentation of how the system works and is deployed.' },
        { t: 'Maintenance agreement', d: 'Optional, priced per system: dependency and security updates, monitoring, backups and a fixed number of change hours each month.' },
        { t: 'Response times', d: 'Enquiries: within one business day. Under a maintenance agreement, production outages are picked up the same business day.' },
        { t: 'Continuity', d: 'Code lives in your repository and runs on your accounts, with documentation, so you are never locked in to one person.' },
    ],
    nl: [
        { t: 'Inbegrepen na livegang', d: '30 dagen bugfixes, een overdrachtssessie en schriftelijke documentatie over hoe het systeem werkt en wordt uitgerold.' },
        { t: 'Onderhoudscontract', d: 'Optioneel, geprijsd per systeem: updates van afhankelijkheden en security, monitoring, back-ups en een vast aantal wijzigingsuren per maand.' },
        { t: 'Reactietijden', d: 'Aanvragen: binnen één werkdag. Met een onderhoudscontract pakken we productiestoringen dezelfde werkdag op.' },
        { t: 'Continuïteit', d: 'De code staat in uw repository en draait op uw accounts, met documentatie, zodat u nooit afhankelijk bent van één persoon.' },
    ],
    zh: [
        { t: '上线后包含', d: '30 天免费缺陷修复、一次交接讲解，以及关于系统运行和部署方式的书面文档。' },
        { t: '维护协议', d: '可选，按系统定价：依赖与安全更新、运行监控、备份，以及每月固定的修改工时。' },
        { t: '响应时间', d: '咨询：一个工作日内回复。签订维护协议后，生产环境故障当个工作日内处理。' },
        { t: '服务连续性', d: '代码存放在您的仓库、运行在您的账户下，并配有文档，您永远不会被某一个人绑定。' },
    ],
};
