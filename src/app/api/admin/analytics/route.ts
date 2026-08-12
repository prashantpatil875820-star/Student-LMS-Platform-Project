import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    await requireAdmin(request);

    // 1. Total Metrics
    const totalStudents = await prisma.studentUser.count();
    const totalVisitorLogs = await prisma.visitorLog.count();

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayVisits = await prisma.visitorLog.count({
      where: { timestamp: { gte: todayStart } },
    });

    const approvedPayments = await prisma.paymentRequest.findMany({
      where: { status: 'APPROVED' },
      select: { amount: true },
    });
    const totalRevenue = approvedPayments.reduce((acc, curr) => acc + (curr.amount || 0), 0);

    // 2. Prepare 7-day Breakdown Charts Data
    const daysData: Array<{
      dateLabel: string;
      visitors: number;
      signups: number;
      revenue: number;
    }> = [];

    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const day = new Date();
      day.setDate(now.getDate() - i);
      
      const startOfDay = new Date(day);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(day);
      endOfDay.setHours(23, 59, 59, 999);

      const label = startOfDay.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });

      // Visitor count on this day
      const vCount = await prisma.visitorLog.count({
        where: { timestamp: { gte: startOfDay, lte: endOfDay } },
      });

      // Student Signups on this day
      const sCount = await prisma.studentUser.count({
        where: { createdAt: { gte: startOfDay, lte: endOfDay } },
      });

      // Revenue on this day
      const dayApproved = await prisma.paymentRequest.findMany({
        where: {
          status: 'APPROVED',
          verifiedAt: { gte: startOfDay, lte: endOfDay },
        },
        select: { amount: true },
      });
      const rSum = dayApproved.reduce((acc, curr) => acc + (curr.amount || 0), 0);

      daysData.push({
        dateLabel: label,
        visitors: vCount,
        signups: sCount,
        revenue: rSum,
      });
    }

    return NextResponse.json({
      success: true,
      analytics: {
        totalStudents,
        totalVisitorLogs,
        todayVisits,
        totalRevenue,
        chartData: daysData,
      },
    });
  } catch (error: any) {
    if (error.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Unauthorized Admin Access' }, { status: 401 });
    }
    console.error('Error fetching admin analytics:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
