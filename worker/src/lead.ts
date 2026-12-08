// Pure logic for the contact form: validation and the two emails. No Workers APIs here,
// so it can be tested with `node --test`.

export type Lang = 'en' | 'nl' | 'zh';

export interface Lead {
    name: string;
    email: string;
    company: string;
    need: string;
    budget: string;
    message: string;
    lang: Lang;
}

export type ParseResult = { ok: true; lead: Lead } | { ok: false; error: string; spam?: boolean };

const NEEDS: Record<string, string> = {
    call: 'Free 20-minute discovery call',
    ai: 'AI automation',
    scan: 'Automation Scan (€395)',
    software: 'Custom software',
    api: 'API integration',
    web: 'Website or webshop',
    partner: 'Technical partnership / Tech Lead',
};

const BUDGETS: Record<string, string> = {
    lt1k: 'Below €1,000',
    '1-3k': '€1,000–3,000',
    '3-10k': '€3,000–10,000',
    '10k+': '€10,000+',
    unsure: 'Not sure yet',
};

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export function parseLead(body: unknown): ParseResult {
    if (!body || typeof body !== 'object') return { ok: false, error: 'invalid_body' };
    const b = body as Record<string, unknown>;

    // Honeypot: a hidden field only bots fill in
    if (str(b.website, 200)) return { ok: false, error: 'spam', spam: true };

    const lead: Lead = {
        name: str(b.name, 120),
        email: str(b.email, 200),
        company: str(b.company, 160),
        need: str(b.need, 20),
        budget: str(b.budget, 20),
        message: str(b.message, 5000),
        lang: (['en', 'nl', 'zh'].includes(b.lang as string) ? b.lang : 'en') as Lang,
    };

    if (!lead.name) return { ok: false, error: 'name_required' };
    if (!EMAIL_RE.test(lead.email)) return { ok: false, error: 'email_invalid' };
    if (lead.message.length < 10) return { ok: false, error: 'message_too_short' };
    if (b.consent !== 'yes' && b.consent !== true) return { ok: false, error: 'consent_required' };
    if (!(lead.need in NEEDS)) lead.need = 'call';
    if (!(lead.budget in BUDGETS)) lead.budget = 'unsure';
    return { ok: true, lead };
}

export function escapeHtml(s: string): string {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

/** Header-safe single line (no CR/LF) for subjects and display names. */
const line = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

export function notificationEmail(lead: Lead) {
    const rows: [string, string][] = [
        ['Name', lead.name],
        ['Email', lead.email],
        ['Company', lead.company || '—'],
        ['Need', NEEDS[lead.need]],
        ['Budget', BUDGETS[lead.budget]],
        ['Language', lead.lang],
    ];
    const subject = line(`New enquiry: ${NEEDS[lead.need]} — ${lead.name}${lead.company ? ` (${lead.company})` : ''}`);
    const text = `${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\n${lead.message}\n`;
    const html = `<table cellpadding="6" style="border-collapse:collapse;font:14px/1.5 sans-serif">${rows
        .map(([k, v]) => `<tr><td style="color:#7C8A85">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`)
        .join('')}</table><p style="font:14px/1.6 sans-serif;white-space:pre-wrap">${escapeHtml(lead.message)}</p>`;
    return { subject, text, html };
}

// The confirmation goes to an unverified address, so it contains only fixed text: no message
// echo and no free-text name, so nobody can use the form to send their own content.
const CONFIRM: Record<Lang, { subject: string; hi: string; body: string[]; sign: string }> = {
    en: {
        subject: 'We received your enquiry — EcoVibe',
        hi: 'Hello,',
        body: [
            'Thank you for contacting EcoVibe. Your enquiry has arrived and you will get a personal reply within one business day.',
            'If a discovery call makes sense, we will suggest a few times by email.',
            'Did you not send this enquiry? Then you can ignore this email.',
        ],
        sign: 'Best regards,\nEcoVibe',
    },
    nl: {
        subject: 'We hebben uw aanvraag ontvangen — EcoVibe',
        hi: 'Hallo,',
        body: [
            'Dank u voor uw bericht aan EcoVibe. Uw aanvraag is binnen en u krijgt binnen één werkdag een persoonlijk antwoord.',
            'Als een kennismakingsgesprek zinvol is, stellen we per e-mail een paar momenten voor.',
            'Heeft u deze aanvraag niet verstuurd? Dan kunt u deze e-mail negeren.',
        ],
        sign: 'Met vriendelijke groet,\nEcoVibe',
    },
    zh: {
        subject: '我们已收到您的咨询 — EcoVibe',
        hi: '您好：',
        body: [
            '感谢您联系 EcoVibe。我们已收到您的咨询，将在一个工作日内给您人工回复。',
            '如果适合安排咨询通话，我们会通过邮件提供几个可选时间。',
            '如果您并未提交过咨询，请忽略此邮件。',
        ],
        sign: '此致\nEcoVibe',
    },
};

export function confirmationEmail(lead: Lead) {
    const t = CONFIRM[lead.lang];
    const text = `${t.hi}\n\n${t.body.join('\n\n')}\n\n${t.sign}\n`;
    const html = `<div style="font:15px/1.6 sans-serif;color:#12312B">
<p>${escapeHtml(t.hi)}</p>
${t.body.map((p) => `<p>${escapeHtml(p)}</p>`).join('\n')}
<p style="white-space:pre-line">${escapeHtml(t.sign)}</p>
</div>`;
    return { subject: t.subject, text, html };
}

export function isAllowedOrigin(origin: string | null, allowed: string): boolean {
    if (!origin) return false;
    return allowed
        .split(',')
        .map((o) => o.trim())
        .filter(Boolean)
        .includes(origin);
}
