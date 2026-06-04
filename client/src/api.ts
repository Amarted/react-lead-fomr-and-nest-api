import type { LeadData, LeadDto, ApiResponse } from './types';

const API_BASE = 'http://localhost:3000';

/**
 * Создать новую заявку (лида)
 */
export async function createLead(data: LeadData): Promise<ApiResponse<LeadDto>> {
  const response = await fetch(`${API_BASE}/lead/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json() as Promise<ApiResponse<LeadDto>>;
}

/**
 * Получить список всех заявок
 */
export async function getLeads(): Promise<ApiResponse<LeadDto[]>> {
  const response = await fetch(`${API_BASE}/lead/list`);
  return response.json() as Promise<ApiResponse<LeadDto[]>>;
}