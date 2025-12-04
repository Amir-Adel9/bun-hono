import { drizzle } from 'drizzle-orm/bun-sql';
import { SQL } from 'bun';
import { schema } from './schema';

const client = new SQL(Bun.env.DB_URL!);

const db = drizzle({ client, schema });

export { db };
