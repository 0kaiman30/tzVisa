<script setup lang="ts">
import Form from "../../../features/sendForm/ui/Form.vue";
import cls from "../styles/FormSection.module.scss";
</script>

<template>
  <section id="form" :class="cls.formSection">
    <h2>Оставьте заявку</h2>
    <Form/>
  </section>
</template>
