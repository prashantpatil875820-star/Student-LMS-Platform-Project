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

    const { title, semester, subject, unit, description, type, price, materialUrl, thumbnail, status } = body;

    const existing = await prisma.material.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Material not found' }, { status: 404 });
    }

    const updated = await prisma.material.update({
      where: { id },
      data: {
        title: title !== undefined ? title : existing.title,
        semester: semester !== undefined ? Number(semester) : existing.semester,
        subject: subject !== undefined ? subject : existing.subject,
        unit: unit !== undefined ? unit : existing.unit,
        description: description !== undefined ? description : existing.description,
        type: type !== undefined ? (type === 'PAID' ? 'PAID' : 'FREE') : existing.type,
        price: price !== undefined ? Number(price) : existing.price,
        materialUrl: materialUrl !== undefined ? materialUrl : existing.materialUrl,
        thumbnail: thumbnail !== undefined ? thumbnail : existing.thumbnail,
        status: status !== undefined ? status : existing.status,
      },
    });

    return NextResponse.json({ success: true, material: updated });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to update material' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await requireAdmin(request);
    const { id } = params;

    await prisma.material.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Material deleted successfully' });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to delete material' }, { status: 500 });
  }
}
