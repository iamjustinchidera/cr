const BOT = process.env.TELEGRAM_BOT || "";
const CHAT = process.env.TELEGRAM_CHAT || "";

export async function tg(text: string) {
  if (!BOT || !CHAT) return;
  try {
    await fetch(`https://api.telegram.org/bot${BOT}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT, text, parse_mode: "HTML", disable_web_page_preview: true }),
    });
  } catch {
    /* non-fatal */
  }
}

export const alert = (title: string, lines: string[]) =>
  tg([`<b>${title}</b>`, ...lines].join("\n"));
