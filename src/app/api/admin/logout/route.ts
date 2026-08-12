import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST() {
  const response = NextResponse.json({ success: true, message: 'Admin logged out' });
  response.cookies.delete('padlebetaa_admin_token');
  return response;
}
