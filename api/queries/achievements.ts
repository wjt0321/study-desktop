import { getDb } from "./connection";
import { achievements, userAchievements } from "@db/schema";
import { eq, and } from "drizzle-orm";

export async function findAllAchievements() {
  return getDb().select().from(achievements);
}

export async function findUserAchievements(userId: number) {
  const result = await getDb()
    .select({
      id: userAchievements.id,
      userId: userAchievements.userId,
      achievementId: userAchievements.achievementId,
      unlockedAt: userAchievements.unlockedAt,
      achievementCode: achievements.code,
      achievementName: achievements.name,
      achievementDescription: achievements.description,
      achievementIcon: achievements.icon,
      achievementColor: achievements.color,
      achievementPoints: achievements.points,
    })
    .from(userAchievements)
    .innerJoin(achievements, eq(userAchievements.achievementId, achievements.id))
    .where(eq(userAchievements.userId, userId));

  return result;
}

export async function checkAchievementUnlocked(userId: number, achievementId: number) {
  const result = await getDb()
    .select()
    .from(userAchievements)
    .where(
      and(
        eq(userAchievements.userId, userId),
        eq(userAchievements.achievementId, achievementId)
      )
    )
    .limit(1);

  return result.length > 0;
}

export async function unlockAchievement(data: {
  userId: number;
  achievementId: number;
}) {
  // Check if already unlocked
  const existing = await getDb()
    .select()
    .from(userAchievements)
    .where(
      and(
        eq(userAchievements.userId, data.userId),
        eq(userAchievements.achievementId, data.achievementId)
      )
    )
    .limit(1);

  if (existing.length > 0) {
    return null; // Already unlocked
  }

  const result = await getDb()
    .insert(userAchievements)
    .values(data)
    .returning({ id: userAchievements.id });
  return result[0];
}

export async function seedAchievements() {
  const existing = await getDb().select().from(achievements);
  if (existing.length > 0) return;

  const defaultAchievements = [
    {
      code: "early_bird",
      name: "早起鸟",
      description: "连续3天在8:30前完成晨读签到",
      icon: "sunrise",
      color: "#FF6B6B",
      requirementType: "streak",
      requirementValue: 3,
      requirementSubject: "morning",
      points: 50,
    },
    {
      code: "math_genius",
      name: "数学小天才",
      description: "连续5天完成数学任务",
      icon: "calculator",
      color: "#45B7D1",
      requirementType: "streak",
      requirementValue: 5,
      requirementSubject: "math",
      points: 100,
    },
    {
      code: "reading_star",
      name: "阅读之星",
      description: "累计阅读时长达到20小时",
      icon: "book-open",
      color: "#4ECDC4",
      requirementType: "count",
      requirementValue: 20,
      requirementSubject: "reading",
      points: 150,
    },
    {
      code: "household_helper",
      name: "家务能手",
      description: "累计完成家务签到10次",
      icon: "star",
      color: "#FFE066",
      requirementType: "count",
      requirementValue: 10,
      requirementSubject: "chore",
      points: 80,
    },
    {
      code: "english_master",
      name: "英语达人",
      description: "连续7天完成英语学习任务",
      icon: "headphones",
      color: "#9B59B6",
      requirementType: "streak",
      requirementValue: 7,
      requirementSubject: "english",
      points: 120,
    },
    {
      code: "sport_champion",
      name: "运动健将",
      description: "累计完成运动签到15次",
      icon: "footprints",
      color: "#2ECC71",
      requirementType: "count",
      requirementValue: 15,
      requirementSubject: "sport",
      points: 100,
    },
    {
      code: "perfect_week",
      name: "完美一周",
      description: "连续7天完成所有任务签到",
      icon: "trophy",
      color: "#FF6B6B",
      requirementType: "streak",
      requirementValue: 7,
      requirementSubject: null,
      points: 200,
    },
    {
      code: "first_step",
      name: "第一步",
      description: "完成第一次签到",
      icon: "check-circle",
      color: "#4ECDC4",
      requirementType: "count",
      requirementValue: 1,
      requirementSubject: null,
      points: 10,
    },
  ];

  await getDb().insert(achievements).values(defaultAchievements);
}
