import { revalidatePath } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  const authHeader = req.headers.get('x-revalidate-secret');

  if (secret && authHeader !== secret) {
    return NextResponse.json({ revalidated: false, message: 'Invalid secret' }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as { path?: string };
  const targetPath = body.path || '/';
  revalidatePath(targetPath, 'layout');

  return NextResponse.json({ revalidated: true, path: targetPath, timestamp: Date.now() });
}
