import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const DB_FILE_NAME="file:./drizzle/local/local.db"

export default defineConfig({
  out: './drizzle/migrations',
  schema: './drizzle/schema.ts',
  dialect: 'sqlite',
  dbCredentials: {
    url: DB_FILE_NAME!,
  },
  verbose: true,
  strict: true,
});