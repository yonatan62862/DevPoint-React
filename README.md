<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/dc67352b-ee74-43be-9afa-655a774be42f

## Run Locally

**Prerequisites:**  Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the `GEMINI_API_KEY` in `.env.local` to your Gemini API key.
3. Run the app:
   ```bash
   npm run dev
   ```

## Contact & special-offer forms (email)

When someone submits the **Contact** or **Special offer** form, the app can:

- Send a **thank-you email** to the submitter (with their details and a short message).
- Send a **lead notification** to you at `davidhaiasor@gmail.com`.

To enable this:

1. **Run the email API** (in a second terminal):
   ```bash
   npm run server
   ```
   This starts the API on port 3001. The Vite dev server proxies `/api` to it.

2. **Configure Resend** in `.env` or `.env.local`:
   - Sign up at [resend.com](https://resend.com), create an API key at [resend.com/api-keys](https://resend.com/api-keys), and verify a domain at [resend.com/domains](https://resend.com/domains).
   - Add:
     - `RESEND_API_KEY` – your Resend API key
     - `FROM_EMAIL` – sender address (e.g. `DevPoint <noreply@yourdomain.com>`; must use a verified domain)
     - `LEAD_EMAIL=davidhaiasor@gmail.com` (optional; this is the default)

3. **Run both** for local testing: `npm run dev` in one terminal, `npm run server` in another.
