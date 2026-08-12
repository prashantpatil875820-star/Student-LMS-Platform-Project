import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'pad-le-betaa-super-secret-key-2026-production-ready';

export interface AdminSession {
  id: string;
  email: string;
  role?: 'ADMIN';
}

export function signToken(payload: { id: string; email: string; role?: 'ADMIN' }): string {
  return jwt.sign({ role: 'ADMIN', ...payload }, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): AdminSession | null {
  try {
    return jwt.verify(token, JWT_SECRET) as AdminSession;
  } catch (error) {
    return null;
  }
}

export async function getCurrentAdmin(request?: any): Promise<AdminSession | null> {
  const cookieStore = cookies();
  const token = cookieStore.get('padlebetaa_admin_token')?.value || cookieStore.get('padlebetaa_token')?.value;

  if (!token) return null;

  const decoded = verifyToken(token);
  if (!decoded) return null;

  const admin = await prisma.admin.findUnique({
    where: { id: decoded.id },
    select: { id: true, email: true },
  });

  if (!admin) return null;

  return {
    id: admin.id,
    email: admin.email,
    role: 'ADMIN',
  };
}

export async function requireAdmin(request?: any): Promise<AdminSession> {
  const admin = await getCurrentAdmin();
  if (!admin) {
    throw new Error('UNAUTHORIZED_ADMIN');
  }
  return admin;
}

export const signAdminToken = signToken;

export async function verifyAdmin(request?: any): Promise<AdminSession | null> {
  return getCurrentAdmin();
}
