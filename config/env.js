import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local`,
debug: false,
 })

export const {
  PORT, NODE_ENV, SERVER_URL,
  DB_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  ARCJET_ENV,
  ARCJET_KEY,
  EMAIL_PASSWORD,
  QSTASH_TOKEN, QSTASH_URL,
} = process.env;