<template>
  <div class="page auth-page">
    <AppHeader />
    <main class="auth-main">
      <AuthCard mode="login" />
    </main>
    <AppFooter />
  </div>
</template>

<script>
import AppFooter from '../components/AppFooter.vue';
import AppHeader from '../components/AppHeader.vue';
import AuthCard from '../components/AuthCard.vue';

export default {
  name: 'LoginView',
  components: { AppFooter, AppHeader, AuthCard },
};
</script>

