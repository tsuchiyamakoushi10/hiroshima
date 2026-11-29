/* eslint-disable @next/next/no-img-element */

/** スタッフのイラスト（仮。ご本人に似せたものではない） */
export default function StaffFace({ s, size = 120 }: { s: { illust: string }; size?: number }) {
  return <img className="face" src={s.illust} alt="" style={{ width: size, height: size }} />;
}
