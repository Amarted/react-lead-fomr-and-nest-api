// src\LeadCapturing\controllers\LeadController.ts
import {
  Body, Controller, Get, Logger, Post,
} from '@nestjs/common';
import { LeadService } from '../Services/LeadService';
import { LeadValidationService } from '../Services/LeadValidationService';
import type { LeadData, LeadDto } from '../Dto/LeadDto';
import { ApiResponse } from '../../Core/ApiResponse';
import { ValidationError } from '../../Core/Errors/ValidationError';

@Controller('lead')
export class LeadController {
  public constructor(
    private readonly leadService: LeadService,
    private readonly leadValidationService: LeadValidationService,
    private readonly logger: Logger,
  ) { }

  @Post('create')
  public async create(
    @Body() body: LeadData,
  ): Promise<ApiResponse<LeadDto>> {
    try {
      this.leadValidationService.validate(body);

      const lead = await this.leadService.create(body);

      return {
        success: true,
        data: lead,
      };
    }
    catch (error: unknown) {
      // Вернём ошибку валидации по API и сделаем запись в лог
      if (error instanceof ValidationError) {
        this.logger.error(error.message, error.toJSON());

        return {
          success: false,
          errors: error.toApiErrors(),
        };
      }
      else {
        // Что-то пошло не так, бросаем дальше для перехвата в GlobalExceptionFilter
        // где она будет записана в лог и аернутся ответ 500 Server internal error
        throw error;
      }
    }
  }

  @Get('list')
  public async list(): Promise<ApiResponse<LeadDto[]>> {
    const list = await this.leadService.getList();

    return {
      success: true,
      data: list,
    };
  }
}
