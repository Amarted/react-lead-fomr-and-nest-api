import { EntityRepository } from '@mikro-orm/sqlite';
import { LeadData, LeadDto } from '../../Dto/LeadDto';
import { InjectRepository } from '@mikro-orm/nestjs';
import { DbLead } from '../Entities/DbLead';
import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

/**
 * Репозиторий для работы с лидами
 * - Создание лида
 * - Получение списка лидов
 */
@Injectable()
export class LeadRepository {
  public constructor(
    @InjectRepository(DbLead)
    private repository: EntityRepository<DbLead>,
  ) { }

  /**
   * Создать новую запись о лиде
   * @param lead - данные о лиде
   * @returns Данные о новом лиде с уникальным идентификатором
   */
  public async create(lead: LeadData): Promise<LeadDto> {
    const dbRecord = new DbLead();
    dbRecord.id = randomUUID();
    dbRecord.name = lead.name;
    dbRecord.contact = lead.contact;
    dbRecord.company = lead.company;
    dbRecord.comment = lead.comment;
    dbRecord.agree = lead.agree;
    await this.repository.insert(dbRecord);
    return this.toDto(dbRecord);
  }

  /**
   * Получить список лидов
   * @returns Список лидов
   */
  public async getAll(): Promise<LeadDto[]> {
    const entities = await this.repository.findAll();
    return entities.map(e => this.toDto(e));
  }

  /**
   * Преобразовать запись из базы в DTO
   * @param record - запись из базы
   * @returns DTO лида
   */
  private toDto(record: DbLead): LeadDto {
    return {
      id: record.id,
      name: record.name,
      contact: record.contact,
      company: record.company,
      comment: record.comment,
      agree: record.agree,
    };
  }
}
