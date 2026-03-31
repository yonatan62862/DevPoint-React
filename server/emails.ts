/**
 * HTML email templates for thank-you (to submitter) and lead notification (to owner).
 */

const styles = {
  wrapper: 'font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; color: #18181b;',
  heading: 'font-size: 24px; font-weight: bold; color: #8b5cf6; margin-bottom: 16px;',
  text: 'font-size: 16px; line-height: 1.6; color: #3f3f46; margin-bottom: 12px;',
  box: 'background: #f4f4f5; border-radius: 12px; padding: 16px; margin: 16px 0;',
  label: 'font-size: 12px; font-weight: 600; color: #71717a; text-transform: uppercase; letter-spacing: 0.05em;',
  value: 'font-size: 15px; color: #18181b; margin-top: 4px;',
  footer: 'font-size: 13px; color: #a1a1aa; margin-top: 24px; padding-top: 16px; border-top: 1px solid #e4e4e7;',
  highlight: 'color: #8b5cf6; font-weight: 600;',
};

export function contactThankYouHtml(name: string, email: string, subject: string, message: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0; background:#fafafa;">
  <div style="${styles.wrapper}">
    <h1 style="${styles.heading}">Thank you for reaching out!</h1>
    <p style="${styles.text}">Hi ${escapeHtml(name)},</p>
    <p style="${styles.text}">We've received your message and will get back to you as soon as possible. Here's a copy of what you sent:</p>
    <div style="${styles.box}">
      <div style="${styles.label}">Subject</div>
      <div style="${styles.value}">${escapeHtml(subject)}</div>
      <div style="${styles.label}; margin-top:12px;">Your message</div>
      <div style="${styles.value}; white-space:pre-wrap;">${escapeHtml(message)}</div>
    </div>
    <p style="${styles.text}">We're excited to connect and look forward to helping you with your project.</p>
    <p style="${styles.footer}">Best regards,<br><span style="${styles.highlight}">DevPoint</span></p>
  </div>
</body>
</html>`;
}

export function contactLeadHtml(name: string, email: string, subject: string, message: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0; background:#fafafa;">
  <div style="${styles.wrapper}">
    <h1 style="${styles.heading}">New contact form submission</h1>
    <p style="${styles.text}">You have received a new message from your website contact form.</p>
    <div style="${styles.box}">
      <div style="${styles.label}">Name</div>
      <div style="${styles.value}">${escapeHtml(name)}</div>
      <div style="${styles.label}; margin-top:12px;">Email</div>
      <div style="${styles.value}"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></div>
      <div style="${styles.label}; margin-top:12px;">Subject</div>
      <div style="${styles.value}">${escapeHtml(subject)}</div>
      <div style="${styles.label}; margin-top:12px;">Message</div>
      <div style="${styles.value}; white-space:pre-wrap;">${escapeHtml(message)}</div>
    </div>
    <p style="${styles.footer}">Sent from DevPoint contact form.</p>
  </div>
</body>
</html>`;
}

export function specialOfferThankYouHtml(name: string, phone: string, email: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0; background:#fafafa;">
  <div style="${styles.wrapper}">
    <h1 style="${styles.heading}">Your details have been received!</h1>
    <p style="${styles.text}">Hi ${escapeHtml(name)},</p>
    <p style="${styles.text}">Thank you for your interest in our special offer. We've received your details and a team member will contact you shortly to help you claim your discount.</p>
    <p style="${styles.text}">Here's what we have on file:</p>
    <div style="${styles.box}">
      <div style="${styles.label}">Name</div>
      <div style="${styles.value}">${escapeHtml(name)}</div>
      <div style="${styles.label}; margin-top:12px;">Phone</div>
      <div style="${styles.value}">${escapeHtml(phone)}</div>
      ${email ? `<div style="${styles.label}; margin-top:12px;">Email</div><div style="${styles.value}">${escapeHtml(email)}</div>` : ''}
    </div>
    <p style="${styles.text}">We look forward to speaking with you!</p>
    <p style="${styles.footer}">Best regards,<br><span style="${styles.highlight}">DevPoint</span></p>
  </div>
</body>
</html>`;
}

export function specialOfferLeadHtml(name: string, phone: string, email: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0; background:#fafafa;">
  <div style="${styles.wrapper}">
    <h1 style="${styles.heading}">New lead – Special offer</h1>
    <p style="${styles.text}">A new lead has submitted the special offer form.</p>
    <div style="${styles.box}">
      <div style="${styles.label}">Name</div>
      <div style="${styles.value}">${escapeHtml(name)}</div>
      <div style="${styles.label}; margin-top:12px;">Phone</div>
      <div style="${styles.value}"><a href="tel:${escapeHtml(phone)}">${escapeHtml(phone)}</a></div>
      <div style="${styles.label}; margin-top:12px;">Email</div>
      <div style="${styles.value}">${email ? `<a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>` : '—'}</div>
    </div>
    <p style="${styles.footer}">Source: Special offer landing page.</p>
  </div>
</body>
</html>`;
}

function escapeHtml(s: string): string {
  const map: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return s.replace(/[&<>"']/g, (c) => map[c] ?? c);
}
