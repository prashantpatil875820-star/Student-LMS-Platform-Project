import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { path } = await request.json().catch(() => ({ path: '/' }));

    const userAgent = request.headers.get('user-agent') || undefined;
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '127.0.0.1';

    await prisma.visitorLog.create({
      data: {
        path: path || '/',
        userAgent: userAgent ? userAgent.substring(0, 200) : null,
        ipHash: ip ? ip.substring(0, 30) : null,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    // Fail silently to keep tracking lightweight
    return NextResponse.json({ success: false }, { status: 200 });
  }
}
