import staff from "@content/staff.json";

export const STAFF = staff;
export type StaffMember = (typeof staff)[number];

/** ブランドごとの写真（スタッフ紹介の背景・本文の合間に使う。写っているのはご本人ではない） */
export const BRAND_PHOTOS: Record<string, string[]> = {
  サーティワン: ["/photos/br-1040.jpg", "/photos/br-1004.jpg", "/photos/br-1102.jpg", "/photos/br-1136.jpg", "/photos/br-1079.jpg"],
  ゴンチャ: ["/photos/gc-0907.jpg", "/photos/gc-0965.jpg", "/photos/gc-0925.jpg", "/photos/gc-0962.jpg", "/photos/gc-0883.jpg"],
  ビアードパパ: ["/photos/bp-1202.jpg", "/photos/bp-1190.jpg", "/photos/bp-1239.jpg", "/photos/bp-1221.jpg"],
};

export const BRAND_LOGO: Record<string, { src: string; h: number }> = {
  サーティワン: { src: "/brands/baskin-robbins.png", h: 30 },
  ゴンチャ: { src: "/brands/gong-cha.png", h: 20 },
  ビアードパパ: { src: "/brands/beard-papa.png", h: 28 },
};

export const photoFor = (s: StaffMember, n = 0) => {
  const list = BRAND_PHOTOS[s.brand] ?? BRAND_PHOTOS["サーティワン"];
  const i = STAFF.filter((x) => x.brand === s.brand).findIndex((x) => x.slug === s.slug);
  return list[(i + n) % list.length];
};
