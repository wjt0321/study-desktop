import { authRouter } from "./auth-router";
import { scheduleRouter } from "./scheduleRouter";
import { checkinRouter } from "./checkinRouter";
import { pointsRouter } from "./pointsRouter";
import { achievementRouter } from "./achievementRouter";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  schedule: scheduleRouter,
  checkin: checkinRouter,
  points: pointsRouter,
  achievement: achievementRouter,
});

export type AppRouter = typeof appRouter;
