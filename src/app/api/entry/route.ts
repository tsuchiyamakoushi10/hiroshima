import { NextResponse } from "next/server";
import { sendMail, clean, isEmail, isTel } from "@/lib/mail";
import { JOBS } from "@/lib/jobs";

export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return NextResponse.json({ error: "bad_request" }, { status: 400 });
  if (clean(b.website)) return NextResponse.json({ ok: true }); // ボット対策（隠し項目）

  const f = {
    name: clean(b.name, 60),
    kana: clean(b.kana, 60),
    tel: clean(b.tel, 20),
    email: clean(b.email, 120),
    type: clean(b.type, 20),
    brand: clean(b.brand, 40),
    job: clean(b.job, 40),
    store: clean(b.store, 120),
    student: clean(b.student, 20),
    message: clean(b.message, 3000),
    agree: b.agree === true,
  };
  const errors: Record<string, string> = {};
  if (!f.name) errors.name = "お名前を入力してください";
  if (!isTel(f.tel)) errors.tel = "電話番号を確認してください";
  if (f.email && !isEmail(f.email)) errors.email = "メールアドレスを確認してください";
  if (!f.type) errors.type = "希望の雇用形態を選んでください";
  if (!f.agree) errors.agree = "個人情報の取り扱いへの同意が必要です";
  if (Object.keys(errors).length) return NextResponse.json({ error: "invalid", errors }, { status: 422 });

  const job = JOBS.find((j) => j.id === f.job);
  const text = [
    "Webサイトから採用エントリーがありました。",
    "",
    `お名前：${f.name}（${f.kana}）`,
    `電話番号：${f.tel}`,
    `メール：${f.email || "（なし）"}`,
    `希望の雇用形態：${f.type}`,
    `希望ブランド：${f.brand || "（指定なし）"}`,
    `希望の求人：${job ? job.title : "（指定なし）"}`,
    `希望の店舗・エリア：${f.store || "（指定なし）"}`,
    `高校生かどうか：${f.student || "（未回答）"}`,
    "",
    "ご質問・ご要望：",
    f.message || "（なし）",
  ].join("\n");

  const r = await sendMail({ to: process.env.RECRUIT_MAIL_TO, subject: `【採用エントリー】${f.name}様（${f.type}）`, text, replyTo: f.email });
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.error === "not_configured" ? 503 : 502 });
  return NextResponse.json({ ok: true });
}
