import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { env } from '../lib/env'
import * as schema from '@db/schema'
import * as relations from '@db/relations'

const fullSchema = { ...schema, ...relations }

let sqlite: Database.Database | undefined
let instance: ReturnType<typeof drizzle<typeof fullSchema>> | undefined

export function getDb() {
  if (!instance) {
    sqlite = new Database(env.databaseUrl)
    instance = drizzle(sqlite, { schema: fullSchema })
  }
  return instance
}
