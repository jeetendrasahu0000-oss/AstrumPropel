import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await getDatabase();
    const items = await db
      .collection('testimonials')
      .find({ published: true })
      .sort({ createdAt: -1 })
      .toArray();
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to load testimonials.' },
      { status: 500 },
    );
  }
}
