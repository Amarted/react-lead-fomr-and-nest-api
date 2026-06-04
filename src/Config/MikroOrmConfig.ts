import { defineConfig } from '@mikro-orm/sqlite';

export const mikroOrmConfig = defineConfig({
  dbName: process.env['DB_NAME'] ?? ':memory:',
  debug: true,
  migrations: { path: './Migrations' },
});
