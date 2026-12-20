function mc26St(p, todayWib) {
  if (["berjalan", "segera", "selesai"].includes(p.lpStatus)) return p.lpStatus;
  if (/selesai/i.test(p.status || "")) return "selesai";
  if (/tunda/i.test(p.status || "")) return "segera";
  return p.start && String(p.start).slice(0, 10) > todayWib ? "segera" : "berjalan";
}
export function projectLandingItems(projects, overrides, todayWib, { fe, mc24Pub }) {
  const statusOrder = { berjalan: 0, segera: 1, selesai: 2 };
  return projects
    .filter((p) => p && !p.deletedAt && p.name && p.lpShow !== !1 && !/batal|arsip/i.test(p.status || ""))
    .map((p) => {
      let o = overrides.find((x) => x.key === "web:" + p.id) || {},
        st = mc26St(p, todayWib);
      return {
        id: p.id,
        title: fe(o.title || p.name, 80),
        text: fe(o.text || p.goal || "", 300),
        icon: fe(o.icon, 8) || (mc24Pub(p) ? "\u{1F64B}" : "\u{1F91D}"),
        status: st,
        jenis: mc24Pub(p) ? "relawan" : "internal",
        start: String(p.start || "").slice(0, 10),
        end: String(p.end || "").slice(0, 10),
        link: /^https?:\/\//.test(o.link || "") ? fe(o.link, 300) : "",
        recruit: mc24Pub(p) && st !== "selesai" && (p.recruit === void 0 ? !0 : !!p.recruit),
        team: (p.members || []).length,
      };
    })
    .sort((x, y) => statusOrder[x.status] - statusOrder[y.status] || String(y.start).localeCompare(String(x.start)))
    .slice(0, 40);
}
