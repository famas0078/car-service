export function formatPrice(value) {
  if (typeof value === 'string') {
    return value;
  }

  return `${new Intl.NumberFormat('ru-RU').format(value)} руб.`;
}
