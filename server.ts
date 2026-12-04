import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');
const INQUIRIES_FILE = path.resolve(DATA_DIR, 'inquiries.json');

interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  country: string;
  companyName: string;
  serviceRequired: string;
  projectBudget: string;
  projectDescription: string;
  submittedAt: string;
  forwarded: boolean;
}

// Simple in-memory rate limit store (max 10 contact requests per 15 min per IP)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 10;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.endsWith('.local') ||
      host === '169.254.169.254'
    ) {
      return false;
    }
    if (net.isIP(host)) {
      if (
        host.startsWith('10.') ||
        host.startsWith('192.168.') ||
        host.startsWith('127.') ||
        host.startsWith('169.254.') ||
        /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
      ) {
        return false;
      }
    }
    return true;
  } catch {
    return false;
  }
}

async function appendInquiry(record: ContactSubmission): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  if (!INQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }

  let existing: ContactSubmission[] = [];
  try {
    const content = await fs.readFile(INQUIRIES_FILE, 'utf8');
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.push(record);
  await fs.writeFile(INQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

function escapePdfText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')
    .replace(/[^\x20-\x7E]/g, '-');
}

function buildResumePdfBuffer(): Buffer {
  const lines: Array<{ text: string; size: number; bold?: boolean; gapAfter?: number }> = [
    { text: 'SHRAVANI PRAKASH KUMBHAR', size: 18, bold: true, gapAfter: 4 },
    { text: 'Aspiring AI Engineer | Full-Stack Developer | Computer Science Student', size: 10.5, bold: false, gapAfter: 4 },
    { text: 'Maharashtra, India  |  +91 95612 69502  |  shravanikumbhar63@gmail.com', size: 9.5, bold: false, gapAfter: 3 },
    { text: 'github.com/shravanikumbhar63-alt  |  linkedin.com/in/shravani-kumbhar-0b9a8a421', size: 9, bold: false, gapAfter: 12 },

    { text: 'PROFILE SUMMARY', size: 11.5, bold: true, gapAfter: 5 },
    { text: 'Computer Science diploma student passionate about Artificial Intelligence, full-stack web', size: 9.5, gapAfter: 3 },
    { text: 'development, and business automation. Experienced in turning ideas into modern,', size: 9.5, gapAfter: 3 },
    { text: 'user-friendly digital products using React, TypeScript, Node.js, MySQL, and AI APIs.', size: 9.5, gapAfter: 12 },

    { text: 'EDUCATION', size: 11.5, bold: true, gapAfter: 5 },
    { text: 'Diploma in Computer Science (3rd Year)', size: 10, bold: true, gapAfter: 2 },
    { text: 'Karmaveer Bhaurao Patil Polytechnic, Satara, Maharashtra', size: 9.5, gapAfter: 12 },

    { text: 'EXPERIENCE', size: 11.5, bold: true, gapAfter: 5 },
    { text: 'Web Development Intern  -  Squirrel InfoTech, Satara (3 Months)', size: 10, bold: true, gapAfter: 3 },
    { text: '- Gained practical exposure to modern web development and AI tools.', size: 9.5, gapAfter: 2 },
    { text: '- Built animated websites and strengthened frontend engineering fundamentals.', size: 9.5, gapAfter: 2 },
    { text: '- Improved technical communication, confidence, and team collaboration.', size: 9.5, gapAfter: 12 },

    { text: 'TECHNICAL SKILLS', size: 11.5, bold: true, gapAfter: 5 },
    { text: 'Languages: C, C++, Java, Python', size: 9.5, gapAfter: 3 },
    { text: 'Frontend: HTML, CSS, JavaScript, React, TypeScript, Tailwind CSS', size: 9.5, gapAfter: 3 },
    { text: 'Backend & Database: Node.js, Express.js, MySQL', size: 9.5, gapAfter: 3 },
    { text: 'AI & Tools: AI Tools, AI Integration, API Integration, VS Code, Git & GitHub (Learning)', size: 9.5, gapAfter: 12 },

    { text: 'KEY PROJECTS', size: 11.5, bold: true, gapAfter: 5 },
    { text: '1. FlowPilot (AI & Full-Stack - Active Prototype)', size: 10, bold: true, gapAfter: 2 },
    { text: '   AI-powered business process automation platform built with React, TypeScript, Tailwind,', size: 9.5, gapAfter: 2 },
    { text: '   Node.js, Express.js, MySQL, and AI APIs for visual workflows and execution tracking.', size: 9.5, gapAfter: 6 },
    { text: '2. CodeCraft (Educational Technology - In Development)', size: 10, bold: true, gapAfter: 2 },
    { text: '   Computer learning platform featuring structured roadmaps, study notes, interview prep,', size: 9.5, gapAfter: 2 },
    { text: '   progress tracking, and an AI Doubt Solver using React, TypeScript, Node.js, and MySQL.', size: 9.5, gapAfter: 6 },
    { text: '3. Priya Foods (E-Commerce Web Concept)', size: 10, bold: true, gapAfter: 2 },
    { text: '   Digital storefront concept showcasing traditional Indian food products and catalog flows.', size: 9.5, gapAfter: 6 },
    { text: '4. NFC Google Review Platform (Web Platform Concept)', size: 10, bold: true, gapAfter: 2 },
    { text: '   Concept connecting NFC review cards and QR codes to Google review dashboards.', size: 9.5, gapAfter: 12 },

    { text: 'CAREER INTERESTS', size: 11.5, bold: true, gapAfter: 4 },
    { text: 'Artificial Intelligence, Full-Stack Web Development, Software Engineering, Business Automation.', size: 9.5, gapAfter: 4 },
  ];

  const streamOps: string[] = ['BT'];
  let y = 760;
  for (const line of lines) {
    const fontKey = line.bold ? '/F2' : '/F1';
    streamOps.push(`${fontKey} ${line.size} Tf`);
    streamOps.push(`1 0 0 1 54 ${y} Tm`);
    streamOps.push(`(${escapePdfText(line.text)}) Tj`);
    y -= line.size + (line.gapAfter ?? 4);
  }
  streamOps.push('ET');

  const contentStream = streamOps.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${Buffer.byteLength(contentStream, 'utf8')} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

async function startServer(): Promise<void> {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/api/resume', (_req: Request, res: Response) => {
    const pdfBuffer = buildResumePdfBuffer();
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Shravani_Prakash_Kumbhar_Resume.pdf"');
    res.setHeader('Content-Length', String(pdfBuffer.length));
    res.send(pdfBuffer);
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;

    const fullName = sanitizeText(body.fullName, 100);
    const email = sanitizeText(body.email, 150);
    const country = sanitizeText(body.country, 80);
    const companyName = sanitizeText(body.companyName, 120);
    const serviceRequired = sanitizeText(body.serviceRequired, 100);
    const projectBudget = sanitizeText(body.projectBudget, 80);
    const projectDescription = sanitizeText(body.projectDescription, 2000);

    const fieldErrors: Record<string, string> = {};

    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!isValidEmail(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (country.length < 2) {
      fieldErrors.country = 'Please specify your country.';
    }
    if (!serviceRequired) {
      fieldErrors.serviceRequired = 'Please select the service you need.';
    }
    if (!projectBudget) {
      fieldErrors.projectBudget = 'Please select an estimated budget range.';
    }
    if (projectDescription.length < 15) {
      fieldErrors.projectDescription = 'Please describe your project in at least 15 characters.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    let forwarded = false;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    const record: ContactSubmission = {
      id: `INQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      fullName,
      email,
      country,
      companyName,
      serviceRequired,
      projectBudget,
      projectDescription,
      submittedAt: new Date().toISOString(),
      forwarded: false,
    };

    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      try {
        const webhookRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(5000),
        });
        forwarded = webhookRes.ok;
      } catch {
        forwarded = false;
      }
    }

    record.forwarded = forwarded;

    try {
      await appendInquiry(record);
      res.status(201).json({
        success: true,
        inquiryId: record.id,
        submittedAt: record.submittedAt,
        forwarded,
        message: 'Thank you for reaching out. Your inquiry has been recorded and Shravani will reply shortly.',
      });
    } catch {
      res.status(500).json({
        error: 'Unable to save your inquiry on the server right now. Please try emailing directly.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
