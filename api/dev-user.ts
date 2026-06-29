import type { User } from '@db/schema';

export const devUser: User = {
  id: 1,
  unionId: 'local-family-user',
  name: '小主人',
  email: null,
  avatar: null,
  role: 'admin',
  createdAt: new Date('2026-06-01T00:00:00+08:00'),
  updatedAt: new Date('2026-06-01T00:00:00+08:00'),
  lastSignInAt: new Date(),
};
