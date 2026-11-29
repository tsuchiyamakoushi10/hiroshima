"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export type Field =
  | { kind: "text" | "email" | "tel"; name: string; label: string; required?: boolean; placeholder?: string; autoComplete?: string }
  | { kind: "textarea"; name: string; label: string; required?: boolean; placeholder?: string }
  | { kind: "radio"; name: string; label: string; required?: boolean; options: { value: string; label: string }[] }
  | { kind: "select"; name: string; label: string; required?: boolean; options: { value: string; label: string }[] };

type Props = {
  endpoint: string;
  fields: Field[];
  submitLabel: string;
  doneTitle: string;
  doneText: string;
  /** フォームが使えないとき（未設定・送信失敗）に案内する連絡先 */
  fallback: React.ReactNode;
  /** URL の ?key=value を初期値に使う項目 */
  fromQuery?: string[];
};

type Status = "idle" | "sending" | "done" | "unavailable" | "error";

export default function Form({ endpoint, fields, submitLabel, doneTitle, doneText, fallback, fromQuery = [] }: Props) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const init: Record<string, string> = {};
    fromQuery.forEach((k) => {
      const v = sp.get(k);
      if (v) init[k] = v;
    });
    if (Object.keys(init).length) setValues((x) => ({ ...init, ...x }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (k: string, v: string) => setValues((x) => ({ ...x, [k]: v }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const local: Record<string, string> = {};
    fields.forEach((f) => {
      if (f.required && !values[f.name]?.trim()) local[f.name] = `${f.label}を入力してください`;
    });
    if (!agree) local.agree = "個人情報の取り扱いへの同意が必要です";
    setErrors(local);
    if (Object.keys(local).length) {
      document.getElementById(`f-${Object.keys(local)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const website = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, agree, website }) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) return setStatus("done");
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        return setStatus("idle");
      }
      setStatus(res.status === 503 ? "unavailable" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done")
    return (
      <div className="form__done" role="status">
        <p className="script">Thank you!</p>
        <h2>{doneTitle}</h2>
        <p>{doneText}</p>
        <Link href="/" className="btn">
          トップへ戻る →
        </Link>
      </div>
    );

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {fields.map((f) => (
        <div key={f.name} className={`form__row${errors[f.name] ? " has-error" : ""}`}>
          {f.kind === "radio" ? (
            <fieldset>
              <legend className="form__label">
                {f.label}
                {f.required ? <span className="req">必須</span> : <span className="opt">任意</span>}
              </legend>
              <div className="form__radios">
                {f.options.map((o, i) => (
                  <label key={o.value}>
                    <input id={i === 0 ? `f-${f.name}` : undefined} type="radio" name={f.name} value={o.value} checked={values[f.name] === o.value} onChange={() => set(f.name, o.value)} />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : (
            <>
              <label className="form__label" htmlFor={`f-${f.name}`}>
                {f.label}
                {f.required ? <span className="req">必須</span> : <span className="opt">任意</span>}
              </label>
              {f.kind === "textarea" ? (
                <textarea id={`f-${f.name}`} rows={6} placeholder={f.placeholder} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!errors[f.name]} />
              ) : f.kind === "select" ? (
                <select id={`f-${f.name}`} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!errors[f.name]}>
                  <option value="">選択してください</option>
                  {f.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input id={`f-${f.name}`} type={f.kind} placeholder={f.placeholder} autoComplete={f.autoComplete} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} aria-invalid={!!errors[f.name]} />
              )}
            </>
          )}
          {errors[f.name] ? <p className="form__err">{errors[f.name]}</p> : null}
        </div>
      ))}
      <div className="hp" aria-hidden="true">
        <label>
          website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className={`form__row form__agree${errors.agree ? " has-error" : ""}`}>
        <label>
          <input id="f-agree" type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <span>
            <Link href="/privacy" target="_blank">
              プライバシーポリシー
            </Link>
            に同意する
          </span>
        </label>
        {errors.agree ? <p className="form__err">{errors.agree}</p> : null}
      </div>
      {status === "unavailable" || status === "error" ? (
        <div className="form__alert" role="alert">
          <p>{status === "unavailable" ? "現在、フォームからの送信を準備中です。" : "送信できませんでした。時間をおいてもう一度お試しください。"}</p>
          {fallback}
        </div>
      ) : null}
      <p className="center">
        <button type="submit" className="btn btn--red" disabled={status === "sending"}>
          {status === "sending" ? "送信しています…" : submitLabel}
        </button>
      </p>
    </form>
  );
}
