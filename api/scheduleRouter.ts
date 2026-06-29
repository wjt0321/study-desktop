import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import { findTasksByUser, createTask, updateTask, deleteTask } from "./queries/schedule";

export const scheduleRouter = createRouter({
  list: authedQuery.query(({ ctx }) =>
    findTasksByUser(ctx.user.id),
  ),
  create: authedQuery
    .input(z.object({
      title: z.string().min(1),
      description: z.string().optional(),
      icon: z.string().min(1),
      color: z.string().min(1),
      startTime: z.string().min(1),
      endTime: z.string().min(1),
      subject: z.string().min(1),
      points: z.number().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(({ ctx, input }) =>
      createTask({ ...input, userId: ctx.user.id }),
    ),
  update: authedQuery
    .input(z.object({
      id: z.number(),
      title: z.string().optional(),
      description: z.string().optional(),
      icon: z.string().optional(),
      color: z.string().optional(),
      startTime: z.string().optional(),
      endTime: z.string().optional(),
      subject: z.string().optional(),
      points: z.number().optional(),
      sortOrder: z.number().optional(),
    }))
    .mutation(({ ctx, input }) => {
      const { id, ...data } = input;
      return updateTask(id, ctx.user.id, data);
    }),
  delete: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ ctx, input }) =>
      deleteTask(input.id, ctx.user.id),
    ),
});
