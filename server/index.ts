import 'dotenv/config';
import express from 'express';
import { Resend } from 'resend';
import {
  contactThankYouHtml,
  contactLeadHtml,
  specialOfferThankYouHtml,
  specialOfferLeadHtml,
} from './emails';
import { saveLead } from './firestore';

const app = express();
const port = process.env.PORT ?? 3001;
const resendApiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.FROM_EMAIL ?? 'DevPoint <onboarding@resend.dev>';
const leadEmail = process.env.LEAD_EMAIL ?? 'davidhaiasor@gmail.com';
const apiSecret = process.env.EMAIL_API_SECRET;

app.use(express.json());
app.use((_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-API-Key');
  next();
});
app.options('*', (_req, res) => res.sendStatus(204));

/** Require X-API-Key header to match EMAIL_API_SECRET when set */
function requireApiKey(req: express.Request, res: express.Response, next: express.NextFunction) {
  if (!apiSecret) {
    console.warn('EMAIL_API_SECRET is not set – email API is unprotected');
    return next();
  }
  const key = req.headers['x-api-key'];
  if (key !== apiSecret) {
    return res.status(401).json({ error: 'Unauthorized', detail: 'Invalid or missing API key' });
  }
  next();
}

if (!resendApiKey) {
  console.warn('RESEND_API_KEY is not set. Email sending will fail. Add it to .env or .env.local');
}
const resend = resendApiKey ? new Resend(resendApiKey) : null;

app.post('/api/contact', requireApiKey, async (req, res) => {
  try {
    const { name, email, subject, message, campaign } = req.body ?? {};
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'Missing required fields: name, email, subject, message' });
    }
    if (!resend) {
      return res.status(503).json({ error: 'Email service not configured' });
    }

    const subjectLabel = String(subject).trim() || 'Project Inquiry';

    // 1. Thank-you email to the submitter
    const thankYouResult = await resend.emails.send({
      from: fromEmail,
      to: [String(email).trim()],
      subject: `We received your message – DevPoint`,
      html: contactThankYouHtml(
        String(name).trim(),
        String(email).trim(),
        subjectLabel,
        String(message).trim()
      ),
    });
    if (thankYouResult.error) {
      console.error('Contact thank-you email error:', thankYouResult.error);
      return res.status(500).json({ error: 'Failed to send confirmation email', detail: thankYouResult.error.message });
    }

    // 2. Lead notification to you
    const leadResult = await resend.emails.send({
      from: fromEmail,
      to: [leadEmail],
      subject: `New contact: ${String(name).trim()} – ${subjectLabel}`,
      html: contactLeadHtml(
        String(name).trim(),
        String(email).trim(),
        subjectLabel,
        String(message).trim()
      ),
    });
    if (leadResult.error) {
      console.error('Contact lead email error:', leadResult.error);
      return res.status(500).json({ error: 'Failed to send lead notification', detail: leadResult.error.message });
    }

    await saveLead({
      type: 'contact',
      form: { name: String(name).trim(), email: String(email).trim(), subject: subjectLabel, message: String(message).trim() },
      campaign: campaign && typeof campaign === 'object' ? campaign : undefined,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/special-offer', requireApiKey, async (req, res) => {
  try {
    const { name, phone, email, campaign } = req.body ?? {};
    if (!name || !phone) {
      return res.status(400).json({ error: 'Missing required fields: name, phone' });
    }
    if (!resend) {
      return res.status(503).json({ error: 'Email service not configured' });
    }

    const nameStr = String(name).trim();
    const phoneStr = String(phone).trim();
    const emailStr = email ? String(email).trim() : '';

    // 1. Thank-you email to the submitter (only if they gave an email)
    if (emailStr) {
      const thankYouResult = await resend.emails.send({
        from: fromEmail,
        to: [emailStr],
        subject: `We got your details – DevPoint`,
        html: specialOfferThankYouHtml(nameStr, phoneStr, emailStr),
      });
      if (thankYouResult.error) {
        console.error('Special offer thank-you email error:', thankYouResult.error);
        return res.status(500).json({ error: 'Failed to send confirmation email', detail: thankYouResult.error.message });
      }
    }

    // 2. Lead notification to you
    const leadResult = await resend.emails.send({
      from: fromEmail,
      to: [leadEmail],
      subject: `New lead (Special offer): ${nameStr}`,
      html: specialOfferLeadHtml(nameStr, phoneStr, emailStr),
    });
    if (leadResult.error) {
      console.error('Special offer lead email error:', leadResult.error);
      return res.status(500).json({ error: 'Failed to send lead notification', detail: leadResult.error.message });
    }

    await saveLead({
      type: 'special_offer',
      form: { name: nameStr, phone: phoneStr, email: emailStr || undefined },
      campaign: campaign && typeof campaign === 'object' ? campaign : undefined,
    });

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Special offer API error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.listen(port, () => {
  console.log(`Email API running at http://localhost:${port}`);
});
