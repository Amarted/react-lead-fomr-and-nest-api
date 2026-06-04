/** Типы данных, соответствующие API бэкенда */

export interface LeadData {
  name: string;
  contact: string; // Телефон или email
  company: string;
  comment: string;
  agree: boolean;
}

export interface LeadDto extends LeadData {
  id: string;
}

export interface ApiError {
  type: string;
  field?: string;
  message: string;
}

export interface SuccessResponse<T> {
  success: true;
  data: T;
}

export interface ErrorResponse {
  success: false;
  errors: ApiError[];
}

export type ApiResponse<T> = SuccessResponse<T> | ErrorResponse;