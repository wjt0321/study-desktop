import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import {
  findTodayCheckIns,
  createCheckIn,
  getCheckInStats,
  getConsecutiveDays,
  getSubjectCheckInCount,
} from "./queries/checkin";
import { addPoints } from "./queries/points";

export const checkinRouter = createRouter({
  list: authedQuery
    .input(z.object({
      date: z.string(), // "YYYY-MM-DD"
    }))
    .query(({ ctx, input }) =>
      findTodayCheckIns(ctx.user.id, input.date),
    ),
  create: authedQuery
    .input(z.object({
      taskId: z.number(),
      date: z.string(),
      points: z.number().optional(),
      note: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const checkIn = await createCheckIn({
        userId: ctx.user.id,
        taskId: input.taskId,
        checkInDate: input.date,
        points: input.points,
        note: input.note,
      });

      if (checkIn) {
        // Add points
        await addPoints({
          userId: ctx.user.id,
          points: input.points ?? 10,
          type: "checkin",
          description: "签到获得积分",
          relatedId: input.taskId,
        });
      }

      return checkIn;
    }),
  stats: authedQuery.query(({ ctx }) =>
    getCheckInStats(ctx.user.id),
  ),
  consecutive: authedQuery.query(({ ctx }) =>
    getConsecutiveDays(ctx.user.id),
  ),
  subjectCount: authedQuery
    .input(z.object({ subject: z.string() }))
    .query(({ ctx, input }) =>
      getSubjectCheckInCount(ctx.user.id, input.subject),
    ),
});
