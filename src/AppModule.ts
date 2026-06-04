import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { LeadCapturingModule } from './LeadCapturing/LeadCapturingModule';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { MikroORM, SqliteDriver } from '@mikro-orm/sqlite';
import { DbLead } from './LeadCapturing/Infrastructure/Entities/DbLead';
import { TsMorphMetadataProvider } from '@mikro-orm/reflection';

/**
 * Главный модуль, для запуска приложения
 */
@Module({
  imports: [
    LeadCapturingModule,
    MikroOrmModule.forRoot({
      driver: SqliteDriver,
      entities: [DbLead],
      debug: process.env['NODE_ENV'] !== 'production' ? ['query', 'schema', 'slow-query'] : false,
      dbName: process.env['DB_NAME'] ?? ':memory:',
      metadataProvider: TsMorphMetadataProvider,
    }),
  ],
})
export class AppModule implements OnApplicationBootstrap {
  public constructor(
    private readonly orm: MikroORM,
  ) { }

  public async onApplicationBootstrap(): Promise<void> {
    await this.orm.schema.create();
  }
}
