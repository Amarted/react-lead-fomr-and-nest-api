/**
 * Данные лида
 *
 * Используется для создания/обновления лида
 */
export interface LeadData {
  name: string;
  contact: string; // Телефон или email
  company: string;
  comment: string;
  agree: boolean;
}

/**
 * Данные лида с уникальным идентификаторм
 *
 * Используется для получения списка лидов, где кажый лид имеет уникальный идентификатор
 * или нового лида после записи в базу
 */
export interface LeadDto extends LeadData {
  id: string;
}
