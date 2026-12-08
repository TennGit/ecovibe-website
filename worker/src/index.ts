// Contact form handler for www.ecovibe.space.
// POST /contact (JSON) → validates, rate-limits, emails the enquiry to EcoVibe and a confirmation
// to the sender via Resend. Nothing is stored.

import { parseLead, notificationEmail, confirmationEmail, isAllowedOrigin } from './lead';

export interface Env {
    RESEND_API_KEY: string;
    TO_EMAIL: string;
    FROM_EMAIL: string;
    ALLOWED_ORIGINS: string;
    CONTACT_LIMIT: RateLimit;
}

const json = (body: unknown, status: number, headers: HeadersInit = {}) =>
    new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

async function sendEmail(env: Env, msg: { to: string; subject: string; html: string; text: string; replyTo?: string }) {
    const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
            from: env.FROM_EMAIL,
            to: [msg.to],
            subject: msg.subject,
            html: msg.html,
            text: msg.text,
            ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
        }),
    });
    if (!res.ok) throw new Error(`resend ${res.status}: ${await res.text()}`);
}

export default {
    async fetch(request: Request, env: Env): Promise<Response> {
        const url = new URL(request.url);
        const origin = request.headers.get('Origin');
        const allowed = isAllowedOrigin(origin, env.ALLOWED_ORIGINS);
        const cors: HeadersInit = allowed
            ? { 'Access-Control-Allow-Origin': origin!, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }
            : {};

        if (url.pathname !== '/contact') return json({ ok: false, error: 'not_found' }, 404);
        if (request.method === 'OPTIONS') return new Response(null, { status: allowed ? 204 : 403, headers: cors });
        if (request.method !== 'POST') return json({ ok: false, error: 'method_not_allowed' }, 405, cors);
        if (!allowed) return json({ ok: false, error: 'origin_not_allowed' }, 403);

        const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
        const { success } = await env.CONTACT_LIMIT.limit({ key: ip });
        if (!success) return json({ ok: false, error: 'rate_limited' }, 429, cors);

        if ((request.headers.get('Content-Type') || '').split(';')[0] !== 'application/json') {
            return json({ ok: false, error: 'unsupported_media_type' }, 415, cors);
        }
        const body = await request.json().catch(() => null);
        const parsed = parseLead(body);
        if (!parsed.ok) {
            // Pretend success to bots so they don't retry
            if (parsed.spam) return json({ ok: true }, 200, cors);
            return json({ ok: false, error: parsed.error }, 400, cors);
        }
        const lead = parsed.lead;

        // Also limit per recipient, so one address can't be flooded with confirmations from many IPs
        const perRecipient = await env.CONTACT_LIMIT.limit({ key: `to:${lead.email.toLowerCase()}` });
        if (!perRecipient.success) return json({ ok: false, error: 'rate_limited' }, 429, cors);

        try {
            const note = notificationEmail(lead);
            await sendEmail(env, { to: env.TO_EMAIL, replyTo: lead.email, ...note });
        } catch (err) {
            console.error('notification failed', err);
            return json({ ok: false, error: 'send_failed' }, 502, cors);
        }
        try {
            const confirm = confirmationEmail(lead);
            await sendEmail(env, { to: lead.email, replyTo: env.TO_EMAIL, ...confirm });
        } catch (err) {
            // The enquiry reached us; a failed confirmation should not show the visitor an error
            console.error('confirmation failed', err);
        }
        return json({ ok: true }, 200, cors);
    },
} satisfies ExportedHandler<Env>;
