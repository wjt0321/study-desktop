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
      taskSubject: scheduleTasks.subject,
    })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(eq(checkIns.userId, userId), sql`${checkIns.checkInDate} = ${date}`));
  return results;
}

export async function findCheckInHistory(
  userId: number,
  options: { subject?: string; startDate?: string; endDate?: string; limit?: number } = {},
) {
  const conditions: SQL[] = [eq(checkIns.userId, userId)];
  if (options.subject) {
    conditions.push(eq(scheduleTasks.subject, options.subject));
  }
  if (options.startDate) {
    conditions.push(sql`${checkIns.checkInDate} >= ${options.startDate}`);
  }
  if (options.endDate) {
    conditions.push(sql`${checkIns.checkInDate} <= ${options.endDate}`);
  }

  const query = getDb()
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
      taskSubject: scheduleTasks.subject,
    })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(...conditions))
    .orderBy(sql`${checkIns.checkInDate} DESC, ${checkIns.createdAt} DESC`);

  if (options.limit) {
    return query.limit(options.limit);
  }
  return query;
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

function formatDateKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function eachDateInRange(startDate: string, endDate: string) {
  const dates: string[] = [];
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const cursor = new Date(start);
  while (cursor.getTime() <= end.getTime()) {
    dates.push(formatDateKey(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

export async function getReviewSummary(
  userId: number,
  options: { startDate: string; endDate: string; subject?: string },
) {
  const dateConditions: SQL[] = [
    eq(checkIns.userId, userId),
    sql`${checkIns.checkInDate} >= ${options.startDate}`,
    sql`${checkIns.checkInDate} <= ${options.endDate}`,
  ];
  if (options.subject) {
    dateConditions.push(eq(scheduleTasks.subject, options.subject));
  }

  // Total check-ins and points in range
  const totalCheckInsResult = await getDb()
    .select({ count: count() })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(...dateConditions));

  const totalPointsResult = await getDb()
    .select({ total: sql<number>`COALESCE(SUM(${checkIns.points}), 0)` })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(...dateConditions));

  // Daily trend
  const dailyResult = await getDb()
    .select({
      date: checkIns.checkInDate,
      count: sql<number>`COUNT(*)`,
      points: sql<number>`COALESCE(SUM(${checkIns.points}), 0)`,
    })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(...dateConditions))
    .groupBy(checkIns.checkInDate)
    .orderBy(checkIns.checkInDate);

  const allDates = eachDateInRange(options.startDate, options.endDate);
  const dailyMap = new Map(dailyResult.map((d) => [d.date, { count: d.count, points: d.points }]));
  const dailyTrend = allDates.map((date) => ({
    date,
    count: dailyMap.get(date)?.count ?? 0,
    points: dailyMap.get(date)?.points ?? 0,
  }));

  // Subject distribution
  const subjectConditions: SQL[] = [
    eq(checkIns.userId, userId),
    sql`${checkIns.checkInDate} >= ${options.startDate}`,
    sql`${checkIns.checkInDate} <= ${options.endDate}`,
  ];
  const subjectResult = await getDb()
    .select({
      subject: scheduleTasks.subject,
      count: sql<number>`COUNT(*)`,
      points: sql<number>`COALESCE(SUM(${checkIns.points}), 0)`,
    })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(...subjectConditions))
    .groupBy(scheduleTasks.subject)
    .orderBy(sql`COUNT(*) DESC`);

  const subjectDistribution = subjectResult.map((s) => ({
    subject: s.subject ?? 'other',
    count: s.count,
    points: s.points,
  }));

  // Task rankings: include all active tasks and merge with check-in counts
  const allTasks = await getDb()
    .select({
      id: scheduleTasks.id,
      title: scheduleTasks.title,
      subject: scheduleTasks.subject,
      color: scheduleTasks.color,
    })
    .from(scheduleTasks)
    .where(and(eq(scheduleTasks.userId, userId), eq(scheduleTasks.isActive, true)));

  const taskCountConditions: SQL[] = [
    eq(checkIns.userId, userId),
    sql`${checkIns.checkInDate} >= ${options.startDate}`,
    sql`${checkIns.checkInDate} <= ${options.endDate}`,
  ];
  if (options.subject) {
    taskCountConditions.push(eq(scheduleTasks.subject, options.subject));
  }

  const taskCountsResult = await getDb()
    .select({
      taskId: checkIns.taskId,
      count: sql<number>`COUNT(*)`,
      points: sql<number>`COALESCE(SUM(${checkIns.points}), 0)`,
    })
    .from(checkIns)
    .innerJoin(scheduleTasks, eq(checkIns.taskId, scheduleTasks.id))
    .where(and(...taskCountConditions))
    .groupBy(checkIns.taskId);

  const taskCountMap = new Map(taskCountsResult.map((t) => [t.taskId, { count: t.count, points: t.points }]));

  const taskRankings = allTasks
    .filter((task) => !options.subject || task.subject === options.subject)
    .map((task) => ({
      taskId: task.id,
      title: task.title,
      subject: task.subject ?? 'other',
      color: task.color,
      count: taskCountMap.get(task.id)?.count ?? 0,
      points: taskCountMap.get(task.id)?.points ?? 0,
    }))
    .sort((a, b) => b.count - a.count || b.points - a.points);

  const lowFrequencyTasks = taskRankings
    .filter((t) => t.count === 0)
    .slice(0, 5)
    .map((t) => ({ taskId: t.taskId, title: t.title, subject: t.subject, color: t.color }));

  return {
    totalCheckIns: totalCheckInsResult[0]?.count ?? 0,
    totalPoints: totalPointsResult[0]?.total ?? 0,
    dailyTrend,
    subjectDistribution,
    taskRankings,
    lowFrequencyTasks,
  };
}
