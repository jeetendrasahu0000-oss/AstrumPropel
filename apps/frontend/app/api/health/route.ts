import { NextResponse } from 'next/server';
import { getDatabase, isMongoConfigured } from '@/lib/mongodb';

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json(
      {
        success: false,
        database: 'not_configured',
        message: 'Set MONGODB_URI and MONGODB_DB_NAME in environment variables.',
      },
      { status: 503 },
    );
  }

  try {
    const db = await getDatabase();
    await db.command({ ping: 1 });
    return NextResponse.json({
      success: true,
      database: 'connected',
      dbName: db.databaseName,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        database: 'error',
        message: error instanceof Error ? error.message : 'Unable to connect to MongoDB Atlas.',
      },
      { status: 500 },
    );
  }
}
