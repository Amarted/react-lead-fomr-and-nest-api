import { Injectable, Logger } from '@nestjs/common';
import { LeadData, LeadDto } from '../Dto/LeadDto';
import { LeadRepository } from '../Infrastructure/Repositories/LeadRepository';
import { LeadValidationService } from './LeadValidationService';

/**
 * Сервис для работы с лидами.
 */
@Injectable()
export class LeadService {
  public constructor(
    private readonly validator: LeadValidationService,
    private readonly leadRepository: LeadRepository,
    private readonly logger: Logger,
  ) { }

  public async create(data: LeadData): Promise<LeadDto> {
    // Валидируем данные, в сдучае ошибок будет брошено исключение со списком всех ошибок
    this.validator.validate(data);

    try {
      const lead = await this.leadRepository.create(data);

      this.logger.log('Создан новый лид', { lead });

      return lead;
    }
    catch (error) {
      // Логируем ошибку
      this.logger.error('Ошибка при создании лида', error);

      throw error;
    }
  }

  public async getList(): Promise<LeadDto[]> {
    return this.leadRepository.getAll();
  }
}
