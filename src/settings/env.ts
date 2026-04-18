import 'dotenv/config'
import { secret } from './secret'

export const mode = process.env.NODE_ENV || 'development'
export const port = parseInt(process.env.PORT_APP || '3000', 10)

export const dbConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  user: secret.user || 'postgres',
  password: secret.password || '',
  database: process.env.DB_NAME || 'ras',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  wwoDB: process.env.DB_WORK_WITHOUT,
}

export const orm = process.env.DB_ORM || 'knex'
