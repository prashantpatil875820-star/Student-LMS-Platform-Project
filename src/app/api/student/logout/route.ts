import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Student logged out' });
  response.cookies.delete('padlebetaa_student_token');
  return response;
}
