import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const reference = searchParams.get('reference')?.trim();
    const email = searchParams.get('email')?.trim();

    if (!reference && !email) {
      return NextResponse.json({ error: 'Please provide payment reference (UTR) or email' }, { status: 400 });
    }

    const whereClause: any = {};
    if (reference) whereClause.paymentReference = reference;
    if (email) whereClause.studentEmail = email.toLowerCase();

    const paymentRequests = await prisma.paymentRequest.findMany({
      where: whereClause,
      include: {
        material: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    if (paymentRequests.length === 0) {
      return NextResponse.json({ error: 'No payment request found matching reference or email' }, { status: 404 });
    }

    const formattedResults = paymentRequests.map((req) => {
      const isApproved = req.status === 'APPROVED';
      return {
        id: req.id,
        studentName: req.studentName,
        studentEmail: req.studentEmail,
        paymentReference: req.paymentReference,
        amount: req.amount,
        status: req.status,
        createdAt: req.createdAt,
        verifiedAt: req.verifiedAt,
        material: {
          id: req.material.id,
          title: req.material.title,
          subject: req.material.subject,
          semester: req.material.semester,
          unit: req.material.unit,
          materialUrl: isApproved ? req.material.materialUrl : null,
        }
      };
    });

    return NextResponse.json({ success: true, paymentRequests: formattedResults });
  } catch (error: any) {
    console.error('Error verifying payment:', error);
    return NextResponse.json({ error: 'Failed to verify payment' }, { status: 500 });
  }
}
