import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function GET() {
  try {
    await requireAdmin();

    const paymentRequests = await prisma.paymentRequest.findMany({
      include: { material: true },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ paymentRequests });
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
    const { id, status } = await req.json();

    if (!id || !status) {
      return NextResponse.json({ error: 'ID and status required' }, { status: 400 });
    }

    const updated = await prisma.paymentRequest.update({
      where: { id },
      data: {
        status, // APPROVED or REJECTED
        verifiedAt: status === 'APPROVED' ? new Date() : null,
      },
      include: { material: true },
    });

    return NextResponse.json({ success: true, paymentRequest: updated });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
