import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ success: false, message: 'Invalid JSON payload.' }, { status: 400 });
    }

    // Honeypot anti-spam check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json({ success: true, message: 'Message received.' });
    }

    const fullName = String(body.fullName || body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const companyName = String(body.companyName || '').trim();
    const subject = String(body.subject || body.serviceRequired || 'General Inquiry').trim();
    const message = String(body.message || '').trim();

    if (fullName.length < 2) {
      return NextResponse.json({ success: false, message: 'Full name is required.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ success: false, message: 'Valid email address is required.' }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json({ success: false, message: 'Message must be at least 10 characters.' }, { status: 400 });
    }

    const db = await getDatabase();
    const result = await db.collection('contacts').insertOne({
      fullName,
      email,
      phone: phone || null,
      companyName: companyName || null,
      subject,
      message,
      status: 'NEW',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        data: { id: String(result.insertedId) },
        message: 'Thank you for contacting AstrumPropel. Your message has been saved.',
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Unable to save contact submission.',
      },
      { status: 500 },
    );
  }
}
