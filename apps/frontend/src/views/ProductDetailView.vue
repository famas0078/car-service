<template>
  <div class="page detail-page">
    <AppHeader />

    <main class="detail-main section-shell">
      <p class="breadcrumbs reveal-on-scroll">
        Главная — Услуги<span v-if="service"> — {{ service.title }}</span>
      </p>

      <div v-if="loading" class="services-empty reveal-on-scroll">
        <Search class="services-empty-icon" :size="64" />
        <h2>Загружаем услугу</h2>
        <p>Получаем детальную информацию и связанные детали.</p>
      </div>

      <div v-else-if="error" class="services-empty reveal-on-scroll">
        <Search class="services-empty-icon" :size="64" />
        <h2>Услуга не найдена</h2>
        <p>{{ error }}</p>
        <RouterLink class="btn btn--primary" to="/services">Вернуться в каталог</RouterLink>
      </div>

      <template v-else-if="service">
        <section class="detail-layout reveal-on-scroll">
          <article class="detail-card detail-service-card">
            <div class="detail-hero-image detail-hero-image--placeholder">
              <component :is="resolveIcon(service.icon)" :size="88" stroke-width="1.35" />
            </div>

            <div class="detail-title-row">
              <div>
                <p class="detail-category">{{ service.typeTitle }}</p>
                <h1>{{ service.title }}</h1>
              </div>
              <strong>{{ formatPrice(service.price) }}</strong>
            </div>

            <div class="detail-description">
              <p v-for="paragraph in service.description" :key="paragraph">{{ paragraph }}</p>
            </div>
          </article>

          <aside class="detail-card booking-card">
            <h2>Добавьте услугу в корзину</h2>
            <div class="detail-service-meta">
              <div class="detail-service-meta__row">
                <span>Категория</span>
                <strong>{{ service.categoryTitle }}</strong>
              </div>
              <div class="detail-service-meta__row">
                <span>Тип услуги</span>
                <strong>{{ service.typeTitle }}</strong>
              </div>
              <div class="detail-service-meta__row">
                <span>Ориентировочное время</span>
                <strong>{{ service.duration }}</strong>
              </div>
            </div>

            <p class="booking-hint">
              Услуга и детали складываются в одну корзину. Скидка 3.5% применится автоматически на этапе оформления.
            </p>

            <button
              class="btn btn--primary detail-service-action"
              type="button"
              :disabled="serviceInCart"
              @click="addServiceToCart"
            >
              {{ serviceInCart ? 'Добавлено' : 'Добавить услугу' }}
            </button>
            <RouterLink class="btn btn--dark detail-cart-link" to="/cart">Перейти в корзину</RouterLink>
          </aside>
        </section>

        <section class="detail-parts reveal-on-scroll">
          <div class="section-heading">
            <h2>Рекомендуемые детали и расходники</h2>
            <p>Эти позиции можно добавить вместе с услугой, чтобы не возвращаться к заказу позже.</p>
          </div>

          <div class="detail-products-grid detail-products-grid--parts">
            <article v-for="part in service.parts" :key="part.id" class="product-card detail-part-card">
              <div class="product-visual" :class="`product-visual--${part.accent}`">
                <img v-if="part.image" class="product-image" :src="part.image" :alt="part.name" />
                <component v-else :is="resolveIcon(part.icon)" :size="78" stroke-width="1.35" />
              </div>
              <div class="product-info">
                <span>{{ part.category }}</span>
                <h3>{{ part.name }}</h3>
              </div>
              <p class="detail-part-card__note">{{ part.note }}</p>
              <div class="product-meta">
                <strong>{{ formatPrice(part.price) }}</strong>
                <span class="rating"><Star :size="14" /> {{ part.rating }}</span>
              </div>
              <button
                class="btn btn--primary detail-part-card__action"
                type="button"
                :disabled="partInCart(part.id)"
                @click="addPartToCart(part)"
              >
                {{ partInCart(part.id) ? 'Добавлено' : 'Добавить в корзину' }}
              </button>
            </article>
          </div>

          <RouterLink class="btn btn--primary" to="/services">Смотреть все услуги <ArrowRight :size="18" /></RouterLink>
        </section>
      </template>
    </main>

    <AppFooter />
  </div>
</template>

<script>
import { ArrowRight, Search, Star } from 'lucide-vue-next';
import AppFooter from '../components/AppFooter.vue';
import AppHeader from '../components/AppHeader.vue';
import { api } from '../services/api';
import { addToCart, getCart } from '../services/cart';
import { resolveIcon } from '../services/iconMap';
import { formatPrice } from '../services/money';

export default {
  name: 'ProductDetailView',
  components: {
    AppFooter,
    AppHeader,
    ArrowRight,
    Search,
    Star,
  },
  data() {
    return {
      cartItems: [],
      error: '',
      loading: true,
      service: null,
    };
  },
  computed: {
    serviceInCart() {
      return Boolean(this.service && this.isInCart('service', this.service.id));
    },
  },
  watch: {
    '$route.params.slug': {
      immediate: true,
      handler() {
        this.fetchService();
      },
    },
  },
  mounted() {
    this.syncCart();
    window.addEventListener('cart-updated', this.syncCart);
    window.addEventListener('storage', this.syncCart);
  },
  beforeUnmount() {
    window.removeEventListener('cart-updated', this.syncCart);
    window.removeEventListener('storage', this.syncCart);
  },
  methods: {
    addPartToCart(part) {
      if (this.partInCart(part.id)) {
        return;
      }

      addToCart({
        category: part.category,
        icon: part.icon,
        id: part.id,
        image: part.image,
        kind: 'part',
        note: part.note,
        price: part.price,
        title: part.name,
      });
      window.dispatchEvent(new CustomEvent('app-toast', { detail: 'Деталь добавлена в корзину' }));
    },
    addServiceToCart() {
      if (!this.service || this.serviceInCart) {
        return;
      }

      addToCart({
        category: this.service.categoryTitle,
        icon: this.service.icon,
        id: this.service.id,
        image: this.service.image,
        kind: 'service',
        note: this.service.summary,
        price: this.service.price,
        title: this.service.title,
      });
      window.dispatchEvent(new CustomEvent('app-toast', { detail: 'Услуга добавлена в корзину' }));
    },
    async fetchService() {
      this.loading = true;
      this.error = '';

      try {
        this.service = await api.serviceDetail(this.$route.params.slug);
      } catch (error) {
        this.service = null;
        this.error = error.message || 'Не удалось получить детальную информацию по услуге.';
      } finally {
        this.loading = false;
      }
    },
    formatPrice,
    isInCart(kind, id) {
      return this.cartItems.some((item) => item.kind === kind && item.id === id);
    },
    partInCart(partId) {
      return this.isInCart('part', partId);
    },
    resolveIcon,
    syncCart() {
      this.cartItems = getCart();
    },
  },
};
</script>
