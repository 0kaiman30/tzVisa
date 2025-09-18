export async function sendTelegramMessage(text: string) {
  const res = await fetch("http://localhost:3000/api/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    throw new Error("Ошибка отправки в Telegram");
  }

  return await res.json();
}
