// import { NextResponse } from 'next/server';

// export function middleware(request) {
//   const session = request.cookies.get('session');
//   const isProtectedPage = request.nextUrl.pathname.startsWith('/add-item');

//   if (isProtectedPage && !session) {
//     return NextResponse.redirect(new URL('/login', request.url));
//   }
//   return NextResponse.next();
// }




import { NextResponse } from 'next/server';

export function middleware(request) {
  const session = request.cookies.get('session');

  // Agar user logged in nahi hai aur /add-item pe ja raha hai
  if (request.nextUrl.pathname.startsWith('/add-item') && !session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
}