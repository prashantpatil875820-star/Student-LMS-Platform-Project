import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await requireAdmin();
    const advertisements = await prisma.advertisement.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ advertisements });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();
    const { title, imageUrl, redirectUrl, status } = await req.json();

    if (!title || !imageUrl) {
      return NextResponse.json({ error: 'Title and image URL are required' }, { status: 400 });
    }

    const advertisement = await prisma.advertisement.create({
      data: {
        title,
        imageUrl,
        redirectUrl: redirectUrl || null,
        status: status || 'ACTIVE',
      },
    });

    return NextResponse.json({ success: true, advertisement });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const data = await req.json();
    const { id, ...updateData } = data;

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    const updated = await prisma.advertisement.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ success: true, advertisement: updated });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    await prisma.advertisement.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
