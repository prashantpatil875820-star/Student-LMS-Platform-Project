import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    await requireAdmin(request);
    const body = await request.json();

    const { title, imageUrl, redirectUrl, status } = body;

    if (!title || !imageUrl) {
      return NextResponse.json({ error: 'Title and image URL are required' }, { status: 400 });
    }

    const ad = await prisma.advertisement.create({
      data: {
        title,
        imageUrl,
        redirectUrl: redirectUrl || null,
        status: status || 'ACTIVE',
      },
    });

    return NextResponse.json({ success: true, advertisement: ad }, { status: 201 });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to create advertisement' }, { status: 500 });
  }
}
