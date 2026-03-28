import prisma from '@/lib/db_client';
import KanbanClient from './KanbanClient';
import { getKanbanData } from './actions';
import { requireAuth } from '@/lib/auth';

export default async function KanbanPage() {
  // Ensure user is authenticated
  const session = await requireAuth();
  
  // Fetch initial data
  const initialData = await getKanbanData();
  
  // Fetch all users for assignment dropdowns
  const allUsers = await prisma.user.findMany({
    select: { id: true, name: true, avatar: true }
  });

  return (
    <KanbanClient 
      initialData={initialData} 
      allUsers={allUsers}
      currentUser={session}
    />
  );
}
