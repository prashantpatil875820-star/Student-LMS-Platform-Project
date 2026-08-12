import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { prisma } from './prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'pad-le-betaa-super-secret-key-2026-production-ready';

export interface StudentSession {
  id: string;
  name: string;
  email: string;
  enrollmentNo?: string | null;
  branch?: string | null;
  semester?: number | null;
  role: 'STUDENT';
}

export function signStudentToken(payload: { id: string; email: string; name: string }): string {
  return jwt.sign({ ...payload, role: 'STUDENT' }, JWT_SECRET, { expiresIn: '14d' });
}

export function verifyStudentToken(token: string): StudentSession | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    if (decoded && decoded.role === 'STUDENT') {
      return {
        id: decoded.id,
        name: decoded.name,
        email: decoded.email,
        role: 'STUDENT',
      };
    }
    return null;
  } catch (error) {
    return null;
  }
}

export async function getCurrentStudent(req?: Request): Promise<StudentSession | null> {
  let token: string | undefined;

  try {
    const cookieStore = cookies();
    token = cookieStore.get('padlebetaa_student_token')?.value;
  } catch (err) {}

  if (!token && req) {
    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }
  }

  if (!token) return null;

  const decoded = verifyStudentToken(token);
  if (!decoded) return null;

  const dbStudent = await prisma.studentUser.findUnique({
    where: { id: decoded.id },
    select: {
      id: true,
      name: true,
      email: true,
      enrollmentNo: true,
      branch: true,
      semester: true,
      status: true,
    },
  });

  if (!dbStudent || dbStudent.status !== 'ACTIVE') return null;

  return {
    id: dbStudent.id,
    name: dbStudent.name,
    email: dbStudent.email,
    enrollmentNo: dbStudent.enrollmentNo,
    branch: dbStudent.branch,
    semester: dbStudent.semester,
    role: 'STUDENT',
  };
}

export async function requireStudent(req?: Request): Promise<StudentSession> {
  const student = await getCurrentStudent(req);
  if (!student) {
    throw new Error('UNAUTHORIZED_STUDENT');
  }
  return student;
}
