<template>
  <section class="auth-card">
    <h1>{{ mode === 'login' ? 'Войдите в аккаунт' : 'Создайте аккаунт' }}</h1>

    <form class="auth-form" @submit.prevent="submit">
      <label v-if="mode === 'register'" class="auth-field">
        <input
          :value="form.phone"
          type="tel"
          inputmode="tel"
          maxlength="18"
          placeholder="+7 (000) 000-00-00"
          @input="handlePhoneInput"
        />
        <span v-if="errors.phone">{{ errors.phone }}</span>
      </label>
      <label class="auth-field">
        <input v-model.trim="form.email" type="email" placeholder="Email" @input="clearError('email')" />
        <span v-if="errors.email">{{ errors.email }}</span>
      </label>
      <label class="auth-field">
        <input v-model="form.password" type="password" :placeholder="mode === 'login' ? 'Пароль' : 'Придумайте пароль'" @input="clearError('password')" />
        <span v-if="errors.password">{{ errors.password }}</span>
      </label>
      <label v-if="mode === 'register'" class="auth-field">
        <input v-model="form.repeatPassword" type="password" placeholder="Повторите пароль" @input="clearError('repeatPassword')" />
        <span v-if="errors.repeatPassword">{{ errors.repeatPassword }}</span>
      </label>
      <p v-if="errors.form" class="auth-error">{{ errors.form }}</p>

      <button class="btn btn--primary" type="submit" :disabled="loading">
        {{ loading ? 'Отправка...' : 'Продолжить' }}
      </button>
    </form>

    <template v-if="mode === 'login'">
      <div class="auth-divider"><span></span>Или<span></span></div>
      <RouterLink to="/register" class="btn btn--muted">Создать аккаунт</RouterLink>
    </template>

    <label class="auth-agree">
      <input v-model="form.agree" type="checkbox" />
      <span>Соглашаюсь с правилами пользования торговой площадкой</span>
    </label>
  </section>
</template>

<script>
import { api } from '../services/api';
import { saveAuth } from '../services/auth';

export default {
  name: 'AuthCard',
  props: {
    mode: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      loading: false,
      form: {
        phone: '',
        email: '',
        password: '',
        repeatPassword: '',
        agree: true,
      },
      errors: {},
    };
  },
  methods: {
    clearError(field) {
      this.errors = { ...this.errors, [field]: '', form: '' };
    },
    formatPhone(value) {
      const digits = value.replace(/\D/g, '').slice(0, 11);

      if (!digits) {
        return '';
      }

      let normalized = digits;

      if (normalized.startsWith('8')) {
        normalized = `7${normalized.slice(1)}`;
      } else if (normalized.startsWith('9')) {
        normalized = `7${normalized}`;
      } else if (!normalized.startsWith('7')) {
        normalized = `7${normalized.slice(1)}`;
      }

      const phone = normalized.slice(1, 11);
      const parts = [phone.slice(0, 3), phone.slice(3, 6), phone.slice(6, 8), phone.slice(8, 10)];

      let formatted = '+7';

      if (parts[0]) {
        formatted += ` (${parts[0]}`;
      }

      if (parts[0]?.length === 3) {
        formatted += ')';
      }

      if (parts[1]) {
        formatted += ` ${parts[1]}`;
      }

      if (parts[2]) {
        formatted += `-${parts[2]}`;
      }

      if (parts[3]) {
        formatted += `-${parts[3]}`;
      }

      return formatted;
    },
    handlePhoneInput(event) {
      this.form.phone = this.formatPhone(event.target.value);
      this.clearError('phone');
    },
    validate() {
      const errors = {};
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneDigits = this.form.phone.replace(/\D/g, '');

      if (this.mode === 'register' && !(phoneDigits.length === 10 && phoneDigits.startsWith('9')) && !(phoneDigits.length === 11 && (phoneDigits.startsWith('7') || phoneDigits.startsWith('8')))) {
        errors.phone = 'Введите российский номер телефона';
      }

      if (!emailPattern.test(this.form.email)) {
        errors.email = 'Введите корректную почту';
      }

      if (this.form.password.length < 8) {
        errors.password = 'Пароль должен быть не короче 8 символов';
      }

      if (this.mode === 'register' && this.form.password !== this.form.repeatPassword) {
        errors.repeatPassword = 'Пароли не совпадают';
      }

      if (!this.form.agree) {
        errors.form = 'Подтвердите согласие с правилами';
      }

      this.errors = errors;
      return Object.keys(errors).length === 0;
    },
    async submit() {
      if (!this.validate()) return;

      this.loading = true;
      try {
        const action = this.mode === 'login' ? api.login : api.register;
        const payload = await action(this.form);
        saveAuth(payload);
        this.$router.push('/services');
      } catch (error) {
        this.errors = {
          ...this.errors,
          [error.field || 'form']: error.message || 'Не удалось выполнить запрос',
        };
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
