import { getDb } from "./connection";
import { pointsHistory } from "@db/schema";
import { eq, desc, sql } from "drizzle-orm";

export async function findPointsHistoryByUser(userId: number, limit = 50) {
  return getDb()
    .select()
    .from(pointsHistory)
    .where(eq(pointsHistory.userId, userId))
    .orderBy(desc(pointsHistory.createdAt))
    .limit(limit);
}

export async function addPoints(data: {
  userId: number;
  points: number;
  type: string;
  description: string;
  relatedId?: number;
}) {
  const result = await getDb()
    .insert(pointsHistory)
    .values(data)
    .returning({ id: pointsHistory.id });
  return result[0];
}

export async function getTotalPoints(userId: number) {
  const result = await getDb()
    .select({ total: sql<number>`COALESCE(SUM(${pointsHistory.points}), 0)` })
    .from(pointsHistory)
    .where(eq(pointsHistory.userId, userId));

  return result[0]?.total ?? 0;
}
