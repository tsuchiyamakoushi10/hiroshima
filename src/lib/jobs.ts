import jobs from "@content/jobs.json";

export type Job = {
  id: string;
  type: "fulltime" | "parttime";
  title: string;
  brands: string[];
  prefs: string[];
  /** 一覧で目立たせる金額（正社員は月給、アルバイトは時給） */
  pay: number;
  payLabel: string;
  summary: string;
  rows: [string, string][];
  note?: string;
};

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const BRAND_SPLIT = /・/;

/** 正社員・アルバイトの募集を1つのリストにまとめる（検索用） */
export const JOBS: Job[] = [
  ...jobs.fulltime.map<Job>((j) => {
    const pay = Number(j.salary.replace(/[^0-9]/g, ""));
    return {
      id: j.slug,
      type: "fulltime",
      title: j.title,
      brands: j.brand.split(BRAND_SPLIT),
      prefs: j.prefs,
      pay,
      payLabel: `月給 ${yen(pay)}〜`,
      summary: j.area,
      rows: [
        ["勤務地", j.area],
        ["給与", `${j.salary}（${j.salaryNote}）`],
        ["店長手当", j.managerAllowance],
        ["就業時間", j.hours],
      ],
    };
  }),
  ...jobs.parttime.map<Job>((p, i) => ({
    id: `pt-${String(i + 1).padStart(2, "0")}`,
    type: "parttime",
    title: `店舗スタッフ（${p.brand} ${p.stores}）`,
    brands: [p.brand],
    prefs: p.prefs,
    pay: p.wage,
    payLabel: `時給 ${yen(p.wage)}`,
    summary: `週${p.daysPerWeek}日〜・1日3時間〜`,
    rows: [
      ["勤務先", `${p.brand} ${p.stores}`],
      ["時給", `${yen(p.wage)}（高校生 ${yen(p.wageHighSchool)}／研修中 ${yen(p.wageTraining)}）`],
      ["勤務日数", `週${p.daysPerWeek}日〜`],
      ...(p.note ? ([["備考", p.note]] as [string, string][]) : []),
    ],
    note: p.note || undefined,
  })),
];

export const COMMON = { fulltime: jobs.fulltimeCommon as [string, string][], parttime: jobs.parttimeCommon as [string, string][] };
export const UPDATED = jobs.updated;
