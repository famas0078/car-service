const CART_KEY = 'car_service_cart';

function emitCartUpdate() {
  window.dispatchEvent(new CustomEvent('cart-updated'));
}

function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  emitCartUpdate();
}

function itemKey(item) {
  return `${item.kind}:${item.id}`;
}

export function getCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

export function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((entry) => itemKey(entry) === itemKey(item));

  if (existing) {
    existing.quantity += item.quantity || 1;
  } else {
    cart.push({
      ...item,
      quantity: item.quantity || 1,
    });
  }

  saveCart(cart);
}

export function updateCartQuantity(kind, id, quantity) {
  const cart = getCart()
    .map((item) => (item.kind === kind && item.id === id ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);

  saveCart(cart);
}

export function removeFromCart(kind, id) {
  const cart = getCart().filter((item) => !(item.kind === kind && item.id === id));
  saveCart(cart);
}

export function clearCart() {
  localStorage.removeItem(CART_KEY);
  emitCartUpdate();
}
