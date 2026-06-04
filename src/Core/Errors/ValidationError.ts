import { ApiError } from '../ApiResponse';
import { ApplicationError } from './ApplicationError';

interface ValidationErrorParameters {
  /** Общее сообщение ошибки, по умолчанию 'Ошибка валидации' */
  message?: string;
  /** Тип ошибки, по умолчанию 'VALIDATION_ERROR' */
  type?: string;
  /** Ошибки валидации по каждому полю из входных данных */
  fieldErrors: Record<string, string[]>;
}

/**
 * Ошибка валидации
 *
 * Используется для передачи ошибок валидации.
 * Можно передать оишки по конкретным полям в parameters.filedErrors
 */
export class ValidationError extends ApplicationError {
  /** Ошибки валидации по каждому полю из входных данных */
  public readonly filedErrors: ValidationErrorParameters['fieldErrors'];

  public constructor(
    private readonly parameters: ValidationErrorParameters,
  ) {
    super(
      parameters.message ?? 'Ошибка валидации',
      parameters.type ?? 'VALIDATION_ERROR',
    );

    this.filedErrors = parameters.fieldErrors;
  }

  /** Преобразовать ошибки валидации в массив ошибок API */
  public toApiErrors(): ApiError[] {
    return Object.entries(this.filedErrors).map(([field, errors]) => ({
      type: this.type,
      field,
      message: errors.join('. '),
    }));
  }

  public override toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      filedErrors: this.filedErrors,
    };
  }
}
