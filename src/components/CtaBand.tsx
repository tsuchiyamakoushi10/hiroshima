import Link from "next/link";
import site from "@content/site.json";

export default function CtaBand() {
  return (
    <section className="recruit" style={{ padding: "70px 0" }}>
      <div className="container" style={{ position: "relative" }}>
        <div className="recruit__cta" style={{ marginTop: 0 }}>
          <Link href="/recruit/jobs" className="btn">
            募集要項を見る →
          </Link>
          <p className="tel">
            <span className="nb">採用に関するお問い合わせ</span>
            <a href={`tel:${site.recruitTel.replace(/-/g, "")}`} className="nb">
              {site.recruitTel}
            </a>
            <span className="nb">（担当：{site.recruitContact}）</span>
          </p>
        </div>
      </div>
    </section>
  );
}
