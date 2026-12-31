import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body) {
      return NextResponse.json({ success: false, message: 'Invalid JSON payload.' }, { status: 400 });
    }

    const fullName = String(body.fullName || body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const serviceRequired = String(body.serviceRequired || body.service || '').trim();
    const budget = String(body.budget || '').trim();
    const requirements = String(body.requirements || body.message || '').trim();

    if (fullName.length < 2) {
      return NextResponse.json({ success: false, message: 'Full name is required.' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ success: false, message: 'Valid email address is required.' }, { status: 400 });
    }
    if (!serviceRequired) {
      return NextResponse.json({ success: false, message: 'Please select a service.' }, { status: 400 });
    }
    if (requirements.length < 10) {
      return NextResponse.json({ success: false, message: 'Please provide at least 10 characters of project details.' }, { status: 400 });
    }

    const db = await getDatabase();
    const result = await db.collection('enquiries').insertOne({
      fullName,
      email,
      phone: phone || null,
      serviceRequired,
      budget: budget || null,
      requirements,
      status: 'NEW',
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    return NextResponse.json(
      {
        success: true,
        data: { id: String(result.insertedId) },
        message: 'Your enquiry has been submitted successfully.',
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : 'Unable to save enquiry.',
      },
      { status: 500 },
    );
  }
}
