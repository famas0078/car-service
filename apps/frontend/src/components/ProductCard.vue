<template>
  <article class="product-card">
    <div class="product-visual" :class="`product-visual--${product.accent}`">
      <img v-if="product.image" class="product-image" :src="product.image" :alt="product.name" />
      <component v-else :is="resolvedIcon" :size="product.iconSize || 78" stroke-width="1.35" />
    </div>
    <div class="product-info">
      <span>{{ product.category }}</span>
      <h3>{{ product.name }}</h3>
    </div>
    <div class="product-meta">
      <strong>{{ formatPrice(product.price) }}</strong>
      <span class="rating"><Star :size="14" /> {{ product.rating }}</span>
    </div>
  </article>
</template>

<script>
import { Star } from 'lucide-vue-next';
import { resolveIcon } from '../services/iconMap';
import { formatPrice } from '../services/money';

export default {
  name: 'ProductCard',
  components: { Star },
  props: {
    product: {
      type: Object,
      required: true,
    },
  },
  computed: {
    resolvedIcon() {
      return resolveIcon(this.product.icon);
    },
  },
  methods: {
    formatPrice,
  },
};
</script>
