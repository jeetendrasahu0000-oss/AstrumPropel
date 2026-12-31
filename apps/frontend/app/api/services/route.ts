import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await getDatabase();
    const items = await db
      .collection('services')
      .find({ published: { $ne: false } })
      .sort({ order: 1 })
      .toArray();
    return NextResponse.json({ success: true, data: items });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: error instanceof Error ? error.message : 'Failed to load services.' },
      { status: 500 },
    );
  }
}
