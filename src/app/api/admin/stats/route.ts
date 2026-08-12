import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await requireAdmin();

    const [
      totalMaterials,
      freeMaterials,
      paidMaterials,
      pendingPayments,
      approvedPayments,
      revenueAggregate,
      newsCount,
      adsCount,
      recentPayments,
    ] = await Promise.all([
      prisma.material.count(),
      prisma.material.count({ where: { type: 'FREE' } }),
      prisma.material.count({ where: { type: 'PAID' } }),
      prisma.paymentRequest.count({ where: { status: 'PENDING' } }),
      prisma.paymentRequest.count({ where: { status: 'APPROVED' } }),
      prisma.paymentRequest.aggregate({
        where: { status: 'APPROVED' },
        _sum: { amount: true },
      }),
      prisma.news.count(),
      prisma.advertisement.count({ where: { status: 'ACTIVE' } }),
      prisma.paymentRequest.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        include: { material: { select: { title: true } } },
      }),
    ]);

    return NextResponse.json({
      stats: {
        totalMaterials,
        freeMaterials,
        paidMaterials,
        pendingPayments,
        approvedPayments,
        totalRevenue: revenueAggregate._sum.amount || 0,
        newsCount,
        adsCount,
      },
      recentPayments,
    });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }
    console.error('Admin Stats error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
