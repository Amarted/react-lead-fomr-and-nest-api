/**
 * Ошибка уровня приложения
 *
 * Используется для ошибок приложения (например в логике), отличных от исключений Error.
 */
export class ApplicationError {
  public readonly name: string = 'ApplicationError';
  public readonly stack?: string;

  public constructor(
    public readonly type: string,
    public readonly message: string,
    public readonly context: Record<string, unknown> = {},
  ) {
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }

  public toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      type: this.type,
      message: this.message,
      context: this.context,
      stack: this.stack,
    };
  }
}
