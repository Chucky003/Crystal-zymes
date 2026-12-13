import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';
import { createServer as createViteServer } from 'vite';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const BOOTSTRAPPED_ADMIN_EMAIL = 'c7739269@gmail.com';
const DEFAULT_ENQUIRY_EMAIL = 'champcryst@gmail.com';
const ENQUIRY_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ENQUIRY_PHONE_REGEX = /^[0-9+\-\s()]+$/;

// Simple in-memory IP rate limiter for enquiry notifications
const rateBucket = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (rateBucket.size > 500) {
    for (const [key, val] of rateBucket.entries()) {
      if (now > val.resetAt) rateBucket.delete(key);
    }
  }
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + 60_000 });
    return true;
  }
  if (entry.count >= 8) return false;
  entry.count += 1;
  return true;
}

async function verifyAdminIdToken(idToken: string): Promise<boolean> {
  if (!idToken) return false;
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseConfig.apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken })
      }
    );
    if (!res.ok) return false;
    const data = (await res.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
    };
    const user = data.users?.[0];
    return Boolean(user && user.emailVerified && user.email === BOOTSTRAPPED_ADMIN_EMAIL);
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/enquiry-notify', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({ error: 'Too many requests. Please wait a minute and try again.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ error: 'Spam check failed.' });
      return;
    }

    const fullName = String(body.fullName || '').trim();
    const companyName = String(body.companyName || '').trim();
    const businessEmail = String(body.businessEmail || '').trim();
    const phoneNumber = String(body.phoneNumber || '').trim();
    const country = String(body.country || '').trim();
    const industry = String(body.industry || '').trim();
    const productInterest = String(body.productInterest || '').trim();
    const subject = String(body.subject || '').trim();
    const message = String(body.message || '').trim();
    const referenceId = String(body.referenceId || '').trim();

    if (
      fullName.length < 2 ||
      companyName.length < 2 ||
      !ENQUIRY_EMAIL_REGEX.test(businessEmail) ||
      !ENQUIRY_PHONE_REGEX.test(phoneNumber) ||
      country.length < 2 ||
      subject.length < 3 ||
      message.length < 10
    ) {
      res.status(400).json({ error: 'Invalid enquiry payload.' });
      return;
    }

    const destinationEmail =
      process.env.ENQUIRY_NOTIFICATION_EMAIL?.trim() ||
      (typeof body.publicEmailHint === 'string' && ENQUIRY_EMAIL_REGEX.test(body.publicEmailHint.trim())
        ? body.publicEmailHint.trim()
        : DEFAULT_ENQUIRY_EMAIL);

    // 1. Optional Google Apps Script Webhook (zero-SMTP Gmail delivery)
    const appsScriptUrl = process.env.APPS_SCRIPT_WEBHOOK_URL?.trim();
    if (appsScriptUrl) {
      try {
        const scriptRes = await fetch(appsScriptUrl, {
          method: 'POST',
          signal: AbortSignal.timeout(5000),
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: destinationEmail,
            referenceId,
            fullName,
            companyName,
            businessEmail,
            phoneNumber,
            country,
            industry,
            productInterest,
            subject,
            message
          })
        });
        if (scriptRes.ok) {
          res.json({
            notified: true,
            notificationStatus: 'sent',
            message: `Enquiry delivered directly to ${destinationEmail} via Google Apps Script.`
          });
          return;
        }
      } catch (err) {
        console.error('Google Apps Script webhook error:', err);
      }
    }

    // 2. Optional SMTP fallback if user supplies SMTP credentials
    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: { user: smtpUser, pass: smtpPass }
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || smtpUser,
          to: destinationEmail,
          replyTo: businessEmail,
          subject: `[Crystal Zymes Enquiry] ${subject}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${fullName}`,
            `Company: ${companyName}`,
            `Email: ${businessEmail}`,
            `Phone: ${phoneNumber}`,
            `Country: ${country}`,
            `Industry: ${industry}`,
            `Product Interest: ${productInterest}`,
            '',
            'Message:',
            message
          ].join('\n')
        });

        res.json({
          notified: true,
          notificationStatus: 'sent',
          message: `Enquiry submitted and sent to ${destinationEmail}.`
        });
        return;
      } catch (err) {
        console.error('SMTP notification error:', err);
      }
    }

    // Return immediately so client-side FormSubmit browser script handles zero-SMTP email delivery
    res.json({
      notified: false,
      notificationStatus: 'pending_email_config',
      message: `No server mail relay configured; client script will handle delivery to ${destinationEmail}.`
    });
  });

  app.post('/api/upload-pdf', async (req, res) => {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    const authorized = await verifyAdminIdToken(token);
    if (!authorized) {
      res.status(403).json({ error: 'Administrator verification required.' });
      return;
    }

    const { fileName, dataBase64 } = req.body as { fileName?: string; dataBase64?: string };
    if (!fileName || !dataBase64) {
      res.status(400).json({ error: 'Missing file payload.' });
      return;
    }

    const safeName = `${Date.now()}_${fileName.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    if (!safeName.toLowerCase().endsWith('.pdf')) {
      res.status(400).json({ error: 'Only .pdf documents are permitted.' });
      return;
    }

    const buffer = Buffer.from(dataBase64, 'base64');
    if (buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      res.status(400).json({ error: 'Invalid PDF header.' });
      return;
    }

    const uploadsDir = path.resolve(process.cwd(), 'public', 'uploads');
    fs.mkdirSync(uploadsDir, { recursive: true });
    fs.writeFileSync(path.join(uploadsDir, safeName), buffer);

    res.json({
      url: `/uploads/${safeName}`,
      fileName: safeName
    });
  });

  app.use('/uploads', express.static(path.resolve(process.cwd(), 'public', 'uploads')));

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Crystal Zymes server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
