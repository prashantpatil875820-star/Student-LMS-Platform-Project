import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';

export async function PUT(req: Request) {
  try {
    await requireAdmin();
    const data = await req.json();

    const settings = await prisma.settings.upsert({
      where: { id: 'default' },
      update: {
        websiteName: data.websiteName,
        tagline: data.tagline,
        logoUrl: data.logoUrl,
        youtubeUrl: data.youtubeUrl,
        telegramUrl: data.telegramUrl,
        instagramUrl: data.instagramUrl,
        contactInfo: data.contactInfo,
        upiId: data.upiId,
        paymentQrUrl: data.paymentQrUrl,
      },
      create: {
        id: 'default',
        websiteName: data.websiteName || 'Pad Le Betaa – GTU',
        tagline: data.tagline || 'Your Ultimate GTU Study Companion!',
        logoUrl: data.logoUrl || '/logo.png',
        youtubeUrl: data.youtubeUrl || '',
        telegramUrl: data.telegramUrl || '',
        instagramUrl: data.instagramUrl || '',
        contactInfo: data.contactInfo || '',
        upiId: data.upiId || 'padlebetaa@upi',
        paymentQrUrl: data.paymentQrUrl || '/qr-code.png',
      },
    });

    return NextResponse.json({ success: true, settings });
  } catch (error: any) {
    if (error?.message === 'UNAUTHORIZED_ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
