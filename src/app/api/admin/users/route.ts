import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    await requireAdmin(request);

    const students = await prisma.studentUser.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        enrollmentNo: true,
        branch: true,
        semester: true,
        status: true,
        createdAt: true,
        _count: {
          select: { paymentRequests: true }
        }
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, students, total: students.length });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to fetch registered students' }, { status: 500 });
  }
}
