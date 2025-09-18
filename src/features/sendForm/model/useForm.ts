import { ref } from "vue";
import { sendTelegramMessage } from "../../../shared/api/telegram";

export function useForm() {
  const name = ref("");
  const phone = ref("");
  const comment = ref("");
  const isLoading = ref(false);

  const isModalOpen = ref(false);
  const modalMessage = ref("");
  const modalType = ref<"success" | "error">("success");

  const phoneRegex = /^\+996\d{3}\d{2}\d{2}\d{2}$/;

  const sendForm = async () => {
    if (!name.value || !phone.value) {
      modalMessage.value = "Заполни имя и телефон ❗";
      modalType.value = "error";
      isModalOpen.value = true;
      return;
    }

    if (!phoneRegex.test(phone.value)) {
      modalMessage.value = "Номер телефона должен быть формата +996 123 45 56 78";
      modalType.value = "error";
      isModalOpen.value = true;
      return;
    }

    const text = `
📩 Новая заявка:
👤 Имя: ${name.value}
📞 Телефон: ${phone.value}
💬 Комментарий: ${comment.value}
    `;

    try {
      isLoading.value = true;
      await sendTelegramMessage(text);

      modalMessage.value = "Заявка отправлена ✅";
      modalType.value = "success";
      isModalOpen.value = true;

      name.value = "";
      phone.value = "";
      comment.value = "";
    } catch (e) {
      modalMessage.value = "Ошибка отправки ❌";
      modalType.value = "error";
      isModalOpen.value = true;
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  };

  return { name, phone, comment, isLoading, sendForm, isModalOpen, modalMessage, modalType };
}
