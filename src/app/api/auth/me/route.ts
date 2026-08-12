import { NextResponse } from 'next/server';
import { getCurrentAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    return NextResponse.json({ admin });
  } catch (error) {
    return NextResponse.json({ admin: null });
  }
}
