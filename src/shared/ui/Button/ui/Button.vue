<script setup lang="ts">
import cls from "../styles/Button.module.scss";

const props = defineProps<{
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}>();
</script>

<template>
  <button
    :type="props.type || 'button'"
    :disabled="props.disabled"
    :class="cls.button"
  >
    <slot />
  </button>
</template>
