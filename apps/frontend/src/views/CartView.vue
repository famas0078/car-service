<template>
  <div class="page cart-page">
    <AppHeader />

    <main class="cart-main section-shell">
      <p class="breadcrumbs reveal-on-scroll">Главная — Корзина</p>
      <div class="cart-heading reveal-on-scroll">
        <h1>Корзина</h1>
        <span>{{ totalCount }} {{ totalCount === 1 ? 'позиция' : 'позиции' }}</span>
      </div>

      <section v-if="cartItems.length" class="cart-layout reveal-on-scroll">
        <div class="cart-list">
          <article v-for="item in cartItems" :key="`${item.kind}-${item.id}`" class="cart-item">
            <div :class="{ success: item.image }" class="cart-item__visual">
              <img v-if="item.image" :src="item.image" :alt="item.title" />
              <component v-else :is="resolveIcon(item.icon)" :size="64" stroke-width="1.35" />
            </div>

            <div class="cart-item__content">
              <span>{{ item.category }}</span>
              <h2>{{ item.title }}</h2>
              <p>{{ item.note }}</p>
            </div>

            <div class="cart-counter" aria-label="Количество">
              <button type="button" @click="decrease(item)">-</button>
              <strong>{{ item.quantity }}</strong>
              <button type="button" @click="increase(item)">+</button>
            </div>

            <strong class="cart-item__price">{{ formatPrice(item.price * item.quantity) }}</strong>
          </article>
        </div>

        <aside class="cart-summary">
          <h2>Ваш заказ</h2>
          <div class="cart-summary__row">
            <span>Товары и услуги</span>
            <strong>{{ formatPrice(subtotal) }}</strong>
          </div>
          <div class="cart-summary__row">
            <span>Скидка 3.5%</span>
            <strong>-{{ formatPrice(discount) }}</strong>
          </div>
          <div class="cart-summary__row">
            <span>Получение</span>
            <strong>По выбору на checkout</strong>
          </div>
          <div class="cart-summary__total">
            <span>Итого</span>
            <strong>{{ formatPrice(total) }}</strong>
          </div>
          <RouterLink class="btn btn--primary" to="/checkout">Оформить заказ</RouterLink>
          <RouterLink class="cart-summary__more" to="/services">Продолжить выбор услуг</RouterLink>
        </aside>
      </section>

      <section v-else class="services-empty reveal-on-scroll">
        <Search class="services-empty-icon" :size="64" />
        <h2>Корзина пока пуста</h2>
        <p>Добавьте услугу или детали из каталога, и мы сразу посчитаем итоговую стоимость со скидкой.</p>
        <RouterLink class="btn btn--primary" to="/services">Перейти к услугам</RouterLink>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script>
import { Search } from 'lucide-vue-next';
import AppFooter from '../components/AppFooter.vue';
import AppHeader from '../components/AppHeader.vue';
import { getCart, updateCartQuantity } from '../services/cart';
import { resolveIcon } from '../services/iconMap';
import { formatPrice } from '../services/money';

export default {
  name: 'CartView',
  components: {
    AppFooter,
    AppHeader,
    Search,
  },
  data() {
    return {
      cartItems: [],
    };
  },
  computed: {
    discount() {
      return Math.round(this.subtotal * 0.035);
    },
    subtotal() {
      return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    total() {
      return Math.max(this.subtotal - this.discount, 0);
    },
    totalCount() {
      return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
    },
  },
  mounted() {
    this.syncCart();
    window.addEventListener('cart-updated', this.syncCart);
  },
  beforeUnmount() {
    window.removeEventListener('cart-updated', this.syncCart);
  },
  methods: {
    decrease(item) {
      updateCartQuantity(item.kind, item.id, Math.max(item.quantity - 1, 0));
    },
    formatPrice,
    increase(item) {
      updateCartQuantity(item.kind, item.id, item.quantity + 1);
    },
    resolveIcon,
    syncCart() {
      this.cartItems = getCart();
    },
  },
};
</script>
