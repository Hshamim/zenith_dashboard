import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'zenith-secret-key-1234567890-secure-enough'
);

export type AuthUser = {
  id: string;
  email: string;
  name?: string;
  role: 'ADMIN' | 'MANAGER' | 'USER';
  subscription: 'free' | 'pro' | 'enterprise';
  avatar?: string;
};

export async function createToken(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('24h')
    .sign(SECRET);
}

export async function verifyToken(token: string): Promise<any | null> {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload;
  } catch (error) {
    return null;
  }
}

export async function getSession(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('zenith-auth-token')?.value;
  if (!token) return null;
  
  const payload = await verifyToken(token);
  if (!payload) return null;

  // Always fetch fresh data from DB for subscription and roles
  const prisma = (await import('@/lib/db_client')).default;
  const user = await prisma.user.findUnique({
    where: { email: payload.email as string }
  });

  if (!user) return null;

  return {
    id: user.id,
    email: user.email,
    name: user.name || payload.name,
    role: user.role as any,
    subscription: user.subscription as any,
    avatar: user.avatar || payload.avatar
  };
}

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    redirect('/auth/login');
  }
  return session;
}

export async function requireRole(allowedRoles: ('ADMIN' | 'MANAGER' | 'USER')[]) {
  const session = await requireAuth();
  if (!allowedRoles.includes(session.role)) {
    redirect('/apps'); // or an unauthorized page
  }
  return session;
}
