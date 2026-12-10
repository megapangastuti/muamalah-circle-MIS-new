async function mcSNotion(o) {
  return o.cached("sambutan:notion", 300, async () => {
    let bl = await Re(o, mcSPage),
      sec = "",
      r = { salam: [], visi: [], misi: [] },
      pt = (b) => (b.text || []).map((s) => s.t || "").join("").trim();
    for (let b of bl) {
      if (/^heading_/.test(b.type)) {
        let h = pt(b).toLowerCase();
        sec = h.includes("misi") ? "misi" : h.includes("visi") ? "visi" : h.includes("sambutan") ? "salam" : "";
        continue;
      }
      if (!sec) continue;
      let t = pt(b);
      t && r[sec].push(t);
    }
    return { salam: r.salam.join("\n\n"), visi: r.visi.join("\n"), misi: r.misi };
  });
}
async function mcSGet(e, o, fresh) {
  let c = (await M(e, "sambutan_cfg", null)) || {},
    n = null,
    err = "";
  if (fresh) try { o.clearCache("sambutan:notion"); } catch {}
  if (c.src !== "admin")
    try { n = await mcSNotion(o); } catch (x) { err = String((x && x.message) || x); }
  let d = c.src === "admin" ? { salam: c.salam || "", visi: c.visi || "", misi: c.misi || [] } : n || { salam: "", visi: "", misi: [] },
    title = c.title || "Sambutan, Visi & Misi";
  return {
    on: c.on !== !1,
    freq: ["harian", "sekali", "sesi"].includes(c.freq) ? c.freq : "harian",
    src: c.src === "admin" ? "admin" : "notion",
    title,
    ...d,
    ver: mcSHash(JSON.stringify([title, d])),
    notionUrl: "https://www.notion.so/" + mcSPage.replace(/-/g, ""),
    by: c.by || "",
    at: c.at || "",
    err,
  };
}

