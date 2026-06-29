import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import {
  findAllAchievements,
  findUserAchievements,
  unlockAchievement,
  seedAchievements,
  checkAchievementUnlocked,
} from "./queries/achievements";
import { addPoints } from "./queries/points";

export const achievementRouter = createRouter({
  list: authedQuery.query(async () => {
    await seedAchievements();
    return findAllAchievements();
  }),
  myAchievements: authedQuery.query(({ ctx }) =>
    findUserAchievements(ctx.user.id),
  ),
  unlock: authedQuery
    .input(z.object({
      achievementId: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      const alreadyUnlocked = await checkAchievementUnlocked(ctx.user.id, input.achievementId);
      if (alreadyUnlocked) {
        return { success: false, message: "Already unlocked" };
      }

      const result = await unlockAchievement({
        userId: ctx.user.id,
        achievementId: input.achievementId,
      });

      if (result) {
        // Add achievement points
        const achievements = await findAllAchievements();
        const achievement = achievements.find(a => a.id === input.achievementId);
        if (achievement) {
          await addPoints({
            userId: ctx.user.id,
            points: achievement.points,
            type: "achievement",
            description: `解锁成就: ${achievement.name}`,
            relatedId: input.achievementId,
          });
        }
      }

      return { success: !!result, id: result?.id };
    }),
});
