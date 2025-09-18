<script setup lang="ts">
import { useForm } from "../model/useForm"
import styles from "../styles/Form.module.scss"
const { name, phone, comment, sendForm, isLoading } = useForm()
</script>

<template>
  <form @submit.prevent="sendForm" :class="styles.form">
    <input v-model="name" type="text" placeholder="Имя" required />
    <input v-model="phone" type="tel" placeholder="Телефон" required />
    <textarea v-model="comment" placeholder="Комментарий"></textarea>
    <button type="submit" :disabled="isLoading">
      {{ isLoading ? "Отправка..." : "Отправить" }}
    </button>
  </form>
</template>
