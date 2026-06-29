import { getDb } from "./connection";
import { scheduleTasks } from "@db/schema";
import { eq, and, asc } from "drizzle-orm";

export async function findTasksByUser(userId: number) {
  return getDb()
    .select()
    .from(scheduleTasks)
    .where(and(eq(scheduleTasks.userId, userId), eq(scheduleTasks.isActive, true)))
    .orderBy(asc(scheduleTasks.sortOrder));
}

export async function findAllTasksByUser(userId: number) {
  return getDb()
    .select()
    .from(scheduleTasks)
    .where(eq(scheduleTasks.userId, userId))
    .orderBy(asc(scheduleTasks.sortOrder));
}

export async function createTask(data: {
  userId: number;
  title: string;
  description?: string;
  icon: string;
  color: string;
  startTime: string;
  endTime: string;
  subject: string;
  points?: number;
  sortOrder?: number;
}) {
  const result = await getDb()
    .insert(scheduleTasks)
    .values(data)
    .returning({ id: scheduleTasks.id });
  return result[0];
}

export async function updateTask(
  taskId: number,
  userId: number,
  data: Partial<typeof scheduleTasks.$inferInsert>
) {
  await getDb()
    .update(scheduleTasks)
    .set(data)
    .where(and(eq(scheduleTasks.id, taskId), eq(scheduleTasks.userId, userId)));
}

export async function deleteTask(taskId: number, userId: number) {
  await getDb()
    .update(scheduleTasks)
    .set({ isActive: false })
    .where(and(eq(scheduleTasks.id, taskId), eq(scheduleTasks.userId, userId)));
}

export async function restoreTask(taskId: number, userId: number) {
  await getDb()
    .update(scheduleTasks)
    .set({ isActive: true })
    .where(and(eq(scheduleTasks.id, taskId), eq(scheduleTasks.userId, userId)));
}

export async function deactivateAllTasks(userId: number) {
  await getDb()
    .update(scheduleTasks)
    .set({ isActive: false })
    .where(eq(scheduleTasks.userId, userId));
}
