import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await requireAdmin();
    const materials = await prisma.material.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ materials });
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
    const data = await req.json();

    const {
      title,
      semester,
      subject,
      unit,
      description,
      type,
      price,
      materialUrl,
      thumbnail,
      status,
    } = data;

    if (!title || !semester || !subject || !unit || !materialUrl) {
      return NextResponse.json(
        { error: 'Title, semester, subject, unit, and material URL are required' },
        { status: 400 }
      );
    }

    const material = await prisma.material.create({
      data: {
        title,
        semester: parseInt(semester, 10),
        subject,
        unit,
        description: description || null,
        type: type === 'PAID' ? 'PAID' : 'FREE',
        price: type === 'PAID' ? parseFloat(price) || 0 : 0,
        materialUrl,
        thumbnail: thumbnail || null,
        status: status || 'ACTIVE',
      },
    });

    return NextResponse.json({ success: true, material });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    console.error('Admin create material error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const data = await req.json();
    const { id, ...updateData } = data;

    if (!id) {
      return NextResponse.json({ error: 'Material ID required' }, { status: 400 });
    }

    if (updateData.semester !== undefined) {
      updateData.semester = parseInt(updateData.semester, 10);
    }
    if (updateData.price !== undefined) {
      updateData.price = parseFloat(updateData.price) || 0;
    }

    const updated = await prisma.material.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({ success: true, material: updated });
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

    if (!id) return NextResponse.json({ error: 'Material ID required' }, { status: 400 });

    await prisma.material.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
