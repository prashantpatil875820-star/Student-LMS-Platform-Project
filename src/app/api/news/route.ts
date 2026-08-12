import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const news = await prisma.news.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { date: 'desc' },
    });

    return NextResponse.json({ news });
  } catch (error) {
    console.error('Fetch news error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
