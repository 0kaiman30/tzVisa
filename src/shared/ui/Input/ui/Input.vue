<script setup lang="ts">
import cls from "../styles/Input.module.scss";

const props = defineProps<{
  modelValue: string;
  type?: string;
  placeholder?: string;
}>();

const emit = defineEmits(["update:modelValue"]);

const onInput = (e: Event) => {
  emit("update:modelValue", (e.target as HTMLInputElement).value);
};
</script>

<template>
  <input
    :type="props.type || 'text'"
    :placeholder="props.placeholder"
    :value="props.modelValue"
    @input="onInput"
    :class="cls.input"
  />
</template>
