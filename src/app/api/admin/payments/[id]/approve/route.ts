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

    const existing = await prisma.paymentRequest.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Payment request not found' }, { status: 404 });
    }

    const updated = await prisma.paymentRequest.update({
      where: { id },
      data: {
        status: 'APPROVED',
        verifiedAt: new Date(),
      },
      include: {
        material: true,
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Payment request approved successfully!',
      paymentRequest: updated,
    });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to approve payment' }, { status: 500 });
  }
}
