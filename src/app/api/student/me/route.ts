import { NextResponse } from 'next/server';
import { getCurrentStudent } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const student = await getCurrentStudent(request);
    if (!student) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }
    return NextResponse.json({ authenticated: true, student });
  } catch (error) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
