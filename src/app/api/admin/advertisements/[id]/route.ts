import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin(request);
    const { id } = params;
    const body = await request.json();

    const { title, imageUrl, redirectUrl, status } = body;

    const existing = await prisma.advertisement.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Advertisement not found' }, { status: 404 });
    }

    const updated = await prisma.advertisement.update({
      where: { id },
      data: {
        title: title !== undefined ? title : existing.title,
        imageUrl: imageUrl !== undefined ? imageUrl : existing.imageUrl,
        redirectUrl: redirectUrl !== undefined ? redirectUrl : existing.redirectUrl,
        status: status !== undefined ? status : existing.status,
      },
    });

    return NextResponse.json({ success: true, advertisement: updated });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to update advertisement' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin(request);
    const { id } = params;

    await prisma.advertisement.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Advertisement deleted' });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to delete advertisement' }, { status: 500 });
  }
}
