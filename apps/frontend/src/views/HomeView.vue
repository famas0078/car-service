<template>
  <div class="page">
    <AppHeader />

    <main>
      <section id="about" class="hero section-shell">
        <div class="hero-copy">
          <h1>Получите наилучший опыт в обслуживании!</h1>
          <p>
            Наша команда профессионалов готова взяться за ремонт вашего автомобиля.
            Запишитесь уже сейчас и получите высококачественное обслуживание!
          </p>
          <a class="btn btn--dark" href="#callback">Записаться<ArrowRight :size="18" /></a>
        </div>

        <div class="hero-visual" aria-hidden="true">
          <svg class="hero-vector hero-vector--arc" viewBox="0 0 380 466" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.25" d="M123.86 1.81322C130.348 -1.92502 138.619 0.301057 142.377 6.79696C146.136 13.2929 143.932 21.5542 137.444 25.2924C31.8337 86.14 -4.31473 221.65 56.8578 327.384C118.03 433.119 253.703 469.633 359.313 408.786C365.801 405.047 374.072 407.274 377.83 413.769C381.589 420.265 379.385 428.527 372.897 432.265C254.349 500.566 102.073 459.583 33.4063 340.896C-35.26 222.209 5.3516 70.0923 123.86 1.81322Z" fill="url(#heroArcGradient)" fill-opacity="0.8" />
            <defs>
              <linearGradient id="heroArcGradient" x1="22.2366" y1="60.3639" x2="270.5" y2="491.261" gradientUnits="userSpaceOnUse">
                <stop stop-color="#FC4100" />
                <stop offset="1" stop-color="#FF7E52" />
              </linearGradient>
            </defs>
          </svg>

          <div class="hero-portrait">
            <svg class="hero-vector hero-vector--disc" viewBox="0 0 393 393" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M294.706 365.926C200.8 420.018 80.6721 387.83 26.393 294.032C-27.886 200.233 4.23831 80.3433 98.1447 26.2507C192.051 -27.842 312.179 4.34605 366.458 98.1447C420.737 191.943 388.613 311.833 294.706 365.926Z" fill="url(#heroDiscGradient)" fill-opacity="0.8" />
              <defs>
                <linearGradient id="heroDiscGradient" x1="98.1447" y1="26.2507" x2="294.031" y2="366.315" gradientUnits="userSpaceOnUse">
                  <stop stop-color="#FC4100" />
                  <stop offset="1" stop-color="#FF7E52" />
                </linearGradient>
              </defs>
            </svg>
            <img class="hero-mechanic" src="/assets/hero-mechanic.png" alt="" />
          </div>
        </div>
      </section>

      <section id="services" class="services-band section-shell">
        <div class="services-intro">
          <h2>Наши услуги</h2>
          <p>Наша компания предоставляет профессиональные услуги для вашего автомобиля.</p>
        </div>

        <article v-for="(service, index) in services" :key="service.title" class="service-card" :class="{ active: service.active }">
          <div class="service-icon">
            <HomeServiceIcon :variant="index + 1" />
          </div>
          <h3>{{ service.title }}</h3>
          <p>{{ service.text }}</p>
        </article>
      </section>

      <section class="section-shell products-section">
        <div class="section-heading">
          <h2>Ознакомьтесь<br />с нашими товарами</h2>
          <p>Ознакомьтесь с нашим ассортиментом прямо сейчас!</p>
        </div>

        <div class="products-grid">
          <ProductCard v-for="product in products" :key="product.name" :product="product" />
        </div>

        <RouterLink class="btn btn--primary" to="/services">Смотреть больше <ArrowRight :size="18" /></RouterLink>
      </section>

      <section id="reviews" class="section-shell reviews-section">
        <h2>Что говорят<br />наши клиенты?</h2>
        <div class="reviews-grid">
          <article v-for="review in reviews" :key="review.name" class="review-card">
            <div class="review-person">
              <img v-if="review.avatar" class="avatar avatar--image" :src="review.avatar" :alt="review.name" />
              <div v-else class="avatar">{{ review.initials }}</div>
              <h3>{{ review.name }}</h3>
            </div>
            <p>{{ review.text }}</p>
          </article>
        </div>
      </section>

      <section id="callback" class="callback section-shell">
        <div class="callback-copy">
          <h2>Помощь клиентам</h2>
          <p>Не можете определить направление услуги или не хотите тратить время?</p>
          <p>Просто оставьте заявку и наши специалисты свяжутся с вами.</p>

          <form class="callback-form" @submit.prevent="sendAppointment">
            <div class="form-field">
              <StyledSelect
                v-model="appointment.city"
                :class="{ 'styled-select--invalid': appointmentErrors.city }"
                :options="cityOptions"
                placeholder="Выберите город"
                @update:modelValue="clearAppointmentError('city')"
              />
              <p v-if="appointmentErrors.city" class="form-error">{{ appointmentErrors.city }}</p>
            </div>

            <div class="form-field">
              <StyledSelect
                v-model="appointment.service"
                :class="{ 'styled-select--invalid': appointmentErrors.service }"
                :options="serviceOptions"
                placeholder="Выберите услугу"
                @update:modelValue="clearAppointmentError('service')"
              />
              <p v-if="appointmentErrors.service" class="form-error">{{ appointmentErrors.service }}</p>
            </div>

            <div class="form-field">
              <input
                v-model="appointment.name"
                :class="{ 'input-invalid': appointmentErrors.name }"
                placeholder="Имя"
                @input="clearAppointmentError('name')"
              />
              <p v-if="appointmentErrors.name" class="form-error">{{ appointmentErrors.name }}</p>
            </div>

            <button class="btn btn--primary" type="submit" :disabled="appointmentSubmitting">
              {{ appointmentSubmitting ? 'Отправляем заявку...' : 'Заказать звонок' }}
            </button>
          </form>
        </div>

        <img class="home-callback-car" src="/assets/home-callback-car.png" alt="" />
      </section>
    </main>

    <AppFooter />
  </div>
</template>

<script>
import { ArrowRight, BatteryCharging, CircleDot, Disc3, SprayCan } from 'lucide-vue-next';
import AppFooter from '../components/AppFooter.vue';
import AppHeader from '../components/AppHeader.vue';
import HomeServiceIcon from '../components/HomeServiceIcon.vue';
import ProductCard from '../components/ProductCard.vue';
import StyledSelect from '../components/StyledSelect.vue';
import { api } from '../services/api';
import { CALLBACK_SUCCESS_MESSAGE, validateCallbackForm } from '../services/callbackForms';

export default {
  name: 'HomeView',
  components: {
    AppFooter,
    AppHeader,
    ArrowRight,
    BatteryCharging,
    CircleDot,
    Disc3,
    HomeServiceIcon,
    ProductCard,
    SprayCan,
    StyledSelect,
  },
  data() {
    return {
      services: [
        {
          active: true,
          text: 'Находим причину неисправности до начала ремонта и объясняем, на что стоит потратить бюджет в первую очередь.',
          title: 'Диагностика',
        },
        {
          text: 'Проводим регламентное обслуживание, ремонт узлов и работы по электрике в одном сервисном контуре.',
          title: 'Техническое обслуживание',
        },
        {
          text: 'Меняем резину, балансируем колеса и готовим автомобиль к сезону без лишних поездок по разным мастерским.',
          title: 'Шиномонтаж',
        },
      ],
      products: [
        {
          accent: 'battery',
          category: 'Аккумулятор',
          icon: BatteryCharging,
          image: '/assets/product-battery.png',
          name: '(АКБ) MERCEDES-BENZ A001982820826',
          price: '35 510 руб.',
          rating: '4,7',
        },
        {
          accent: 'tire',
          category: 'Шины',
          icon: CircleDot,
          image: '/assets/product-tire.png',
          name: 'Автошина R16 205/55 Tunga Zodiak 2 PS-7',
          price: '3 680 руб.',
          rating: '4,9',
        },
        {
          accent: 'foam',
          category: 'Уход за автомобилем',
          icon: SprayCan,
          image: '/assets/product-foam.png',
          name: 'Активная пена Active Foam Pink, 1 л',
          price: '460 руб.',
          rating: '4,4',
        },
        {
          accent: 'disc',
          category: 'Диск',
          icon: Disc3,
          image: '/assets/product-disc.png',
          name: 'Диск СКАД Marseille R17x7 Almaz',
          price: '10 120 руб.',
          rating: '5,0',
        },
      ],
      reviews: [
        {
          avatar: '/assets/review-andrey.png',
          initials: 'АС',
          name: 'Андрей С.',
          text: 'Отличный автосервис! Быстро и качественно отремонтировали мою машину. Очень доволен работой специалистов.',
        },
        {
          avatar: '/assets/review-elena.png',
          initials: 'ЕВ',
          name: 'Елена В.',
          text: 'Хочу поблагодарить команду автосервиса за качественную работу. Устранили все неисправности оперативно.',
        },
        {
          avatar: '/assets/review-igor.png',
          initials: 'ИМ',
          name: 'Игорь М.',
          text: 'Выражаю благодарность сотрудникам за внимательное отношение и высокий уровень обслуживания.',
        },
      ],
      appointment: {
        city: '',
        name: '',
        service: '',
      },
      appointmentErrors: {},
      appointmentSubmitting: false,
      cityOptions: ['Тверь', 'Москва', 'Санкт-Петербург'],
      serviceOptions: ['Двигательный центр', 'Автомойка', 'Ремонт'],
    };
  },
  async mounted() {
    this.$nextTick(() => {
      window.setTimeout(this.scrollToRouteHash, 180);
    });

    try {
      const data = await api.home();
      this.services = data.services || this.services;
      this.products = data.products || this.products;
      this.reviews = data.reviews || this.reviews;
    } catch {
      // The static data keeps the page usable when the API is not running.
    }
  },
  methods: {
    clearAppointmentError(field) {
      if (!this.appointmentErrors[field]) {
        return;
      }

      this.appointmentErrors = {
        ...this.appointmentErrors,
        [field]: '',
      };
    },
    async sendAppointment() {
      const result = validateCallbackForm(this.appointment, ['name', 'city', 'service']);
      this.appointmentErrors = result.errors;

      if (!result.isValid) {
        return;
      }

      this.appointmentSubmitting = true;

      try {
        await api.appointment(result.values);
        this.appointment = {
          city: '',
          name: '',
          service: '',
        };
        this.appointmentErrors = {};
        window.dispatchEvent(new CustomEvent('app-toast', { detail: CALLBACK_SUCCESS_MESSAGE }));
      } catch {
        window.dispatchEvent(new CustomEvent('app-toast', { detail: 'Не удалось отправить заявку. Попробуйте еще раз.' }));
      } finally {
        this.appointmentSubmitting = false;
      }
    },
    scrollToRouteHash() {
      const id = this.$route.hash?.slice(1);
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  },
};
</script>
