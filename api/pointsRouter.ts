import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import { findPointsHistoryByUser, getTotalPoints } from "./queries/points";

export const pointsRouter = createRouter({
  history: authedQuery
    .input(z.object({
      limit: z.number().optional(),
    }).optional())
    .query(({ ctx, input }) =>
      findPointsHistoryByUser(ctx.user.id, input?.limit ?? 50),
    ),
  total: authedQuery.query(({ ctx }) =>
    getTotalPoints(ctx.user.id),
  ),
});
