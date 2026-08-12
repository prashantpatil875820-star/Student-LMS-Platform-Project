import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { materialId, studentName, studentEmail, paymentReference, amount } = await req.json();

    if (!materialId || !studentName || !studentEmail || !paymentReference) {
      return NextResponse.json(
        { error: 'Material, student name, email, and UPI UTR reference ID are required' },
        { status: 400 }
      );
    }

    const material = await prisma.material.findUnique({
      where: { id: materialId },
    });

    if (!material) {
      return NextResponse.json({ error: 'Material not found' }, { status: 404 });
    }

    // Create payment request with PENDING status
    const paymentRequest = await prisma.paymentRequest.create({
      data: {
        materialId,
        studentName,
        studentEmail: studentEmail.toLowerCase().trim(),
        paymentReference: paymentReference.trim(),
        amount: parseFloat(amount) || material.price,
        status: 'PENDING',
      },
    });

    return NextResponse.json({
      success: true,
      message: 'Payment request submitted! Admin will verify your UTR reference within minutes.',
      paymentRequest,
    });
  } catch (error) {
    console.error('Payment request error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
