import { NextRequest, NextResponse } from 'next/server';

interface ContactBriefPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  message?: string;
  brief?: {
    productType?: string | null;
    ideaDescription?: string;
    capabilities?: string[];
    planNotes?: string;
    designDirection?: string | null;
    designPreferences?: string[];
    designNotes?: string;
    techCapabilities?: string[];
    customTech?: string;
    qualityPriorities?: string[];
    postLaunchSupport?: string[];
  };
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactBriefPayload;

    const fullName = body.fullName?.trim() || '';
    const email = body.email?.trim() || '';
    const phone = body.phone?.trim() || '';
    const companyName = body.companyName?.trim() || '';

    if (fullName.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your full name (at least 2 characters).' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid business email address.' },
        { status: 400 }
      );
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 18) {
      return NextResponse.json(
        { error: 'Please enter a valid phone number.' },
        { status: 400 }
      );
    }

    if (companyName.length < 2) {
      return NextResponse.json(
        { error: 'Please enter your company name.' },
        { status: 400 }
      );
    }

    // Optional forward to configured webhook if present in environment
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const forwardRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!forwardRes.ok) {
        return NextResponse.json(
          { error: 'Unable to deliver your project brief right now. Please try again.' },
          { status: 502 }
        );
      }
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload. Please check your details and try again.' },
      { status: 400 }
    );
  }
}
