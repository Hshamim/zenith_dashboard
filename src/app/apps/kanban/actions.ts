'use server';

import prisma from '@/lib/db_client';
import { revalidatePath } from 'next/cache';
import { Priority } from '@prisma/client';
import { requireAuth } from '@/lib/auth';

// --- Column Actions ---

export async function getKanbanData() {
  const session = await requireAuth();
  const userId = session.id;

  let columns = await prisma.column.findMany({
    where: { userId },
    orderBy: { order: 'asc' },
    include: {
      tasks: {
        orderBy: { order: 'asc' },
        include: { assignee: true }
      }
    }
  });

  // Seed default columns if new user
  if (columns.length === 0) {
    const defaults = [
      { title: 'To Do', color: 'slate', order: 0 },
      { title: 'In Progress', color: 'teal', order: 1 },
      { title: 'Review', color: 'indigo', order: 2 },
      { title: 'Done', color: 'emerald', order: 3 },
    ];
    
    await prisma.$transaction(
      defaults.map(d => prisma.column.create({
        data: { ...d, userId }
      }))
    );

    columns = await prisma.column.findMany({
      where: { userId },
      orderBy: { order: 'asc' },
      include: {
        tasks: {
          orderBy: { order: 'asc' },
          include: { assignee: true }
        }
      }
    });
  }

  return columns;
}

export async function updateColumnsOrder(columnIds: string[]) {
  const session = await requireAuth();
  const userId = session.id;

  const updates = columnIds.map((id, index) => 
    prisma.column.update({
      where: { id, userId },
      data: { order: index }
    })
  );
  await prisma.$transaction(updates);
  revalidatePath('/apps/kanban');
}

export async function toggleColumnCollapse(columnId: string, isCollapsed: boolean) {
  const session = await requireAuth();
  await prisma.column.update({
    where: { id: columnId, userId: session.id },
    data: { isCollapsed }
  });
  revalidatePath('/apps/kanban');
}

// --- Task Actions ---

export async function createTask(data: {
  title: string;
  columnId: string;
  priority: Priority;
  assigneeId?: string;
}) {
  const session = await requireAuth();
  const userId = session.id;
  
  // Get max order in the column for THIS user
  const lastTask = await prisma.task.findFirst({
    where: { columnId: data.columnId, userId },
    orderBy: { order: 'desc' }
  });
  
  const newOrder = lastTask ? lastTask.order + 1 : 0;

  await prisma.task.create({
    data: {
      ...data,
      userId,
      order: newOrder,
    }
  });
  revalidatePath('/apps/kanban');
}

/**
 * Robust Reordering logic:
 * Instead of simple increments, we fetch the target state and re-apply all indices.
 * This guarantees no "same position" overlaps.
 */
export async function updateTaskColumn(taskId: string, newColumnId: string, newOrder: number) {
  const session = await requireAuth();
  const userId = session.id;
  
  await prisma.$transaction(async (tx) => {
    // 1. Fetch current tasks in the target column
    const tasks = await tx.task.findMany({
      where: { columnId: newColumnId, userId },
      orderBy: { order: 'asc' }
    });

    // 2. Filter out the moving task if it was already there
    const otherTasks = tasks.filter(t => t.id !== taskId);

    // 3. Inject task at new position
    const movingTask = await tx.task.findUnique({ where: { id: taskId, userId } });
    if (!movingTask) throw new Error("Task not found or access denied");

    const reordered = [...otherTasks];
    reordered.splice(newOrder, 0, movingTask);

    // 4. Update ALL tasks in that column with their final order
    const updates = reordered.map((t, idx) => 
      tx.task.update({
        where: { id: t.id },
        data: { columnId: newColumnId, order: idx }
      })
    );

    await Promise.all(updates);
  });
  
  revalidatePath('/apps/kanban');
}

/**
 * Persist the final card order after a drag. Each entry is a column and the
 * full, ordered list of task ids it should contain; every listed task gets
 * that column and its index as `order`. Used for both same-column reorders
 * (one entry) and cross-column moves (source + destination entries).
 */
export async function saveTaskPositions(columns: { columnId: string; taskIds: string[] }[]) {
  const session = await requireAuth();
  const userId = session.id;

  const columnIds = [...new Set(columns.map(c => c.columnId))];
  const owned = await prisma.column.count({ where: { id: { in: columnIds }, userId } });
  if (owned !== columnIds.length) throw new Error('Column not found or access denied');

  await prisma.$transaction(
    columns.flatMap(c =>
      c.taskIds.map((id, index) =>
        prisma.task.update({
          where: { id, userId },
          data: { columnId: c.columnId, order: index },
        })
      )
    )
  );
  revalidatePath('/apps/kanban');
}

export async function deleteTask(taskId: string) {
  const session = await requireAuth();
  await prisma.task.delete({
    where: { id: taskId, userId: session.id }
  });
  revalidatePath('/apps/kanban');
}

export async function updateColumn(columnId: string, data: { 
  title?: string, 
  color?: string, 
  limit?: number, 
  isCollapsed?: boolean 
}) {
  const session = await requireAuth();
  await prisma.column.update({
    where: { id: columnId, userId: session.id },
    data
  });
  revalidatePath('/apps/kanban');
}

export async function createColumn(title: string, color: string = 'teal') {
  const session = await requireAuth();
  const userId = session.id;

  const lastColumn = await prisma.column.findFirst({
    where: { userId },
    orderBy: { order: 'desc' }
  });
  const newOrder = lastColumn ? lastColumn.order + 1 : 0;

  await prisma.column.create({
    data: {
      title,
      color,
      userId,
      order: newOrder,
    }
  });
  revalidatePath('/apps/kanban');
}

export async function deleteColumn(columnId: string) {
  const session = await requireAuth();
  const userId = session.id;

  await prisma.$transaction(async (tx) => {
    // 1. Delete all tasks in column (only if owned by user)
    await tx.task.deleteMany({
      where: { columnId, userId }
    });
    // 2. Delete the column
    await tx.column.delete({
      where: { id: columnId, userId }
    });
  });
  revalidatePath('/apps/kanban');
}

export async function updateTask(taskId: string, data: {
  title?: string;
  description?: string;
  priority?: Priority;
  date?: string;
  tags?: string;
}) {
  const session = await requireAuth();
  await prisma.task.update({
    where: { id: taskId, userId: session.id },
    data
  });
  revalidatePath('/apps/kanban');
}
