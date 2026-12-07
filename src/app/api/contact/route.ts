import { NextResponse } from 'next/server';
import { contactSchema } from '@/lib/validation';

const rateLimitMap = new Map<string, { count: number; windowStart: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now - entry.windowStart > WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Too many requests from this address. Please wait a few minutes before trying again.',
        },
        { status: 429 }
      );
    }

    const rawBody: unknown = await request.json();
    const parsed = contactSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Please review the highlighted form fields and try again.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, email, subject, message, website } = parsed.data;

    // Honeypot check: silently reject automated bots
    if (website && website.length > 0) {
      return NextResponse.json(
        { ok: false, message: 'Submission rejected.' },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'AteizaTech Portfolio <onboarding@resend.dev>';

    if (resendApiKey && toEmail) {
      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[AteizaTech Contact] ${subject}`,
          text: `From: ${fullName} <${email}>\n\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            message: 'Email delivery service returned an error. Please try contacting via GitHub or email directly.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: 'Thank you. Your message has been validated and sent.',
      });
    }

    // Honest acknowledgment when email provider environment variables are not configured
    return NextResponse.json({
      ok: true,
      delivered: false,
      message:
        'Your inquiry passed server-side Zod validation. External email delivery is not configured yet (set RESEND_API_KEY and CONTACT_TO_EMAIL in environment variables to enable live dispatch).',
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
