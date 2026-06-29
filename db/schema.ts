import {
  sqliteTable,
  integer,
  text,
} from 'drizzle-orm/sqlite-core'

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  unionId: text('unionId').notNull().unique(),
  name: text('name'),
  email: text('email'),
  avatar: text('avatar'),
  role: text('role', { enum: ['user', 'admin'] }).notNull().default('user'),
  createdAt: integer('createdAt', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updatedAt', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  lastSignInAt: integer('lastSignInAt', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})

export type User = typeof users.$inferSelect
export type InsertUser = typeof users.$inferInsert

export const scheduleTasks = sqliteTable('schedule_tasks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('userId').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  icon: text('icon').notNull(),
  color: text('color').notNull(),
  startTime: text('startTime').notNull(),
  endTime: text('endTime').notNull(),
  subject: text('subject').notNull(),
  points: integer('points').notNull().default(10),
  sortOrder: integer('sortOrder').notNull().default(0),
  isActive: integer('isActive', { mode: 'boolean' }).notNull().default(true),
  createdAt: integer('createdAt', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})

export type ScheduleTask = typeof scheduleTasks.$inferSelect
export type InsertScheduleTask = typeof scheduleTasks.$inferInsert

export const checkIns = sqliteTable('check_ins', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('userId').notNull(),
  taskId: integer('taskId').notNull(),
  checkInDate: text('checkInDate').notNull(),
  points: integer('points').notNull().default(10),
  note: text('note'),
  createdAt: integer('createdAt', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})

export type CheckIn = typeof checkIns.$inferSelect
export type InsertCheckIn = typeof checkIns.$inferInsert

export const pointsHistory = sqliteTable('points_history', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('userId').notNull(),
  points: integer('points').notNull(),
  type: text('type').notNull(),
  description: text('description').notNull(),
  relatedId: integer('relatedId'),
  createdAt: integer('createdAt', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})

export type PointsHistory = typeof pointsHistory.$inferSelect
export type InsertPointsHistory = typeof pointsHistory.$inferInsert

export const achievements = sqliteTable('achievements', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  code: text('code').notNull().unique(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  icon: text('icon').notNull(),
  color: text('color').notNull(),
  requirementType: text('requirementType').notNull(),
  requirementValue: integer('requirementValue').notNull(),
  requirementSubject: text('requirementSubject'),
  points: integer('points').notNull().default(50),
  createdAt: integer('createdAt', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})

export type Achievement = typeof achievements.$inferSelect
export type InsertAchievement = typeof achievements.$inferInsert

export const userAchievements = sqliteTable('user_achievements', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('userId').notNull(),
  achievementId: integer('achievementId').notNull(),
  unlockedAt: integer('unlockedAt', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
})

export type UserAchievement = typeof userAchievements.$inferSelect
export type InsertUserAchievement = typeof userAchievements.$inferInsert
