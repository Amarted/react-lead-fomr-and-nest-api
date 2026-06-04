import { Injectable } from '@nestjs/common';
import type { LeadData } from '../Dto/LeadDto';
import { ValidationError } from '../../Core/Errors/ValidationError';

/**
 * Сервис валидации данных лида
 *
 * Проверяет поля name, contact, company, comment, agree
 */
@Injectable()
export class LeadValidationService {
  private static readonly emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  private static readonly phoneRegex = /^\+?[\d\s\-()]{7,20}$/;

  /**
   * Валидировать данные лида
   * @throws ValidationError если хотя бы одно поле не прошло проверку
   */
  public validate(data: LeadData): void {
    const fieldErrors: Record<string, string[]> = {};

    // name
    const nameErrors: string[] = [];
    if (!data.name || typeof data.name !== 'string') {
      nameErrors.push('Имя обязательно для заполнения');
    }
    else {
      const trimmed = data.name.trim();
      if (trimmed.length < 2) {
        nameErrors.push('Имя должно содержать минимум 2 символа');
      }
      if (trimmed.length > 100) {
        nameErrors.push('Имя не должно превышать 100 символов');
      }
    }
    if (nameErrors.length > 0) {
      fieldErrors['name'] = nameErrors;
    }

    // contact (телефон или email)
    const contactErrors: string[] = [];
    if (!data.contact || typeof data.contact !== 'string') {
      contactErrors.push('Контакт (телефон или email) обязателен для заполнения');
    }
    else {
      const trimmed = data.contact.trim();
      if (
        !LeadValidationService.emailRegex.test(trimmed)
        && !LeadValidationService.phoneRegex.test(trimmed)
      ) {
        contactErrors.push(
          'Контакт должен быть корректным email-адресом или номером телефона',
        );
      }
    }
    if (contactErrors.length > 0) {
      fieldErrors['contact'] = contactErrors;
    }

    // company
    const companyErrors: string[] = [];
    if (!data.company || typeof data.company !== 'string') {
      companyErrors.push('Название компании обязательно для заполнения');
    }
    else {
      const trimmed = data.company.trim();
      if (trimmed.length < 2) {
        companyErrors.push('Название компании должно содержать минимум 2 символа');
      }
      if (trimmed.length > 200) {
        companyErrors.push('Название компании не должно превышать 200 символов');
      }
    }
    if (companyErrors.length > 0) {
      fieldErrors['company'] = companyErrors;
    }

    // comment
    const commentErrors: string[] = [];
    if (typeof data.comment !== 'string') {
      commentErrors.push('Комментарий должен быть строкой');
    }
    else if (data.comment.length > 2000) {
      commentErrors.push('Комментарий не должен превышать 2000 символов');
    }
    if (commentErrors.length > 0) {
      fieldErrors['comment'] = commentErrors;
    }

    // agree
    const agreeErrors: string[] = [];
    if (!data.agree) {
      agreeErrors.push('Необходимо согласие на обработку персональных данных');
    }
    if (agreeErrors.length > 0) {
      fieldErrors['agree'] = agreeErrors;
    }

    // Если есть ошибки — бросаем ValidationError
    if (Object.keys(fieldErrors).length > 0) {
      throw new ValidationError({
        message: 'Ошибка валидации данных лида',
        fieldErrors,
      });
    }
  }
}
