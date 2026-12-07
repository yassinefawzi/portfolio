# Yassine Fawzi — Portfolio

Full-stack developer portfolio built with Next.js, TypeScript, Tailwind CSS and Framer Motion.

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Nodemailer (contact form)

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set Gmail SMTP values in `.env.local` for the contact form.

## Contact form env

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=fawziyassine0@gmail.com
SMTP_PASS=your-gmail-app-password
SMTP_FROM=fawziyassine0@gmail.com
CONTACT_TO=fawziyassine0@gmail.com
```

## Deploy

Configured for Vercel. Add the same SMTP variables in the Vercel project settings.
