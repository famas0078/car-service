<template>
  <RouterView v-slot="{ Component }">
    <Transition name="page" mode="out-in">
      <component :is="Component" />
    </Transition>
  </RouterView>

  <Transition name="toast">
    <div v-if="toastVisible" class="app-toast">{{ toastText }}</div>
  </Transition>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      toastVisible: false,
      toastText: 'В разработке',
      toastTimer: null,
    };
  },
  mounted() {
    window.addEventListener('app-toast', this.showToast);
  },
  beforeUnmount() {
    window.removeEventListener('app-toast', this.showToast);
    window.clearTimeout(this.toastTimer);
  },
  methods: {
    showToast(event) {
      this.toastText = event.detail || 'В разработке';
      this.toastVisible = true;
      window.clearTimeout(this.toastTimer);
      this.toastTimer = window.setTimeout(() => {
        this.toastVisible = false;
      }, 2200);
    },
  },
};
</script>

