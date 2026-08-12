import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || searchParams.get('query') || '';
    const semester = searchParams.get('semester');
    const subject = searchParams.get('subject');
    const type = searchParams.get('type');
    const status = searchParams.get('status') || 'ACTIVE';

    const where: any = {};

    if (status !== 'ALL') {
      where.status = status;
    }

    if (query) {
      where.OR = [
        { title: { contains: query } },
        { subject: { contains: query } },
        { description: { contains: query } },
        { unit: { contains: query } },
      ];
    }

    if (semester && semester !== 'ALL') {
      where.semester = parseInt(semester, 10);
    }

    if (subject && subject !== 'ALL') {
      where.subject = { contains: subject };
    }

    if (type && type !== 'ALL') {
      where.type = type; // FREE or PAID
    }

    const materials = await prisma.material.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ materials });
  } catch (error) {
    console.error('Fetch materials error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
