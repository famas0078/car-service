<template>
  <div class="page checkout-page">
    <AppHeader />

    <main class="checkout-main section-shell">
      <p class="breadcrumbs reveal-on-scroll">Главная — Корзина — Оформление заказа</p>
      <div class="cart-heading reveal-on-scroll">
        <h1>Оформление заказа</h1>
        <span>Проверьте данные перед подтверждением</span>
      </div>

      <section v-if="orderResult" class="services-empty reveal-on-scroll">
        <Search class="services-empty-icon" :size="64" />
        <h2>Заказ оформлен</h2>
        <p>Номер заказа: {{ orderResult.id }}. Мы получили {{ orderResult.itemsCount }} позиций на сумму {{ formatPrice(orderResult.total) }}.</p>
        <RouterLink class="btn btn--primary" to="/services">Вернуться в каталог</RouterLink>
      </section>

      <section v-else-if="items.length" class="checkout-layout reveal-on-scroll">
        <form class="checkout-form" @submit.prevent="submitOrder">
          <article class="checkout-card">
            <h2>Контактные данные</h2>
            <div class="checkout-fields">
              <label>
                <span>Имя</span>
                <input
                  v-model.trim="form.name"
                  :class="{ 'input-invalid': checkoutErrors.name }"
                  type="text"
                  placeholder="Иван"
                  @input="clearCheckoutError('name')"
                />
              </label>
              <label>
                <span>Телефон</span>
                <input
                  :value="form.phone"
                  :class="{ 'input-invalid': checkoutErrors.phone }"
                  type="tel"
                  inputmode="tel"
                  maxlength="18"
                  placeholder="+7 (900) 123-45-67"
                  @input="handlePhoneInput"
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  v-model.trim="form.email"
                  :class="{ 'input-invalid': checkoutErrors.email }"
                  type="email"
                  placeholder="client@mail.ru"
                  @input="clearCheckoutError('email')"
                />
              </label>
            </div>
          </article>

          <article class="checkout-card">
            <h2>Получение заказа</h2>
            <div class="checkout-fields checkout-fields--two">
              <label>
                <span>Город</span>
                <StyledSelect
                  v-model="form.city"
                  :class="{ 'styled-select--invalid': checkoutErrors.city }"
                  :options="cityOptions"
                  @update:modelValue="clearCheckoutError('city')"
                />
              </label>
              <label>
                <span>Способ получения</span>
                <StyledSelect
                  v-model="form.delivery"
                  :class="{ 'styled-select--invalid': checkoutErrors.delivery }"
                  :options="deliveryOptions"
                  @update:modelValue="clearCheckoutError('delivery')"
                />
              </label>
            </div>
            <label class="checkout-address">
              <span>Адрес или комментарий</span>
              <input
                v-model.trim="form.address"
                :class="{ 'input-invalid': checkoutErrors.address }"
                type="text"
                placeholder="ул. Коммунаров, 244"
                @input="clearCheckoutError('address')"
              />
            </label>
          </article>

          <article class="checkout-card">
            <h2>Оплата</h2>
            <div class="checkout-payment">
              <button
                v-for="method in paymentOptions"
                :key="method.value"
                class="checkout-payment__option"
                :class="{ 'checkout-payment__option--active': form.payment === method.value }"
                type="button"
                @click="form.payment = method.value"
              >
                <component :is="method.icon" :size="22" />
                <span>{{ method.label }}</span>
              </button>
            </div>
          </article>
        </form>

        <aside class="cart-summary checkout-summary">
          <h2>Состав заказа</h2>
          <div class="checkout-mini-list">
            <div v-for="item in items" :key="`${item.kind}-${item.id}`" class="checkout-mini-item">
              <img v-if="item.image" :src="item.image" :alt="item.title" />
              <div v-else class="checkout-mini-item__icon">
                <component :is="resolveIcon(item.icon)" :size="26" stroke-width="1.35" />
              </div>
              <div>
                <span>{{ item.quantity }} шт.</span>
                <strong>{{ item.title }}</strong>
              </div>
              <b>{{ formatPrice(item.price * item.quantity) }}</b>
            </div>
          </div>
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
            <strong>{{ form.delivery }}</strong>
          </div>
          <div class="cart-summary__total">
            <span>Итого</span>
            <strong>{{ formatPrice(total) }}</strong>
          </div>
          <button class="btn btn--primary" type="button" :disabled="loading" @click="submitOrder">
            {{ loading ? 'Оформляем...' : 'Оформить заказ' }}
          </button>
        </aside>
      </section>

      <section v-else class="services-empty reveal-on-scroll">
        <Search class="services-empty-icon" :size="64" />
        <h2>Оформлять пока нечего</h2>
        <p>Корзина пуста. Добавьте услугу или детали, и заказ можно будет оформить здесь.</p>
        <RouterLink class="btn btn--primary" to="/services">Перейти к услугам</RouterLink>
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script>
import { Banknote, CreditCard, Search } from 'lucide-vue-next';
import AppFooter from '../components/AppFooter.vue';
import AppHeader from '../components/AppHeader.vue';
import StyledSelect from '../components/StyledSelect.vue';
import { getStoredAuth } from '../services/auth';
import { api } from '../services/api';
import { clearCart, getCart } from '../services/cart';
import { resolveIcon } from '../services/iconMap';
import { formatPrice } from '../services/money';
import { formatRussianPhone, normalizeRussianPhone } from '../services/phone';

export default {
  name: 'CheckoutView',
  components: {
    AppFooter,
    AppHeader,
    Search,
    StyledSelect,
  },
  data() {
    return {
      checkoutErrors: {},
      cityOptions: ['Москва', 'Тверь', 'Санкт-Петербург'],
      deliveryOptions: ['Самовывоз из сервиса', 'Доставка курьером', 'Получение после обслуживания'],
      form: {
        address: '',
        city: 'Москва',
        delivery: 'Самовывоз из сервиса',
        email: '',
        name: '',
        payment: 'card',
        phone: '',
      },
      items: [],
      loading: false,
      orderResult: null,
      paymentOptions: [
        { icon: CreditCard, label: 'Картой онлайн', value: 'card' },
        { icon: Banknote, label: 'При получении', value: 'cash' },
      ],
    };
  },
  computed: {
    discount() {
      return Math.round(this.subtotal * 0.035);
    },
    subtotal() {
      return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    },
    total() {
      return Math.max(this.subtotal - this.discount, 0);
    },
  },
  mounted() {
    this.items = getCart();
    const auth = getStoredAuth();

    if (auth?.user) {
      this.form.email = auth.user.email || '';
      this.form.phone = formatRussianPhone(auth.user.phone || '');
      this.form.name = auth.user.name || '';
    }
  },
  methods: {
    clearCheckoutError(field) {
      if (!this.checkoutErrors[field]) {
        return;
      }

      this.checkoutErrors = {
        ...this.checkoutErrors,
        [field]: false,
      };
    },
    formatPrice,
    handlePhoneInput(event) {
      this.form.phone = formatRussianPhone(event.target.value);
      this.clearCheckoutError('phone');
    },
    resolveIcon,
    async submitOrder() {
      if (!this.items.length) {
        window.dispatchEvent(new CustomEvent('app-toast', { detail: 'Добавьте позиции в корзину перед оформлением' }));
        return;
      }

      const normalizedPhone = normalizeRussianPhone(this.form.phone);
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email);
      const nextErrors = {
        address: !this.form.address,
        city: !this.form.city,
        delivery: !this.form.delivery,
        email: !this.form.email || !emailValid,
        name: !this.form.name,
        phone: !normalizedPhone,
      };

      this.checkoutErrors = nextErrors;

      if (Object.values(nextErrors).some(Boolean)) {
        window.dispatchEvent(new CustomEvent('app-toast', { detail: 'Заполните имя, телефон, email и данные получения заказа' }));
        return;
      }

      this.loading = true;

      try {
        const auth = getStoredAuth();
        this.orderResult = await api.createOrder({
          customer: {
            email: this.form.email,
            name: this.form.name,
            phone: normalizedPhone,
          },
          delivery: {
            address: this.form.address,
            city: this.form.city,
            method: this.form.delivery,
          },
          items: this.items.map((item) => ({
            category: item.category,
            icon: item.icon,
            id: item.id,
            image: item.image,
            kind: item.kind,
            note: item.note,
            price: item.price,
            quantity: item.quantity,
            title: item.title,
          })),
          payment: this.form.payment,
          totals: {
            discount: this.discount,
            subtotal: this.subtotal,
            total: this.total,
          },
          userId: auth?.user?.id || null,
        });
        clearCart();
        this.items = [];
        window.dispatchEvent(new CustomEvent('app-toast', { detail: 'Заказ успешно оформлен' }));
      } catch (error) {
        window.dispatchEvent(new CustomEvent('app-toast', { detail: error.message || 'Не удалось оформить заказ' }));
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
