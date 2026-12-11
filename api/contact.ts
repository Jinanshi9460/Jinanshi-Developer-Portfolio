import { renderPortfolioEmailHtml } from '../src/templates/portfolioEmailHtml';

interface VercelReq {
  method?: string;
  body?: Record<string, unknown>;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (payload: unknown) => void;
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'jainjinanshi18@gmail.com';
  if (!resendKey) {
    return res.status(503).json({ configured: false, error: 'RESEND_API_KEY is not configured' });
  }

  const body = req.body ?? {};
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const topic = String(body.topic ?? 'General').trim();
  const subject = String(body.subject ?? `Portfolio Inquiry from ${name}`).trim();
  const message = String(body.message ?? '').trim();

  if (name.length < 2 || !email.includes('@') || message.length < 10) {
    return res.status(400).json({ error: 'Invalid contact payload' });
  }

  const html = renderPortfolioEmailHtml({ name, email, topic, subject, message });
  const upstream = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Jinanshi Portfolio <onboarding@resend.dev>',
      to: [toEmail],
      reply_to: email,
      subject,
      html,
    }),
  });

  const data = (await upstream.json().catch(() => ({}))) as { id?: string; message?: string };
  if (!upstream.ok) {
    return res.status(upstream.status).json({ error: data.message || 'Resend rejected request' });
  }

  return res.status(200).json({ success: true, id: data.id });
}
