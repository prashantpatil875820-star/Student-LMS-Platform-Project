import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    let settings = await prisma.settings.findUnique({
      where: { id: 'default' },
    });

    if (!settings) {
      settings = await prisma.settings.create({
        data: {
          id: 'default',
          websiteName: 'Pad Le Betaa – GTU',
          tagline: 'Your Ultimate GTU Study Companion! Free & Paid Notes, Exam Updates & GTU IMPs.',
          youtubeUrl: 'https://youtube.com/@padlebetaa',
          telegramUrl: 'https://t.me/padlebetaagtu',
          instagramUrl: 'https://instagram.com/padlebetaa',
          contactInfo: 'Email: support@padlebetaa.com | Telegram: @padlebetaagtu',
          upiId: 'padlebetaa@upi',
          paymentQrUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=padlebetaa@upi&pn=Pad%20Le%20Betaa%20GTU&cu=INR',
          logoUrl: '/logo.png',
        },
      });
    }

    return NextResponse.json({ settings });
  } catch (error) {
    console.error('Fetch settings error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
