import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // ✅ ยกเว้นไฟล์ static และ API จากการตรวจสอบ
    if (
        pathname.startsWith('/_next/') ||
        pathname.startsWith('/api/') ||
        pathname.startsWith('/public/') ||
        pathname === '/favicon.ico' ||
        pathname === '/signup' ||
        pathname === '/login'
    ) {
        return NextResponse.next();
    }

    // ✅ ดึง token จาก Cookie
    const token = request.cookies.get('auth_token')?.value;

    // ❌ ถ้าไม่มี Token -> redirect ไปที่ Signin
    if (!token) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}