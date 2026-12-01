import { NextResponse, type NextRequest } from 'next/server';
import { ADMIN_COOKIE, isAdminTokenValid } from '@/lib/admin-auth';

export async function proxy(req: NextRequest) {
  if (req.nextUrl.pathname === '/admin/drumuri-acces/login') {
    return NextResponse.next();
  }

  const token = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!(await isAdminTokenValid(token))) {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = '/admin/drumuri-acces/login';
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/drumuri-acces/:path*'],
};
