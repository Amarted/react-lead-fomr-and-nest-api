import { useState } from 'react';
import type { LeadData, ApiError } from '../types';
import { createLead } from '../api';

interface FormErrors {
  name?: string;
  contact?: string;
  company?: string;
  comment?: string;
  agree?: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export default function LeadForm() {
  const [formData, setFormData] = useState<LeadData>({
    name: '',
    contact: '',
    company: '',
    comment: '',
    agree: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [serverErrors, setServerErrors] = useState<ApiError[]>([]);

  const validate = (): FormErrors => {
    const errors: FormErrors = {};

    if (!formData.name || formData.name.trim().length < 2) {
      errors.name = 'Имя обязательно (минимум 2 символа)';
    } else if (formData.name.trim().length > 100) {
      errors.name = 'Имя не должно превышать 100 символов';
    }

    if (!formData.contact || formData.contact.trim().length === 0) {
      errors.contact = 'Контакт (телефон или email) обязателен';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^\+?[\d\s\-()]{7,20}$/;
      const trimmed = formData.contact.trim();
      if (!emailRegex.test(trimmed) && !phoneRegex.test(trimmed)) {
        errors.contact = 'Введите корректный email или номер телефона';
      }
    }

    if (!formData.company || formData.company.trim().length < 2) {
      errors.company = 'Название компании обязательно (минимум 2 символа)';
    } else if (formData.company.trim().length > 200) {
      errors.company = 'Название компании не должно превышать 200 символов';
    }

    if (formData.comment.length > 2000) {
      errors.comment = 'Комментарий не должен превышать 2000 символов';
    }

    if (!formData.agree) {
      errors.agree = 'Необходимо согласие на обработку персональных данных';
    }

    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    // Очищаем ошибку поля при изменении
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');
    setServerErrors([]);

    try {
      const response = await createLead(formData);

      if (response.success) {
        setStatus('success');
      } else {
        setServerErrors(response.errors);
        setStatus('error');
      }
    } catch {
      setServerErrors([{ type: 'NETWORK_ERROR', message: 'Ошибка соединения с сервером. Попробуйте позже.' }]);
      setStatus('error');
    }
  };

  const handleReset = () => {
    setFormData({ name: '', contact: '', company: '', comment: '', agree: false });
    setErrors({});
    setServerErrors([]);
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <div className="success-container">
        <div className="success-icon">✓</div>
        <h2>Заявка отправлена!</h2>
        <p>Спасибо, {formData.name}! Мы свяжемся с вами в ближайшее время.</p>
        <button type="button" className="btn btn-primary" onClick={handleReset}>
          Отправить ещё заявку
        </button>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} noValidate>
      <h1>Оставить заявку</h1>
      <p className="form-description">Заполните форму, и наш менеджер свяжется с вами</p>

      {/* Поле: Имя */}
      <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
        <label htmlFor="name">Имя *</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Иван Петров"
          disabled={status === 'submitting'}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      {/* Поле: Контакт */}
      <div className={`form-group ${errors.contact ? 'has-error' : ''}`}>
        <label htmlFor="contact">Телефон или Email *</label>
        <input
          id="contact"
          name="contact"
          type="text"
          value={formData.contact}
          onChange={handleChange}
          placeholder="+7 (999) 123-45-67 или ivan@example.com"
          disabled={status === 'submitting'}
        />
        {errors.contact && <span className="field-error">{errors.contact}</span>}
      </div>

      {/* Поле: Компания */}
      <div className={`form-group ${errors.company ? 'has-error' : ''}`}>
        <label htmlFor="company">Компания *</label>
        <input
          id="company"
          name="company"
          type="text"
          value={formData.company}
          onChange={handleChange}
          placeholder="ООО Пример"
          disabled={status === 'submitting'}
        />
        {errors.company && <span className="field-error">{errors.company}</span>}
      </div>

      {/* Поле: Комментарий */}
      <div className={`form-group ${errors.comment ? 'has-error' : ''}`}>
        <label htmlFor="comment">Комментарий</label>
        <textarea
          id="comment"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          placeholder="Ваш комментарий (необязательно)"
          rows={4}
          disabled={status === 'submitting'}
        />
        {errors.comment && <span className="field-error">{errors.comment}</span>}
      </div>

      {/* Поле: Согласие */}
      <div className={`form-group checkbox-group ${errors.agree ? 'has-error' : ''}`}>
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            disabled={status === 'submitting'}
          />
          <span>Я согласен на обработку персональных данных *</span>
        </label>
        {errors.agree && <span className="field-error">{errors.agree}</span>}
      </div>

      {/* Серверные ошибки */}
      {serverErrors.length > 0 && (
        <div className="server-errors">
          {serverErrors.map((err, idx) => (
            <p key={idx} className="server-error">
              {err.field ? `${err.field}: ` : ''}{err.message}
            </p>
          ))}
        </div>
      )}

      {/* Кнопка отправки */}
      <button
        type="submit"
        className="btn btn-primary btn-submit"
        disabled={status === 'submitting'}
      >
        {status === 'submitting' ? 'Отправка...' : 'Отправить заявку'}
      </button>
    </form>
  );
}