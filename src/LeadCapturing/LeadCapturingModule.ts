import { Logger, Module } from '@nestjs/common';
import { LeadController } from './Controllers/LeadController';
import { LeadRepository } from './Infrastructure/Repositories/LeadRepository';
import { LeadService } from './Services/LeadService';
import { LeadValidationService } from './Services/LeadValidationService';
import { MikroOrmModule } from '@mikro-orm/nestjs';
import { DbLead } from './Infrastructure/Entities/DbLead';

/**
 * Модуль для захвата лидов
 *
 * Сбор данных пользователя для создания заявки, просмотр заявок
 */
@Module({
  imports: [
    // Добавляем описание лида в БД
    MikroOrmModule.forFeature([DbLead]),
  ],
  controllers: [LeadController],
  // Можно заменить дефолтный Logger на кастомный или Sentry
  providers: [LeadService, LeadRepository, LeadValidationService, Logger, DbLead],
})
export class LeadCapturingModule { }
