import { ref } from "vue";
import { sendTelegramMessage } from "../../../shared/api/telegram";

export function useForm() {
  const name = ref("");
  const phone = ref("");
  const comment = ref("");
  const isLoading = ref(false);

  const sendForm = async () => {
    if (!name.value || !phone.value) {
      alert("Заполни имя и телефон");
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
      await sendTelegramMessage(text); // теперь только текст

      alert("Заявка отправлена ✅");

      name.value = "";
      phone.value = "";
      comment.value = "";
    } catch (e) {
      alert("Ошибка отправки ❌");
      console.error(e);
    } finally {
      isLoading.value = false;
    }
  };

  return { name, phone, comment, isLoading, sendForm };
}
