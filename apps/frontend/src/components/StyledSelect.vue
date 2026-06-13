<template>
  <div class="styled-select" :class="{ 'styled-select--open': isOpen }">
    <button
      ref="trigger"
      class="styled-select__trigger"
      type="button"
      :aria-expanded="isOpen ? 'true' : 'false'"
      @click="toggle"
      @keydown.down.prevent="openAndFocus(1)"
      @keydown.up.prevent="openAndFocus(-1)"
      @keydown.esc.prevent="close"
    >
      <span>{{ selectedLabel || placeholder }}</span>
      <ChevronDown :size="18" />
    </button>

    <Transition name="select-list">
      <ul v-if="isOpen" class="styled-select__list" role="listbox">
        <li v-for="(option, index) in normalizedOptions" :key="option.value">
          <button
            class="styled-select__option"
            :class="{ 'styled-select__option--active': option.value === modelValue }"
            type="button"
            role="option"
            :aria-selected="option.value === modelValue"
            @click="select(option.value)"
            @keydown.down.prevent="focusOption(index + 1)"
            @keydown.up.prevent="focusOption(index - 1)"
            @keydown.esc.prevent="close"
          >
            {{ option.label }}
          </button>
        </li>
      </ul>
    </Transition>
  </div>
</template>

<script>
import { ChevronDown } from 'lucide-vue-next';

export default {
  name: 'StyledSelect',
  components: { ChevronDown },
  props: {
    modelValue: {
      type: [String, Number],
      default: '',
    },
    options: {
      type: Array,
      required: true,
    },
    placeholder: {
      type: String,
      default: 'Выберите',
    },
  },
  emits: ['update:modelValue'],
  data() {
    return {
      isOpen: false,
    };
  },
  computed: {
    normalizedOptions() {
      return this.options.map((option) => (typeof option === 'object' ? option : { label: option, value: option }));
    },
    selectedLabel() {
      return this.normalizedOptions.find((option) => option.value === this.modelValue)?.label || '';
    },
  },
  mounted() {
    document.addEventListener('click', this.handleOutsideClick);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleOutsideClick);
  },
  methods: {
    toggle() {
      this.isOpen = !this.isOpen;
    },
    close() {
      this.isOpen = false;
      this.$refs.trigger?.focus();
    },
    select(value) {
      this.$emit('update:modelValue', value);
      this.close();
    },
    handleOutsideClick(event) {
      if (!this.$el.contains(event.target)) {
        this.isOpen = false;
      }
    },
    openAndFocus(direction) {
      this.isOpen = true;
      this.$nextTick(() => {
        const currentIndex = this.normalizedOptions.findIndex((option) => option.value === this.modelValue);
        this.focusOption(currentIndex + direction);
      });
    },
    focusOption(index) {
      const buttons = this.$el.querySelectorAll('.styled-select__option');
      if (!buttons.length) return;
      const nextIndex = (index + buttons.length) % buttons.length;
      buttons[nextIndex].focus();
    },
  },
};
</script>
