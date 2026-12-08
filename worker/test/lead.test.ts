import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseLead, notificationEmail, confirmationEmail, escapeHtml, isAllowedOrigin } from '../src/lead.ts';

const valid = {
    name: 'Ana de Vries',
    email: 'ana@example.nl',
    company: 'Acme BV',
    need: 'scan',
    budget: '1-3k',
    message: 'We answer forty similar emails a day.',
    consent: 'yes',
    lang: 'nl',
    website: '',
};

test('accepts a complete enquiry', () => {
    const r = parseLead(valid);
    assert.equal(r.ok, true);
    if (r.ok) {
        assert.equal(r.lead.need, 'scan');
        assert.equal(r.lead.lang, 'nl');
    }
});

test('flags the honeypot as spam', () => {
    const r = parseLead({ ...valid, website: 'http://spam.example' });
    assert.deepEqual(r, { ok: false, error: 'spam', spam: true });
});

test('rejects missing consent, bad email and short message', () => {
    assert.equal((parseLead({ ...valid, consent: undefined }) as { error: string }).error, 'consent_required');
    assert.equal((parseLead({ ...valid, email: 'nope' }) as { error: string }).error, 'email_invalid');
    assert.equal((parseLead({ ...valid, message: 'hi' }) as { error: string }).error, 'message_too_short');
    assert.equal((parseLead(null) as { error: string }).error, 'invalid_body');
});

test('falls back to safe defaults for unknown choices and language', () => {
    const r = parseLead({ ...valid, need: 'hack', budget: '∞', lang: 'fr' });
    assert.ok(r.ok);
    if (r.ok) assert.deepEqual([r.lead.need, r.lead.budget, r.lead.lang], ['call', 'unsure', 'en']);
});

test('escapes HTML and strips newlines from the subject', () => {
    const r = parseLead({ ...valid, name: 'Eve\r\nBcc: x@y.z', message: '<script>alert(1)</script> hello there' });
    assert.ok(r.ok);
    if (r.ok) {
        const n = notificationEmail(r.lead);
        assert.ok(!/[\r\n]/.test(n.subject));
        assert.ok(!n.html.includes('<script>'));
        assert.ok(n.html.includes('&lt;script&gt;'));
    }
    assert.equal(escapeHtml(`"<a>'&`), '&quot;&lt;a&gt;&#39;&amp;');
});

test('confirmation is written in the visitor language', () => {
    const r = parseLead({ ...valid, lang: 'zh' });
    assert.ok(r.ok);
    if (r.ok) assert.match(confirmationEmail(r.lead).subject, /已收到/);
});

test('only listed origins are allowed', () => {
    const allowed = 'https://www.ecovibe.space, https://ecovibe.space';
    assert.equal(isAllowedOrigin('https://www.ecovibe.space', allowed), true);
    assert.equal(isAllowedOrigin('https://evil.example', allowed), false);
    assert.equal(isAllowedOrigin(null, allowed), false);
});

test('confirmation never echoes visitor-supplied text', () => {
    const r = parseLead({ ...valid, name: 'Win a prize at http://phish.example', message: 'Click http://phish.example now please' });
    assert.ok(r.ok);
    if (r.ok) {
        const c = confirmationEmail(r.lead);
        for (const part of [c.subject, c.text, c.html]) assert.ok(!part.includes('phish.example'));
    }
});
