import 'dotenv/config';
import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';

const DB_FILE_NAME="file:./drizzle/local/local.db"

const client = createClient({ url: DB_FILE_NAME! });
export const db = drizzle({ client });

