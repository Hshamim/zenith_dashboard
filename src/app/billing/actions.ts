'use server';

import prisma from '@/lib/db_client';
import { requireAuth } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function updateUserSubscription(subscription: 'free' | 'pro' | 'enterprise') {
  const session = await requireAuth();
  
  await prisma.user.update({
    where: { email: session.email },
    data: { subscription }
  });

  revalidatePath('/');
  revalidatePath('/billing');
  
  return { success: true };
}
