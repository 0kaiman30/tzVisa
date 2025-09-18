<script setup lang="ts">
import cls from "../styles/Modal.module.scss";
import Button from "../../Button/ui/Button.vue";

const props = defineProps<{
  modelValue: boolean;
  title?: string;
  message: string;
  type?: "success" | "error";
}>();

const emit = defineEmits(["update:modelValue"]);

const close = () => {
  emit("update:modelValue", false);
};
</script>

<template>
  <div v-if="props.modelValue" :class="cls.modalOverlay" @click.self="close">
    <div :class="[cls.modal, props.type && cls[props.type]]">
      <h3 v-if="props.title">{{ props.title }}</h3>
      <p>{{ props.message }}</p>
      <Button @click="close">ОК</Button>
    </div>
  </div>
</template>
