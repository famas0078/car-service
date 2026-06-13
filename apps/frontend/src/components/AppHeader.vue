<template>
  <header :class="['site-header', { 'site-header--scrolled': isScrolled }]">
    <RouterLink class="brand" to="/" aria-label="Ремонт легковых автомобилей">
      <span>Ремонт легковых</span>
      <strong>Автомобилей</strong>
    </RouterLink>

    <nav class="main-nav" aria-label="Основная навигация">
      <button class="nav-link" type="button" @click="goToHomeSection('about')">О нас</button>
      <RouterLink to="/services">Услуги</RouterLink>
      <button class="nav-link" type="button" @click="goToHomeSection('reviews')">Отзывы</button>
      <button class="nav-link" type="button" @click="goToHomeSection('contacts')">Контакты</button>
    </nav>

    <div class="header-actions">
      <div class="search-box">
        <input
          v-model.trim="searchQuery"
          type="search"
          placeholder="Поиск по сайту"
          @focus="handleSearchFocus"
          @input="handleSearchInput"
          @keydown.down.prevent="moveSearchFocus(1)"
          @keydown.up.prevent="moveSearchFocus(-1)"
          @keydown.enter.prevent="submitSearch"
          @keydown.esc.prevent="resetSearch"
        />
        <button class="search-box__action" type="button" aria-label="Найти" @click="submitSearch">
          <Search :size="22" />
        </button>

        <Transition name="search-dropdown">
          <div v-if="showSearchDropdown" class="search-dropdown">
            <div v-if="filteredSearchResults.length" class="search-results-list">
              <button
                v-for="(result, index) in filteredSearchResults"
                :key="result.id"
                class="search-result"
                :class="{ 'search-result--active': index === activeSearchIndex }"
                type="button"
                @mouseenter="activeSearchIndex = index"
                @mousedown.prevent="goToSearchResult(result)"
              >
                <div class="search-result__top">
                  <strong>{{ result.title }}</strong>
                  <span class="search-result__badge">{{ result.badge }}</span>
                </div>
                <p>{{ result.description }}</p>
              </button>
            </div>

            <div v-else class="search-result search-result--empty">
              <strong>Ничего не найдено</strong>
              <p>Попробуйте другой запрос: услуга, диагностика, корзина, заказы или контакт.</p>
            </div>
          </div>
        </Transition>
      </div>

      <button class="header-icon-button header-cart-button" type="button" aria-label="Корзина" @click="goToCart">
        <ShoppingCart :size="22" />
        <span v-if="cartItemsCount" class="header-cart-badge">{{ cartBadgeLabel }}</span>
      </button>

      <button
        v-if="authUser"
        class="header-icon-button user-menu-trigger"
        type="button"
        aria-label="Аккаунт"
        @click="handleAccountClick"
      >
        <User :size="22" />
      </button>
      <RouterLink v-else to="/login" class="btn btn--dark header-login-button">Вход</RouterLink>

      <Transition name="profile-popover">
        <div v-if="profileOpen && authUser" class="profile-popover">
          <h3>Здравствуйте!</h3>
          <p class="profile-popover__muted">{{ authUser.email }}</p>
          <div class="profile-popover__row">
            <span>Телефон</span>
            <strong>{{ authUser.phone || 'Не указан' }}</strong>
          </div>
          <p class="profile-popover__note">
            Здесь можно быстро перейти к истории оформленных заказов и управлять текущей сессией аккаунта.
          </p>
          <RouterLink class="btn btn--dark profile-popover__action" to="/orders" @click="closeProfile">Мои заказы</RouterLink>
          <button class="btn btn--primary profile-popover__action" type="button" @click="logout">Выйти из аккаунта</button>
        </div>
      </Transition>
    </div>
  </header>
</template>

<script>
import { nextTick } from 'vue';
import { Search, ShoppingCart, User } from 'lucide-vue-next';
import { clearAuth, getStoredAuth } from '../services/auth';
import { api } from '../services/api';
import { getCart } from '../services/cart';
import { buildSiteSearchEntries, searchSiteEntries } from '../services/siteSearch';

export default {
  name: 'AppHeader',
  components: { Search, ShoppingCart, User },
  data() {
    return {
      activeSearchIndex: 0,
      auth: null,
      cartItemsCount: 0,
      isScrolled: false,
      profileOpen: false,
      searchEntries: buildSiteSearchEntries(),
      searchOpen: false,
      searchQuery: '',
    };
  },
  computed: {
    authUser() {
      return this.auth?.user || null;
    },
    cartBadgeLabel() {
      return this.cartItemsCount > 99 ? '99+' : String(this.cartItemsCount);
    },
    filteredSearchResults() {
      return searchSiteEntries(this.searchEntries, this.searchQuery);
    },
    showSearchDropdown() {
      return this.searchOpen && this.searchQuery.length > 0;
    },
  },
  watch: {
    '$route.fullPath'() {
      this.resetSearch();
    },
  },
  mounted() {
    this.syncAuth();
    this.syncCart();
    this.syncScrollState();
    this.loadSearchEntries();
    window.addEventListener('auth-updated', this.syncAuth);
    window.addEventListener('cart-updated', this.syncCart);
    window.addEventListener('scroll', this.syncScrollState, { passive: true });
    window.addEventListener('storage', this.syncCart);
    document.addEventListener('click', this.handleOutsideClick);
  },
  beforeUnmount() {
    window.removeEventListener('auth-updated', this.syncAuth);
    window.removeEventListener('cart-updated', this.syncCart);
    window.removeEventListener('scroll', this.syncScrollState);
    window.removeEventListener('storage', this.syncCart);
    document.removeEventListener('click', this.handleOutsideClick);
  },
  methods: {
    closeProfile() {
      this.profileOpen = false;
    },
    async goToHomeSection(id) {
      this.resetSearch();

      if (this.$route.path !== '/') {
        await this.$router.push({ path: '/', hash: `#${id}` });
        await nextTick();
        window.setTimeout(() => this.scrollToSection(id), 180);
        return;
      }

      this.scrollToSection(id);
    },
    goToCart() {
      this.resetSearch();
      this.$router.push('/cart');
    },
    goToSearchResult(result) {
      this.resetSearch();
      this.$router.push(result.route);
    },
    handleAccountClick() {
      this.profileOpen = !this.profileOpen;
    },
    handleOutsideClick(event) {
      if (this.$el.contains(event.target)) {
        return;
      }

      this.closeProfile();
      this.resetSearch();
    },
    handleSearchFocus() {
      if (this.searchQuery) {
        this.searchOpen = true;
      }
    },
    handleSearchInput() {
      this.searchOpen = this.searchQuery.length > 0;
      this.activeSearchIndex = 0;
    },
    async loadSearchEntries() {
      try {
        const payload = await api.catalogServices();
        this.searchEntries = buildSiteSearchEntries(payload.items || []);
      } catch {
        this.searchEntries = buildSiteSearchEntries();
      }
    },
    logout() {
      clearAuth();
      this.closeProfile();
      this.resetSearch();
      this.$router.push('/login');
    },
    moveSearchFocus(step) {
      if (!this.showSearchDropdown || !this.filteredSearchResults.length) {
        return;
      }

      const total = this.filteredSearchResults.length;
      this.activeSearchIndex = (this.activeSearchIndex + step + total) % total;
    },
    resetSearch() {
      this.activeSearchIndex = 0;
      this.searchOpen = false;
      this.searchQuery = '';
    },
    scrollToSection(id) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    submitSearch() {
      if (!this.searchQuery) {
        return;
      }

      const result = this.filteredSearchResults[this.activeSearchIndex] || this.filteredSearchResults[0];

      if (!result) {
        window.dispatchEvent(new CustomEvent('app-toast', { detail: 'По этому запросу ничего не найдено.' }));
        return;
      }

      this.goToSearchResult(result);
    },
    syncAuth() {
      this.auth = getStoredAuth();

      if (!this.auth) {
        this.closeProfile();
      }
    },
    syncCart() {
      this.cartItemsCount = getCart().reduce((sum, item) => sum + (item.quantity || 0), 0);
    },
    syncScrollState() {
      this.isScrolled = window.scrollY > 4;
    },
  },
};
</script>
