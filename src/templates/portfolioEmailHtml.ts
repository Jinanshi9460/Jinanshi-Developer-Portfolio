export interface PortfolioEmailPayload {
  name: string;
  email: string;
  topic: string;
  subject: string;
  message: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renders the Neo-Brutalist sketchbook email matching Jinanshi's portfolio UI.
 */
export function renderPortfolioEmailHtml(payload: PortfolioEmailPayload): string {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeTopic = escapeHtml(payload.topic);
  const safeSubject = `Re:%20${encodeURIComponent(payload.subject)}`;
  const safeMessage = escapeHtml(payload.message);

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Inquiry</title>
  </head>
  <body style="margin:0;padding:0;background-color:#faf6f0;font-family:'Gabarito','Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0a0d16;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#faf6f0;background-image:radial-gradient(rgba(10,13,22,0.12) 1.15px,transparent 1.4px);background-size:24px 24px;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;margin:0 auto;">
            <tr>
              <td align="center" style="padding-bottom:0;">
                <div style="display:inline-block;width:96px;height:14px;background-color:#fce7f3;border:1.5px solid #0a0d16;border-bottom:none;border-radius:4px 4px 0 0;opacity:0.92;"></div>
              </td>
            </tr>
            <tr>
              <td style="background-color:#ffffff;border:2.5px solid #0a0d16;border-radius:22px;box-shadow:6px 6px 0 #0a0d16;overflow:hidden;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="background:linear-gradient(135deg,#ff4d29 0%,#d50050 55%,#9108ff 100%);background-color:#ff4d29;padding:12px 24px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td style="font-size:11px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#ffffff;">NEW PORTFOLIO MESSAGE</td>
                          <td align="right">
                            <span style="display:inline-block;background-color:rgba(10,13,22,0.28);border:1px solid rgba(255,255,255,0.35);border-radius:999px;padding:3px 10px;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#ffffff;">${safeTopic}</span>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>

                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td style="padding:26px 26px 28px 26px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td style="padding-bottom:16px;">
                            <span style="display:inline-block;background-color:#faf6f0;border:2px solid #0a0d16;border-radius:999px;padding:5px 14px;font-size:17px;font-weight:900;letter-spacing:-0.02em;color:#0a0d16;box-shadow:2px 2px 0 #0a0d16;">
                              <span style="color:#ff4d29;">&#10022;</span> Jinanshi<span style="color:#ff4d29;">.</span>
                            </span>
                          </td>
                        </tr>
                      </table>

                      <h1 style="margin:0 0 8px 0;font-size:26px;line-height:1.2;font-weight:900;letter-spacing:-0.02em;color:#0a0d16;">
                        Hey Jinanshi,
                        <span style="background-color:#fde047;padding:1px 7px;border-radius:6px;display:inline-block;">${safeName}</span>
                        reached out!
                      </h1>

                      <p style="margin:0 0 20px 0;font-size:14px;line-height:1.5;color:#5b6172;">
                        Submitted via your <strong>Let&apos;s Talk</strong> contact modal. Details are boxed below.
                      </p>

                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#fef5c8;border:2px solid #0a0d16;border-radius:14px;box-shadow:3px 3px 0 #0a0d16;margin-bottom:18px;">
                        <tr>
                          <td style="padding:14px 18px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                              <tr>
                                <td width="84" style="padding:4px 0;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#5b6172;">Sender</td>
                                <td style="padding:4px 0;font-size:14px;font-weight:800;color:#0a0d16;">${safeName}</td>
                              </tr>
                              <tr>
                                <td width="84" style="padding:4px 0;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#5b6172;">Email</td>
                                <td style="padding:4px 0;font-size:14px;font-weight:700;">
                                  <a href="mailto:${safeEmail}" style="color:#bf2f12;text-decoration:underline;">${safeEmail}</a>
                                </td>
                              </tr>
                              <tr>
                                <td width="84" style="padding:4px 0;font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#5b6172;">Topic</td>
                                <td style="padding:4px 0;font-size:13px;font-weight:700;color:#0a0d16;">${safeTopic}</td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                      </table>

                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;background-image:repeating-linear-gradient(to bottom,transparent 0,transparent 29px,#e3ecfa 29px,#e3ecfa 30px);border:2px solid #0a0d16;border-left:5px solid #ff4d29;border-radius:14px;margin-bottom:22px;">
                        <tr>
                          <td style="padding:16px 18px;">
                            <div style="font-size:10px;font-weight:800;letter-spacing:0.14em;text-transform:uppercase;color:#bf2f12;margin-bottom:8px;">Message</div>
                            <div style="font-size:15px;line-height:30px;font-weight:500;color:#0a0d16;white-space:pre-wrap;">${safeMessage}</div>
                          </td>
                        </tr>
                      </table>

                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td align="left">
                            <a href="mailto:${safeEmail}?subject=${safeSubject}" style="display:inline-block;background-color:#0a0d16;border:2px solid #0a0d16;border-radius:999px;padding:11px 22px;font-size:13px;font-weight:800;color:#ffffff;text-decoration:none;box-shadow:3px 3px 0 #ff4d29;">
                              <span style="color:#ff4d29;">&#9679;</span>&nbsp; Reply to ${safeName} &rarr;
                            </a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td align="center" style="padding-top:18px;font-size:12px;font-weight:600;color:#6b7180;">
                Jinanshi. &middot; Software Engineer &middot; C++, DSA &amp; Full-Stack Systems
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
