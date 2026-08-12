import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signStudentToken } from '@/lib/studentAuth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const { name, email, password, enrollmentNo, branch, semester } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'Name, email, and password are required' }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();

    const existing = await prisma.studentUser.findUnique({
      where: { email: cleanEmail },
    });

    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists' }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const student = await prisma.studentUser.create({
      data: {
        name: name.trim(),
        email: cleanEmail,
        passwordHash,
        enrollmentNo: enrollmentNo?.trim() || null,
        branch: branch?.trim() || null,
        semester: semester ? Number(semester) : 1,
        status: 'ACTIVE',
      },
    });

    const token = signStudentToken({ id: student.id, email: student.email, name: student.name });

    const response = NextResponse.json({
      success: true,
      message: 'Student registered successfully',
      student: {
        id: student.id,
        name: student.name,
        email: student.email,
        enrollmentNo: student.enrollmentNo,
        branch: student.branch,
        semester: student.semester,
      },
      token,
    }, { status: 201 });

    response.cookies.set('padlebetaa_student_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 14 * 24 * 60 * 60,
      path: '/',
    });

    return response;
  } catch (error: any) {
    console.error('Error in student register:', error);
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
