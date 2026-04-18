import knex from 'knex'
import { dbConfig } from '@/settings/env'

const instance = knex({
  client: 'pg',
  connection: dbConfig,
  pool: {
    min: 2,
    max: 10
  }
})

export default instance
