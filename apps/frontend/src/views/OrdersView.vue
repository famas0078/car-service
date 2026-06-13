<template>
  <div class="page orders-page">
    <AppHeader />

    <main class="orders-main section-shell">
      <p class="breadcrumbs reveal-on-scroll">Главная — Профиль — Мои заказы</p>
      <div class="cart-heading reveal-on-scroll">
        <h1>Мои заказы</h1>
        <span v-if="authUser">{{ ordersHeading }}</span>
        <span v-else>История заказов доступна после входа в аккаунт</span>
      </div>

      <section v-if="!authUser" class="services-empty reveal-on-scroll">
        <Search class="services-empty-icon" :size="64" />
        <h2>Войдите, чтобы увидеть историю заказов</h2>
        <p>Мы покажем все оформленные вами заказы, их состав, способ получения и итоговую стоимость.</p>
        <RouterLink class="btn btn--primary" to="/login">Перейти ко входу</RouterLink>
      </section>

      <section v-else-if="loading" class="services-empty reveal-on-scroll">
        <Search class="services-empty-icon" :size="64" />
        <h2>Загружаем ваши заказы</h2>
        <p>Подтягиваем последние оформления с сервера и собираем состав каждой позиции.</p>
      </section>

      <section v-else-if="orders.length" class="orders-list reveal-on-scroll">
        <article v-for="order in orders" :key="order.id" class="order-card">
          <div class="order-card__head">
            <div>
              <span>Заказ {{ order.id }}</span>
              <h2>{{ formatOrderDate(order.createdAt) }}</h2>
            </div>
            <strong class="order-card__status">{{ getStatusLabel(order.status) }}</strong>
          </div>

          <div class="order-card__meta">
            <div class="order-card__meta-item">
              <span>Получение</span>
              <strong>{{ order.delivery.method || 'Не указано' }}</strong>
              <p>{{ order.delivery.city || 'Город не указан' }}</p>
            </div>
            <div class="order-card__meta-item">
              <span>Адрес</span>
              <strong>{{ order.delivery.address || 'Без адреса' }}</strong>
              <p>{{ getPaymentLabel(order.payment) }}</p>
            </div>
            <div class="order-card__meta-item">
              <span>Контакт</span>
              <strong>{{ order.customer.name || 'Клиент' }}</strong>
              <p>{{ order.customer.phone || order.customer.email || 'Без контакта' }}</p>
            </div>
          </div>

          <div class="order-card__items">
            <div v-for="item in order.items" :key="`${order.id}-${item.kind}-${item.id}`" class="checkout-mini-item order-card__item">
              <img v-if="item.image" :src="item.image" :alt="item.title" />
              <div v-else class="checkout-mini-item__icon">
                <component :is="resolveIcon(item.icon || fallbackIcon(item.kind))" :size="26" stroke-width="1.35" />
              </div>
              <div class="order-card__item-copy">
                <span>{{ item.category || getItemKindLabel(item.kind) }}</span>
                <strong>{{ item.title }}</strong>
                <p>{{ item.note || 'Позиция из оформленного заказа' }}</p>
              </div>
              <b>{{ item.quantity }} шт. · {{ formatPrice(item.price * item.quantity) }}</b>
            </div>
          </div>

          <div class="order-card__summary">
            <div class="order-card__summary-row">
              <span>Позиций в заказе</span>
              <strong>{{ order.itemsCount }}</strong>
            </div>
            <div class="order-card__summary-row">
              <span>Товары и услуги</span>
              <strong>{{ formatPrice(order.totals.subtotal) }}</strong>
            </div>
            <div class="order-card__summary-row">
              <span>Скидка 3.5%</span>
              <strong>-{{ formatPrice(order.totals.discount) }}</strong>
            </div>
            <div class="order-card__summary-row order-card__summary-row--total">
              <span>Итого</span>
              <strong>{{ formatPrice(order.totals.total) }}</strong>
            </div>
          </div>
        </article>
      </section>

      <section v-else class="services-empty reveal-on-scroll">
        <Search class="services-empty-icon" :size="64" />
        <h2>Заказов пока нет</h2>
        <p>Как только вы оформите заказ, здесь появится его состав, дата оформления и итоговая сумма.</p>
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
import { getStoredAuth } from '../services/auth';
import { api } from '../services/api';
import { resolveIcon } from '../services/iconMap';
import { formatPrice } from '../services/money';

export default {
  name: 'OrdersView',
  components: {
    AppFooter,
    AppHeader,
    Search,
  },
  data() {
    return {
      auth: null,
      loading: false,
      orders: [],
    };
  },
  computed: {
    authUser() {
      return this.auth?.user || null;
    },
    ordersHeading() {
      if (!this.orders.length) {
        return 'История оформленных заказов';
      }

      return `${this.orders.length} ${this.getOrdersWord(this.orders.length)} в истории`;
    },
  },
  mounted() {
    this.syncAuth();
    window.addEventListener('auth-updated', this.syncAuth);

    if (this.authUser?.id) {
      this.loadOrders();
    }
  },
  beforeUnmount() {
    window.removeEventListener('auth-updated', this.syncAuth);
  },
  methods: {
    fallbackIcon(kind) {
      return kind === 'service' ? 'Settings' : 'CircleDot';
    },
    formatOrderDate(value) {
      return new Date(value).toLocaleString('ru-RU', {
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        month: 'long',
        year: 'numeric',
      });
    },
    formatPrice,
    getItemKindLabel(kind) {
      return kind === 'service' ? 'Услуга' : 'Деталь';
    },
    getOrdersWord(count) {
      const mod10 = count % 10;
      const mod100 = count % 100;

      if (mod10 === 1 && mod100 !== 11) {
        return 'заказ';
      }

      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        return 'заказа';
      }

      return 'заказов';
    },
    getPaymentLabel(payment) {
      return payment === 'cash' ? 'Оплата при получении' : 'Оплата картой онлайн';
    },
    getStatusLabel(status) {
      return status === 'created' ? 'Оформлен' : status;
    },
    async loadOrders() {
      if (!this.authUser?.id) {
        this.orders = [];
        return;
      }

      this.loading = true;

      try {
        const payload = await api.userOrders(this.authUser.id);
        this.orders = Array.isArray(payload.items) ? payload.items : [];
      } catch (error) {
        this.orders = [];
        window.dispatchEvent(new CustomEvent('app-toast', { detail: error.message || 'Не удалось загрузить историю заказов' }));
      } finally {
        this.loading = false;
      }
    },
    resolveIcon,
    syncAuth() {
      const previousUserId = this.auth?.user?.id || null;
      this.auth = getStoredAuth();
      const nextUserId = this.auth?.user?.id || null;

      if (nextUserId && nextUserId !== previousUserId) {
        this.loadOrders();
      }

      if (!nextUserId) {
        this.orders = [];
        this.loading = false;
      }
    },
  },
};
</script>
