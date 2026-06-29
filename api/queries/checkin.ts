import { getDb } from "./connection";
import { checkIns, scheduleTasks } from "@db/schema";
import { eq, and, count, sql } from "drizzle-orm";
import type { SQL } from "drizzle-orm";

export async function findCheckInsByUserAndDate(userId: number, date: string) {
  return getDb()
    .select({
      id: checkIns.id,
      userId: checkIns.userId,
      taskId: checkIns.taskId,
      checkInDate: checkIns.checkInDate,
      points: checkIns.points,
      note: checkIns.note,
      createdAt: checkIns.createdAt,
    })
    .from(checkIns)
    .where(and(eq(checkIns.userId, userId), sql`${checkIns.checkInDate} = ${date}`));
}

export async function findTodayCheckIns(userId: number, date: string) {
  const results = await getDb()
    .select({
      id: checkIns.id,
      userId: checkIns.userId,
      taskId: checkIns.taskId,
      checkInDate: checkIns.checkInDate,
      points: checkIns.points,
      note: checkIns.note,
      createdAt: checkIns.createdAt,
      taskTitle: scheduleTasks.title,
      taskIcon: scheduleTasks.icon,
      taskColor: scheduleTasks.color,
    })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(eq(checkIns.userId, userId), sql`${checkIns.checkInDate} = ${date}`));
  return results;
}

export async function createCheckIn(data: {
  userId: number;
  taskId: number;
  checkInDate: string;
  points?: number;
  note?: string;
}) {
  // Check if already checked in
  const existing = await getDb()
    .select()
    .from(checkIns)
    .where(
      and(
        eq(checkIns.userId, data.userId),
        eq(checkIns.taskId, data.taskId),
        sql`${checkIns.checkInDate} = ${data.checkInDate}`
      )
    )
    .limit(1);

  if (existing.length > 0) {
    return null; // Already checked in
  }

  const result = await getDb()
    .insert(checkIns)
    .values({
      userId: data.userId,
      taskId: data.taskId,
      checkInDate: data.checkInDate,
      points: data.points ?? 10,
      note: data.note,
    })
    .returning({ id: checkIns.id });
  return result[0];
}

export async function getCheckInStats(userId: number) {
  const totalCheckIns = await getDb()
    .select({ count: count() })
    .from(checkIns)
    .where(eq(checkIns.userId, userId));

  const totalPoints = await getDb()
    .select({ total: sql<number>`COALESCE(SUM(${checkIns.points}), 0)` })
    .from(checkIns)
    .where(eq(checkIns.userId, userId));

  return {
    totalCheckIns: totalCheckIns[0]?.count ?? 0,
    totalPoints: totalPoints[0]?.total ?? 0,
  };
}

export async function getConsecutiveDays(userId: number) {
  // Get all unique check-in dates ordered by date descending
  const dates = await getDb()
    .select({
      date: checkIns.checkInDate,
      count: sql<number>`COUNT(*)`,
    })
    .from(checkIns)
    .where(eq(checkIns.userId, userId))
    .groupBy(checkIns.checkInDate)
    .orderBy(sql`${checkIns.checkInDate} DESC`);

  if (dates.length === 0) return 0;

  let consecutive = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < dates.length; i++) {
    const checkDate = new Date(dates[i].date);
    checkDate.setHours(0, 0, 0, 0);
    const diffDays = Math.floor((today.getTime() - checkDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === i) {
      consecutive++;
    } else {
      break;
    }
  }

  return consecutive;
}

export async function getSubjectCheckInCount(userId: number, subject: string) {
  const result = await getDb()
    .select({ count: count() })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(eq(checkIns.userId, userId), eq(scheduleTasks.subject, subject)));

  return result[0]?.count ?? 0;
}

export async function getSubjectCheckInCountByCode(userId: number, code: string) {
  // code like "morning" for early bird, etc.
  const conditions: SQL[] = [eq(checkIns.userId, userId)];

  if (code === "morning") {
    // Early bird: check-ins before 9am
    conditions.push(sql`${scheduleTasks.startTime} < '09:00'`);
  }

  const result = await getDb()
    .select({ count: count() })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(...conditions));

  return result[0]?.count ?? 0;
}
