import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { materialId, studentName, studentEmail, paymentReference, amount } = await request.json();

    if (!materialId || !studentName || !studentEmail || !paymentReference) {
      return NextResponse.json({ error: 'Missing required payment details (materialId, studentName, studentEmail, paymentReference)' }, { status: 400 });
    }

    const material = await prisma.material.findUnique({
      where: { id: materialId },
    });

    if (!material) {
      return NextResponse.json({ error: 'Material not found' }, { status: 404 });
    }

    const existingRef = await prisma.paymentRequest.findFirst({
      where: { paymentReference: paymentReference.trim() },
    });

    if (existingRef) {
      return NextResponse.json({
        error: 'This Payment Reference / UTR number has already been submitted!',
        paymentRequest: existingRef,
      }, { status: 400 });
    }

    const paymentRequest = await prisma.paymentRequest.create({
      data: {
        materialId,
        studentName: studentName.trim(),
        studentEmail: studentEmail.trim().toLowerCase(),
        paymentReference: paymentReference.trim(),
        amount: Number(amount) || material.price,
        status: 'PENDING',
      },
      include: {
        material: {
          select: { title: true, subject: true, semester: true }
        }
      }
    });

    return NextResponse.json({
      success: true,
      message: 'Payment request submitted successfully! Admin will verify your UTR code shortly.',
      paymentRequest,
    }, { status: 201 });
  } catch (error: any) {
    console.error('Error submitting payment request:', error);
    return NextResponse.json({ error: 'Failed to submit payment request' }, { status: 500 });
  }
}
