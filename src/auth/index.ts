import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { openAPI } from 'better-auth/plugins';
import { db } from '@/db';
import { kv } from '@/lib/kv';

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
  }),
  secondaryStorage: kv,
  basePath: '/api/auth',
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    openAPI({
      path: '/reference',
      theme: 'default',
    }),
  ],
});

export type AuthType = typeof auth;
