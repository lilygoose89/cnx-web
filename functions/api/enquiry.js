/**
 * Cloudflare Pages Function. Static hosting does not run this file.
 * GitHub Pages will 404 a POST here. Cloudflare Pages routes /api/enquiry
 * to this function when the project is deployed with `functions/` beside dist.
 *
 * Env (Pages project settings, never committed):
 *   BREVO_API_KEY
 *   BREVO_SENDER_EMAIL
 *   BREVO_TO_EMAIL
 *   BREVO_SENDER_NAME   optional, defaults to "CNX Web"
 */

const KINDS = new Set(['claim', 'contact', 'custom']);

const REQUIRED = {
  claim: ['maps_url', 'business_name', 'contact_name', 'reach'],
  contact: ['name', 'reply', 'message'],
  custom: ['name', 'need'],
};

const LABELS = {
  business_name: 'Business name',
  maps_url: 'Google Maps link',
  contact_name: 'Name',
  reach: 'LINE or WhatsApp',
  language: 'Language',
  business_type: 'Business type',
  name: 'Name',
  reply: 'How to reply',
  message: 'Message',
  business: 'Business',
  need: 'What you need',
  budget: 'Budget',
  email: 'Email',
};

function field(form, name) {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim().slice(0, 2000) : '';
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
  ));
}

function safePath(value) {
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.includes('://') || value.length > 240) {
    return '/contact/';
  }
  return value;
}

function page(status, message, back) {
  const body = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Message not sent — CNX Web</title>
<body style="font-family: system-ui, sans-serif; background:#f5f0e8; color:#00272b; margin:2rem">
  <h1>Message not sent</h1>
  <p>${escapeHtml(message)}</p>
  <p><a href="${escapeHtml(back)}">Back to the form</a></p>
</body>
</html>`;
  return new Response(body, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'x-robots-tag': 'noindex, nofollow',
      'cache-control': 'no-store',
    },
  });
}

export async function onRequestGet() {
  return page(405, 'This address only accepts the form.', '/contact/');
}

export async function onRequestPost({ request, env }) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return page(400, 'The form could not be read.', '/contact/');
  }

  const kind = field(form, 'kind');
  const back = safePath(field(form, 'back'));
  const consent = field(form, 'consent');
  const honeypot = field(form, 'company_website');

  if (!KINDS.has(kind)) {
    return page(400, 'This form is not recognised.', back);
  }
  if (consent !== 'yes') {
    return page(400, 'Tick the consent box before sending. Nothing was sent.', back);
  }

  const missing = REQUIRED[kind].filter((name) => !field(form, name));
  if (missing.length) {
    return page(400, 'A required field is empty. Nothing was sent.', back);
  }

  const thanks = new URL(`/thanks/?kind=${kind}`, request.url);
  if (honeypot) {
    return Response.redirect(thanks, 303);
  }

  if (!env.BREVO_API_KEY || !env.BREVO_SENDER_EMAIL || !env.BREVO_TO_EMAIL) {
    return page(503, 'The inbox is not configured yet, so nothing was sent.', back);
  }

  const lines = [`Kind: ${kind}`, `Consent: yes`];
  for (const [name, label] of Object.entries(LABELS)) {
    const value = field(form, name);
    if (value) lines.push(`${label}: ${value}`);
  }

  const payload = {
    sender: {
      email: env.BREVO_SENDER_EMAIL,
      name: env.BREVO_SENDER_NAME || 'CNX Web',
    },
    to: [{ email: env.BREVO_TO_EMAIL }],
    subject: `[CNX Web] ${kind}`,
    textContent: lines.join('\n'),
  };

  const replyTo = field(form, 'email');
  if (replyTo.includes('@') && !replyTo.includes(' ')) {
    payload.replyTo = { email: replyTo };
  }

  let sent;
  try {
    sent = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': env.BREVO_API_KEY,
        accept: 'application/json',
        'content-type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    return page(502, 'The message did not send. Nothing reached the inbox.', back);
  }

  if (!sent.ok) {
    return page(502, 'The message did not send. Nothing reached the inbox.', back);
  }

  return Response.redirect(thanks, 303);
}
