/**
 * フォームの送信（Resend の REST API を直接呼ぶ）。
 * Vercel の環境変数 RESEND_API_KEY / RECRUIT_MAIL_TO（必要なら CONTACT_MAIL_TO, MAIL_FROM）が
 * 未設定のあいだは送信せず、"not_configured" を返す。
 */
export async function sendMail({ to, subject, text, replyTo }: { to?: string; subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !to) return { ok: false as const, error: "not_configured" };
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.MAIL_FROM ?? "有限会社ヒロシマ Webサイト <noreply@x-edge-mail.jp>",
      to: to.split(",").map((x) => x.trim()),
      subject,
      text,
      reply_to: replyTo || undefined,
    }),
  });
  if (!res.ok) return { ok: false as const, error: "send_failed" };
  return { ok: true as const };
}

export const clean = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isTel = (v: string) => /^[0-9０-９\-－ー()（）\s+]{10,16}$/.test(v);
