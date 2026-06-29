import { z } from "zod";
import { createRouter, authedQuery } from "./middleware";
import {
  findTasksByUser,
  findAllTasksByUser,
  createTask,
  updateTask,
  deleteTask,
  restoreTask,
  deactivateAllTasks,
} from "./queries/schedule";

export const scheduleRouter = createRouter({
  list: authedQuery.query(({ ctx }) =>
    findTasksByUser(ctx.user.id),
  ),
  listAll: authedQuery.query(({ ctx }) =>
    findAllTasksByUser(ctx.user.id),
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
  restore: authedQuery
    .input(z.object({ id: z.number() }))
    .mutation(({ ctx, input }) =>
      restoreTask(input.id, ctx.user.id),
    ),
  resetDefaults: authedQuery
    .mutation(async ({ ctx }) => {
      await deactivateAllTasks(ctx.user.id);
      const defaults = [
        { title: '晨读积累', description: '朗读古诗、课文或英语短文 15 分钟，培养语感与专注。', icon: 'sunrise', color: '#FF6B6B', startTime: '08:30', endTime: '08:50', subject: 'morning', points: 10 },
        { title: '语文学习', description: '按每周计划完成字词、阅读理解、作文或表达训练。', icon: 'book-open', color: '#FF8A65', startTime: '09:00', endTime: '10:00', subject: 'chinese', points: 15 },
        { title: '数学训练', description: '完成口算、计算、应用题与预习内容，重点巩固四升五衔接知识。', icon: 'calculator', color: '#45B7D1', startTime: '10:15', endTime: '11:15', subject: 'math', points: 15 },
        { title: '英语听读', description: '完成单词积累、跟读、听力和基础句型训练。', icon: 'headphones', color: '#9B59B6', startTime: '14:00', endTime: '14:40', subject: 'english', points: 15 },
        { title: '运动时间', description: '跳绳、跑步、球类或户外活动 1 小时，增强体能。', icon: 'footprints', color: '#2ECC71', startTime: '16:00', endTime: '17:00', subject: 'sport', points: 10 },
        { title: '阅读与整理', description: '课外阅读 20 分钟，并整理错题、摘抄或第二天任务。', icon: 'star', color: '#FFE066', startTime: '19:30', endTime: '20:10', subject: 'reading', points: 10 },
      ];
      for (let index = 0; index < defaults.length; index += 1) {
        await createTask({ ...defaults[index], userId: ctx.user.id, sortOrder: index + 1 });
      }
    }),
});
