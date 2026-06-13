<template>
  <div class="page services-page">
    <AppHeader />

    <main class="services-main section-shell">
      <p class="breadcrumbs reveal-on-scroll">Главная — Услуги</p>
      <h1 class="reveal-on-scroll">Выберите нужную услугу</h1>

      <section class="services-catalog reveal-on-scroll">
        <aside class="services-sidebar">
          <div v-for="category in categories" :key="category.id" class="filter-group">
            <button
              class="category-button"
              :class="{ 'category-button--active': activeCategory === category.id }"
              type="button"
              @click="toggleCategory(category.id)"
            >
              <component :is="resolveIcon(category.icon)" :size="24" />
              {{ category.title }}
            </button>

            <Transition name="filter-collapse">
              <div v-if="activeCategory === category.id" class="subcategory-list">
                <button
                  v-for="type in category.types"
                  :key="type.id"
                  :class="{ active: activeType === type.id && !search }"
                  type="button"
                  @click="selectType(type.id)"
                >
                  {{ type.title }}
                </button>
              </div>
            </Transition>
          </div>
        </aside>

        <div class="services-content">
          <label class="services-search">
            <input v-model.trim="search" type="search" placeholder="Поиск по типу услуги" />
            <Search :size="24" />
          </label>

          <p v-if="activeCategoryData" class="services-description">
            {{ activeCategoryData.description }}
          </p>

          <div v-if="loading" class="services-empty">
            <Search class="services-empty-icon" :size="64" />
            <h2>Загружаем каталог услуг</h2>
            <p>Получаем список направлений и доступных работ с сервера.</p>
          </div>

          <div v-else-if="error" class="services-empty">
            <Search class="services-empty-icon" :size="64" />
            <h2>Не удалось загрузить каталог</h2>
            <p>{{ error }}</p>
            <button class="btn btn--primary" type="button" @click="fetchCatalog">Повторить</button>
          </div>

          <Transition v-else name="products-fade" mode="out-in">
            <div v-if="filteredItems.length" :key="productsAnimationKey" class="service-products-grid">
              <article v-for="item in filteredItems" :key="item.id" class="service-product-card">
                <div class="service-product-visual service-product-visual--placeholder">
                  <component :is="resolveIcon(item.icon)" :size="52" stroke-width="1.4" />
                </div>
                <p class="service-product-type">{{ item.typeTitle }}</p>
                <h2>{{ item.title }}</h2>
                <p class="service-product-summary">{{ item.summary }}</p>
                <div class="service-product-meta">
                  <strong>{{ formatPrice(item.price) }}</strong>
                  <RouterLink :to="{ name: 'service-detail', params: { slug: item.slug } }">
                    Подробнее <ArrowRight :size="18" />
                  </RouterLink>
                </div>
              </article>
            </div>

            <div v-else :key="productsAnimationKey" class="services-empty">
              <Search class="services-empty-icon" :size="64" />
              <h2>По вашему запросу ничего не найдено</h2>
              <p>Поиск работает по типу услуги. Попробуйте другой тип или переключите категорию слева.</p>
            </div>
          </Transition>
        </div>
      </section>

      <section class="services-help reveal-on-scroll" @mouseenter="helpHovered = true" @mouseleave="helpHovered = false">
        <div class="services-help-copy">
          <h2>Помощь клиентам</h2>
          <p>Не можете определить направление услуги или не хотите тратить время?</p>
          <p>Просто оставьте заявку и наши специалисты свяжутся с вами.</p>

          <form class="services-help-form" @submit.prevent="submitHelpRequest">
            <div class="form-field">
              <input
                v-model="helpForm.name"
                :class="{ 'input-invalid': helpErrors.name }"
                placeholder="Имя"
                @input="clearHelpError('name')"
              />
              <p v-if="helpErrors.name" class="form-error">{{ helpErrors.name }}</p>
            </div>

            <div class="form-field">
              <StyledSelect
                v-model="helpForm.city"
                :class="{ 'styled-select--invalid': helpErrors.city }"
                :options="cityOptions"
                placeholder="Выберите город"
                @update:modelValue="clearHelpError('city')"
              />
              <p v-if="helpErrors.city" class="form-error">{{ helpErrors.city }}</p>
            </div>

            <div class="form-field">
              <StyledSelect
                v-model="helpForm.center"
                :class="{ 'styled-select--invalid': helpErrors.center }"
                :options="centerOptions"
                placeholder="Выберите направление"
                @update:modelValue="clearHelpError('center')"
              />
              <p v-if="helpErrors.center" class="form-error">{{ helpErrors.center }}</p>
            </div>

            <button class="btn btn--primary" type="submit" :disabled="helpSubmitting">
              {{ helpSubmitting ? 'Отправляем заявку...' : 'Заказать звонок' }}
            </button>
          </form>
        </div>

        <img class="services-help-car" :class="{ 'services-help-car--hovered': helpHovered }" src="/assets/callback-car.png" alt="" />
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script>
import { ArrowRight, Search } from 'lucide-vue-next';
import AppFooter from '../components/AppFooter.vue';
import AppHeader from '../components/AppHeader.vue';
import StyledSelect from '../components/StyledSelect.vue';
import { api } from '../services/api';
import { CALLBACK_SUCCESS_MESSAGE, validateCallbackForm } from '../services/callbackForms';
import { resolveIcon } from '../services/iconMap';
import { formatPrice } from '../services/money';

export default {
  name: 'ServicesView',
  components: {
    AppFooter,
    AppHeader,
    ArrowRight,
    Search,
    StyledSelect,
  },
  data() {
    return {
      activeCategory: '',
      activeType: '',
      categories: [],
      centerOptions: ['Сервисный центр', 'Двигательный центр', 'Автомойка'],
      cityOptions: ['Москва', 'Тверь', 'Санкт-Петербург'],
      error: '',
      helpErrors: {},
      helpForm: {
        center: '',
        city: '',
        name: '',
      },
      helpHovered: false,
      helpSubmitting: false,
      loading: true,
      productsAnimationKey: 'services-initial',
      search: '',
      services: [],
    };
  },
  computed: {
    activeCategoryData() {
      return this.categories.find((item) => item.id === this.activeCategory) || null;
    },
    categoryItems() {
      return this.services.filter((item) => item.categoryId === this.activeCategory);
    },
    filteredItems() {
      const query = this.search.toLowerCase();
      const items = query
        ? this.categoryItems.filter((item) => item.typeTitle.toLowerCase().includes(query))
        : this.categoryItems.filter((item) => item.typeId === this.activeType);

      return items;
    },
  },
  watch: {
    activeCategory() {
      this.updateAnimationKey();
    },
    activeType() {
      this.updateAnimationKey();
    },
    search() {
      this.updateAnimationKey();
    },
  },
  async mounted() {
    await this.fetchCatalog();
  },
  methods: {
    clearHelpError(field) {
      if (!this.helpErrors[field]) {
        return;
      }

      this.helpErrors = {
        ...this.helpErrors,
        [field]: '',
      };
    },
    async fetchCatalog() {
      this.loading = true;
      this.error = '';

      try {
        const payload = await api.catalogServices();
        this.categories = payload.categories || [];
        this.services = payload.items || [];

        if (this.categories.length) {
          this.activeCategory = this.categories[0].id;
          this.activeType = this.categories[0].types[0]?.id || '';
        }
      } catch (error) {
        this.error = error.message || 'Сервер не вернул каталог услуг.';
      } finally {
        this.loading = false;
        this.updateAnimationKey();
      }
    },
    formatPrice,
    resolveIcon,
    selectType(typeId) {
      this.activeType = typeId;
      this.search = '';
    },
    async submitHelpRequest() {
      const result = validateCallbackForm(this.helpForm, ['name', 'city', 'center']);
      this.helpErrors = result.errors;

      if (!result.isValid) {
        return;
      }

      this.helpSubmitting = true;

      try {
        await api.appointment({
          city: result.values.city,
          name: result.values.name,
          service: result.values.center,
        });
        this.helpForm = {
          center: '',
          city: '',
          name: '',
        };
        this.helpErrors = {};
        window.dispatchEvent(new CustomEvent('app-toast', { detail: CALLBACK_SUCCESS_MESSAGE }));
      } catch {
        window.dispatchEvent(new CustomEvent('app-toast', { detail: 'Не удалось отправить заявку. Попробуйте еще раз.' }));
      } finally {
        this.helpSubmitting = false;
      }
    },
    toggleCategory(categoryId) {
      if (this.activeCategory === categoryId) {
        return;
      }

      this.activeCategory = categoryId;
      this.search = '';
      this.activeType = this.categories.find((item) => item.id === categoryId)?.types[0]?.id || '';
    },
    updateAnimationKey() {
      this.productsAnimationKey = `${this.activeCategory}-${this.activeType}-${this.search || 'all'}`;
    },
  },
};
</script>
