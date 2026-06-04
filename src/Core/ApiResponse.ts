/** Ошибка для передачи по API */
export interface ApiError {
  type: string;
  field?: string;
  message: string;
}

/** Успешный API ответ, содержащий данные */
export interface SuccessResponse<T> {
  success: true;
  data: T;
}

/** Неуспешный API ответ, содержащий ошибки */
export interface ErrorResponse {
  success: false;
  errors: ApiError[];
}
/** Общий тип API ответа */
export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;
