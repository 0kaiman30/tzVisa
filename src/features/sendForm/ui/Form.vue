<script setup lang="ts">
import { useForm } from "../model/useForm";
import cls from "../styles/Form.module.scss";
import Input from "../../../shared/ui/Input/ui/Input.vue";
import Button from "../../../shared/ui/Button/ui/Button.vue";
import Modal from "../../../shared/ui/Modal/ui/Modal.vue";

const {
  name,
  phone,
  comment,
  sendForm,
  isLoading,
  isModalOpen,
  modalMessage,
  modalType
} = useForm();
</script>

<template>
  <div>
    <form @submit.prevent="sendForm" :class="cls.form">
      <Input v-model="name" type="text" placeholder="Имя" />
      <Input v-model="phone" type="tel" placeholder="+996 123 45 56 78" />
      <textarea
        v-model="comment"
        placeholder="Комментарий"
        :class="cls.textarea"
      ></textarea>

      <Button type="submit" :disabled="isLoading">
        {{ isLoading ? "Отправка..." : "Отправить" }}
      </Button>
    </form>

    <Modal
      v-model="isModalOpen"
      :message="modalMessage"
      :type="modalType"
      title="Уведомление"
    />
  </div>
</template>