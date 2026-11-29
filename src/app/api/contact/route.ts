import { NextResponse } from "next/server";
import { sendMail, clean, isEmail } from "@/lib/mail";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "bad_request" }, { status: 400 });
  if (clean(b.website)) return NextResponse.json({ ok: true });

  const f = {
    kind: clean(b.kind, 40),
    name: clean(b.name, 60),
    company: clean(b.company, 100),
    email: clean(b.email, 120),
    tel: clean(b.tel, 20),
    message: clean(b.message, 4000),
    agree: b.agree === true,
  };
  const errors: Record<string, string> = {};
  if (!f.kind) errors.kind = "お問い合わせの種類を選んでください";
  if (!f.name) errors.name = "お名前を入力してください";
  if (!isEmail(f.email)) errors.email = "メールアドレスを確認してください";
  if (!f.message) errors.message = "お問い合わせ内容を入力してください";
  if (!f.agree) errors.agree = "個人情報の取り扱いへの同意が必要です";
  if (Object.keys(errors).length) return NextResponse.json({ error: "invalid", errors }, { status: 422 });

  const text = [
    "Webサイトからお問い合わせがありました。",
    "",
    `種類：${f.kind}`,
    `お名前：${f.name}`,
    `会社名：${f.company || "（なし）"}`,
    `メール：${f.email}`,
    `電話番号：${f.tel || "（なし）"}`,
    "",
    "内容：",
    f.message,
  ].join("\n");

  const r = await sendMail({ to: process.env.CONTACT_MAIL_TO ?? process.env.RECRUIT_MAIL_TO, subject: `【お問い合わせ】${f.kind}｜${f.name}様`, text, replyTo: f.email });
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.error === "not_configured" ? 503 : 502 });
  return NextResponse.json({ ok: true });
}
