import { ArgumentsHost, Catch, ExceptionFilter, Logger } from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';
import { ErrorResponse } from '../ApiResponse';

/**
 * Логирует исключения и возвращает ответ с кодом 500
 */
@Catch(Error)
export class GlobalExceptionFilter implements ExceptionFilter {
  public constructor(
    private readonly logger: Logger,
  ) { }

  public catch(exception: Error, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<FastifyReply>();
    const request = ctx.getRequest<FastifyRequest>();

    let details: Record<string, unknown> | undefined;

    this.logger.error({
      requestId: request.id,
      message: exception.message,
      details,
      stack: exception.stack,
    });

    const apiResponse: ErrorResponse = {
      success: false,
      errors: [
        {
          type: 'INTERNAL_SERVER_ERROR',
          message: 'Что-то пошло не так. Пожалуйста, попробуйте позже.',
        },
      ],
    };

    response.status(500).send(apiResponse);
  }
}
