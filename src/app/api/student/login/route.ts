import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signStudentToken } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();

    const student = await prisma.studentUser.findUnique({
      where: { email: cleanEmail },
    });

    if (!student || student.status !== 'ACTIVE') {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, student.passwordHash);
    if (!isMatch) {
      return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
    }

    const token = signStudentToken({ id: student.id, email: student.email, name: student.name });

    const response = NextResponse.json({
      success: true,
      message: 'Student login successful',
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        enrollmentNo: student.enrollmentNo,
        branch: student.branch,
        semester: student.semester,
      },
      token,
    });

    response.cookies.set('padlebetaa_student_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 14 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error: any) {
    console.error('Error in student login:', error);
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}
