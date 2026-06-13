export const CALLBACK_SUCCESS_MESSAGE = 'Спасибо! В течение ближайших нескольких часов с вами свяжется менеджер сервиса.';

function normalizeValue(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export function validateCallbackForm(values, fields) {
  const normalized = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, normalizeValue(value)]));
  const errors = {};

  if (fields.includes('name')) {
    if (!normalized.name) {
      errors.name = 'Укажите имя';
    } else if (normalized.name.length < 2) {
      errors.name = 'Введите минимум 2 символа';
    }
  }

  if (fields.includes('city') && !normalized.city) {
    errors.city = 'Выберите город';
  }

  if (fields.includes('service') && !normalized.service) {
    errors.service = 'Выберите услугу';
  }

  if (fields.includes('center') && !normalized.center) {
    errors.center = 'Выберите направление';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    values: normalized,
  };
}
