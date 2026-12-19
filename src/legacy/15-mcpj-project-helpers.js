function mcPjL(h, t) {
  let url = mcPjU(h && h.url);
  if (!url) return null;
  return {
    id: String(h.id || "") || nt(),
    jenis: String(h.jenis || "lain").slice(0, 20),
    title: String(h.title || url).slice(0, 120),
    url,
    note: String(h.note || "").slice(0, 300),
    ...(/^[\w-]{10,120}$/.test(String(h.fid || "")) ? { fid: String(h.fid), mime: String(h.mime || "").slice(0, 80) } : {}),
    by: h.by || t.name,
    byEmail: h.byEmail || t.email,
    at: h.at || Ra(),
  };
}
function mcPjAsg(k) {
  let a = Array.isArray(k.assignees) ? k.assignees : k.assignee ? [k.assignee] : [];
  return [...new Set(a.map((e) => String(e || "").trim()).filter(Boolean))].slice(0, 30);
}
const mcPjSt = ["Belum mulai", "Sedang dikerjakan", "Review", "Terkendala", "Selesai"];
// ===== MCFITUR-14: link undangan proyek (/gabung/<token>) =====
function mcPjLeads(c, t) {
  let me = re((t && t.email) || "");
  return [
    ...new Set(
      [c.owner, ...c.members.filter((x) => /ketua|koordinator|\bpj\b|leader/i.test(x.role || "")).map((x) => x.email)]
        .filter(Boolean)
        .map((x) => re(x)),
    ),
  ].filter((x) => x !== me && !/@luar$/.test(x));
}
async function mcPjGet(e, id, r) {
  if (!e.MC_KV) return null;
  let last;
  for (let i = 0; i < 3; i++) {
    try {
      let s = await e.MC_KV.get("proj:" + id);
      return s ? JSON.parse(s) : null;
    } catch (x) {
      last = x;
      await new Promise((ok) => setTimeout(ok, 250 * (i + 1)));
    }
  }
  if (last)
    throw new r.HttpError(503, "Data proyek gagal dibaca dari Cloudflare KV (" + String((last && last.message) || last).slice(0, 90) + "). Coba lagi sebentar. Bila terus terjadi, cek batas harian KV di Cloudflare.");
  return null;
}
async function mcPjFind(e, id, r) {
  let c = await mcPjGet(e, id, r);
  if (c) return c;
  let lo = (x) => String(x || "").replace(/-/g, "").toLowerCase(),
    idx = await M(e, "projidx", []),
    tr = await M(e, "projtrash", []);
  for (let k of [...new Set([...idx, ...tr])]) {
    if (lo(k) !== lo(id)) {
      let p = await M(e, "proj:" + k, null);
      if (!p || lo(p.id) !== lo(id)) continue;
      return p;
    }
    let p = await M(e, "proj:" + k, null);
    if (p) return p;
  }
  throw new r.HttpError(
    404,
    `Proyek tidak ditemukan (kode ${String(id).slice(0, 40)}; ada di daftar proyek: ${idx.some((k) => lo(k) === lo(id)) ? "ya" : "tidak"}; di sampah: ${tr.some((k) => lo(k) === lo(id)) ? "ya" : "tidak"}). Muat ulang halaman lalu coba lagi.`,
  );
}
async function mcJoinPage(a, e, tok, getUser) {
  let H = (x) => String(x ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]),
    D = (s) => {
      if (!s) return "";
      try {
        let x = new Date(String(s).slice(0, 10) + "T00:00:00Z");
        return isNaN(x) ? H(s) : x.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      } catch {
        return H(s);
      }
    },
    pid = /^[a-z0-9]{6,40}$/i.test(tok) ? await M(e, "projinv:" + tok, null) : null,
    c = pid ? await M(e, "proj:" + pid, null) : null,
    ok = !!(c && c.invite && c.invite.on && c.invite.token === tok),
    u = ok ? await getUser().catch(() => null) : null,
    me = u ? re(u.email) : "",
    isMem = !!(u && c.members.some((x) => re(x.email) === me)),
    pend = !!(u && (c.joinReq || []).some((x) => re(x.email) === me)),
    body;
  if (!ok)
    body = `<div class="card"><h1>Link undangan tidak aktif</h1><p class="mut">Link ini sudah dimatikan atau diganti oleh panitia proyek. Minta link undangan terbaru ke panitia.</p><a class="btn" href="/">Ke website Muamalah Circle</a></div>`;
  else {
    let L = (c.live || [])
        .filter((s) => s.status === "Live" || s.status === "Terjadwal")
        .sort((p, q) => String(p.date || "9").localeCompare(String(q.date || "9")))[0],
      info = `<div class="card"><div class="tag">\u{1F91D} Undangan bergabung ke proyek</div><h1>${H(c.name)}</h1>${c.goal ? `<p class="mut">${H(String(c.goal).slice(0, 500))}</p>` : ""}
<div class="kv"><div>Periode</div><div>${c.start ? D(c.start) : "—"} – ${c.end ? D(c.end) : "—"}</div><div>Tim saat ini</div><div>${c.members.length} anggota</div><div>Bergabung sebagai</div><div>${H(c.invite.role || "Anggota")}${c.invite.approve ? " \xB7 perlu persetujuan ketua proyek" : ""}</div>${L ? `<div>${L.status === "Live" ? "\u{1F534} Sedang live" : "Live berikutnya"}</div><div>${H(L.title || c.name)}${L.date ? " \xB7 " + D(L.date) + (L.date.length > 10 ? ", " + H(L.date.slice(11, 16)) + " WIB" : "") : ""}</div>` : ""}</div></div>`,
      act;
    if (isMem)
      act = `<div class="card ok"><h2>✅ Anda sudah tergabung di proyek ini</h2><a class="btn" href="/#/proyek/${H(c.id)}">Buka dashboard proyek</a></div>`;
    else if (pend)
      act = `<div class="card"><h2>⏳ Permintaan Anda sedang menunggu</h2><p class="mut">Ketua proyek sudah diberi tahu. Anda akan mendapat notifikasi setelah disetujui.</p><a class="btn ghost" href="/#/">Ke dashboard</a></div>`;
    else if (u)
      act = `<div class="card"><h2>Halo, ${H(u.name)} \u{1F44B}</h2><p class="mut">Anda masuk sebagai <b>${H(u.email)}</b>. ${c.invite.approve ? "Permintaan bergabung akan dikirim ke ketua proyek untuk disetujui." : "Klik tombol di bawah untuk langsung bergabung ke tim proyek."}</p><button class="btn" id="jb">${c.invite.approve ? "\u{1F64B} Ajukan bergabung" : "✅ Gabung ke proyek"}</button><p id="jm" class="mut"></p></div>`;
    else
      act = `<div class="card"><h2>Cara bergabung</h2><p class="mut">Untuk bergabung, Anda harus <b>terdaftar di website Muamalah Circle</b> dan masuk memakai akun Google yang didaftarkan.</p>
<div class="steps"><div class="st"><b>1. Sudah terdaftar?</b><p class="mut">Masuk dengan akun Google Anda. Setelah masuk, Anda otomatis kembali ke undangan ini.</p><a class="btn" href="/auth/login">\u{1F511} Masuk dengan Google</a></div>
<div class="st"><b>2. Belum terdaftar?</b><p class="mut">Isi formulir pendaftaran. Setelah Koordinator menerima pendaftaran Anda, masuk dengan Google, lalu Anda otomatis diarahkan ke undangan ini (atau buka link ini lagi).</p><a class="btn ghost" href="/?daftar=1">\u{1F64B} Daftar dulu</a></div></div></div>`;
    body = info + act;
  }
  let html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${ok ? "Undangan: " + H(c.name) : "Undangan proyek"} \xB7 Muamalah Circle</title><link rel="icon" href="/favicon.png" type="image/png">
<style>:root{--g:#0b6e4f;--gold:#b8860b;--ink:#10231b;--mut:#5b6b64;--line:#dfe9e4}*{box-sizing:border-box}body{margin:0;font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif;background:#f4f8f6;color:var(--ink)}
.top{background:linear-gradient(135deg,#063d2c,#0b6e4f);color:#fff;padding:16px max(5vw,16px);display:flex;gap:10px;align-items:center}.top img{width:38px;height:38px;border-radius:10px;background:#fff}.top b{font-size:15px}.top span{opacity:.8;font-size:13px;display:block}
main{max-width:720px;margin:0 auto;padding:20px max(4vw,16px) 40px}.card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:20px;margin-bottom:14px}.card.ok{border-color:#a7dcc4;background:#f1faf5}
h1{font-size:clamp(22px,4vw,30px);line-height:1.2;margin:6px 0}h2{font-size:19px;margin:0 0 6px}.mut{color:var(--mut);font-size:15px}.tag{display:inline-block;background:#fff3cd;color:#6b4e00;border-radius:999px;padding:3px 12px;font-size:12.5px;font-weight:700}
.kv{display:grid;grid-template-columns:minmax(120px,32%) 1fr;gap:8px 12px;margin-top:12px;font-size:15px}.kv div:nth-child(odd){color:var(--mut)}
.btn{display:inline-block;background:var(--g);color:#fff;border:0;border-radius:11px;padding:11px 18px;font:700 15px system-ui;margin-top:8px;cursor:pointer;text-decoration:none}.btn.ghost{background:#fff;color:var(--g);border:1.5px solid var(--g)}.btn:disabled{opacity:.6}
.steps{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:10px}.st{border:1px solid var(--line);border-radius:12px;padding:14px}@media(max-width:620px){.steps{grid-template-columns:1fr}}
.foot{color:var(--mut);font-size:13px;text-align:center;margin-top:18px}.foot a{color:var(--g)}</style></head><body>
<div class="top"><img src="/logo.png" alt=""><div><b>Muamalah Circle</b><span>Undangan bergabung ke proyek / event</span></div></div><main>${body}<div class="foot"><a href="/">Website Muamalah Circle</a> \xB7 <a href="/privasi">Privasi</a></div></main>
<script>(function(){var T=${JSON.stringify(ok ? tok : "")};try{${ok && !u ? 'localStorage.setItem("mc_join",JSON.stringify({t:T,at:Date.now()}))' : 'localStorage.removeItem("mc_join")'}}catch(e){}
var b=document.getElementById("jb");if(!b)return;b.onclick=async function(){b.disabled=true;var m=document.getElementById("jm");m.textContent="Memproses…";try{var r=await fetch("/api/projects/gabung/"+T,{method:"POST",credentials:"same-origin",headers:{"X-MC":"1","Content-Type":"application/json"},body:"{}"});var j=await r.json().catch(function(){return{}});if(j.joined||j.member){try{localStorage.removeItem("mc_join")}catch(e){}m.textContent="✅ Berhasil bergabung. Membuka dashboard proyek…";location.href="/#/proyek/"+j.id}else if(j.pending){try{localStorage.removeItem("mc_join")}catch(e){}b.style.display="none";m.innerHTML="⏳ Permintaan terkirim. Ketua proyek akan meninjau, dan Anda akan mendapat notifikasi."}else{b.disabled=false;m.textContent="⚠️ "+(j.error||"Gagal bergabung. Coba lagi.")}}catch(e){b.disabled=false;m.textContent="⚠️ Koneksi gagal. Coba lagi."}}})();</script></body></html>`;
  return new Response(html, {
    status: ok ? 200 : 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "Referrer-Policy": "no-referrer" },
  });
}
/* MCFITUR-16 — Hak akses per proyek */
var MCPJ_CAPK = ["event", "materi", "tugas", "dokumen", "tim", "proyek", "rapat", "persiapan", "peserta", "harih", "penutupan"],
  MCPJ_CAPN = {
    event: "Kelola Mode event",
    materi: "Tinjau materi",
    tugas: "Kelola tugas",
    dokumen: "Kelola dokumen & link",
    tim: "Kelola tim",
    proyek: "Ubah info proyek",
    rapat: "Kelola rapat",
    persiapan: "Kelola persiapan",
    peserta: "Kelola peserta",
    harih: "Koordinasi hari H",
    penutupan: "Penutupan & sertifikat",
  };
function mcPjCapL(k) {
  return MCPJ_CAPN[k] || k;
}
// MCFITUR-50 (owner decision 12 Des 2026): a project member whose project role contains "PIC"
// (e.g. "PIC Acara") may manage project meetings. Only the "rapat" capability; other rights unchanged.
function mcPjPic(c, t) {
  return (c.members || []).some((x) => re(x.email) === re(t.email) && /\bpic\b/i.test(x.role || ""));
}
function mcPjCan(c, t, r, cap) {
  if (Nt(c, t, r.isK)) return !0;
  if (!cap) return !1;
  if (cap === "rapat" && mcPjPic(c, t)) return !0;
  return (c.accessAll || []).includes(cap) || ((c.access || {})[re(t.email)] || []).includes(cap);
}
// MCFITUR-47 (owner decisions 11 Des 2026): the creator of a project task may delete it.
// New tasks record byEmail; older tasks only recorded the creator's display name (by).
function mcPjByMe(k, t) {
  if (!k || !t) return !1;
  return k.byEmail ? k.byEmail === re(t.email) : !!(k.by && t.name && String(k.by).trim() === String(t.name).trim());
}
function mcPjCaps(c, t, r) {
  let o = {};
  for (let k of MCPJ_CAPK) o[k] = mcPjCan(c, t, r, k);
  return o;
}
/* MCFITUR-17 — Agenda rapat per proyek (memakai alur Buat rapat yang sama) */
async function mcPjRapatGate(e, t, id, r) {
  let c = await mcPjFind(e, id, r);
  c || r.bad("Proyek tidak ditemukan");
  rs(c, t, r.isK) || r.deny("Hanya anggota tim proyek");
  mcPjCan(c, t, r, "rapat") ||
    r.deny("Hanya Ketua / PJ / Koordinator acara / Project Leader, atau anggota yang diberi akses Kelola rapat");
  return c;
}
async function mcPjRapatSave(e, p, t, o) {
  let c = (await M(e, "proj:" + p.id, null)) || p,
    st = new Date(`${o.c}T${o.b.length === 5 ? o.b + ":00" : o.b}+07:00`),
    x = {
      id: o.S.calendar?.id || nt(),
      calId: o.S.calendar?.id || "",
      title: String(o.g).slice(0, 200),
      date: o.c,
      time: o.b,
      duration: Number(o.f) || 60,
      start: `${o.c}T${o.b.length === 5 ? o.b + ":00" : o.b}+07:00`,
      end: new Date(st.getTime() + (Number(o.f) || 60) * 6e4).toISOString(),
      platform: o.K[o.k] || o.k,
      pkey: o.k,
      location: String(o.h || "").slice(0, 300),
      agenda: String(o.j || "").slice(0, 3e3),
      link: o.I || "",
      password: o.S.zoom?.password || "",
      htmlLink: o.S.calendar?.htmlLink || "",
      notulensiUrl: o.S.notulensi?.url || "",
      attendees: (o.v || []).slice(0, 200),
      by: t.name,
      byEmail: t.email,
      at: Ra(),
      status: "Terjadwal",
    };
  c.rapat = [...(c.rapat || []), x].slice(-200);
  c.chat = [
    ...(c.chat || []),
    { id: nt(), at: Ra(), name: "Sistem", email: "", text: `\u{1F4C5} ${t.name} menjadwalkan rapat "${x.title}" · ${o.c} pukul ${o.b} WIB · ${x.platform}. Lihat tab Agenda rapat.` },
  ].slice(-300);
  await U(e, "proj:" + c.id, c);
  let inv = new Set(x.attendees.map(re)),
    rest = c.members.map((m) => m.email).filter((m) => !inv.has(re(m)) && re(m) !== re(t.email) && !/@luar$/.test(m));
  !o.S.partial && rest.length &&
    (await Q(e, rest, {
      kind: "info",
      title: `\u{1F4C5} Rapat proyek "${c.name}": ${x.title}`,
      body: `${o.c} pukul ${o.b} WIB \xB7 ${x.platform}`,
      link: "#/proyek/" + c.id + "?tab=rapat",
    }).catch(() => {}));
  return x;
}
function mcPjRapatView(c, t, r) {
  let full = mcPjCan(c, t, r, "rapat");
  return (c.rapat || []).map((x) =>
    full || re(x.byEmail || "") === re(t.email) || (x.attendees || []).map(re).includes(re(t.email))
      ? x
      : { ...x, link: "", password: "", hidden: !0 },
  );
}
function mcQR(text, px) {
  var bytes = Array.from(new TextEncoder().encode(String(text))), i, j, x, y;
  var V = [0, [10, [16]], [16, [28]], [26, [44]], [18, [32, 32]], [24, [43, 43]], [16, [27, 27, 27, 27]], [18, [31, 31, 31, 31]], [22, [38, 38, 39, 39]], [22, [36, 36, 36, 37, 37]], [26, [43, 43, 43, 43, 44]]];
  var AL = [0, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
  var ver = 1, cap = 0;
  for (; ver <= 10; ver++) {
    cap = V[ver][1].reduce(function (a, b) { return a + b; }, 0);
    if (4 + (ver < 10 ? 8 : 16) + 8 * bytes.length <= cap * 8) break;
  }
  if (ver > 10) return "";
  var bb = [], put = function (v, n) { for (var k = n - 1; k >= 0; k--) bb.push((v >>> k) & 1); };
  put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(function (b) { put(b, 8); });
  put(0, Math.min(4, cap * 8 - bb.length)); while (bb.length % 8) bb.push(0);
  var data = [];
  for (i = 0; i < bb.length; i += 8) { x = 0; for (j = 0; j < 8; j++) x = (x << 1) | bb[i + j]; data.push(x); }
  for (i = 0; data.length < cap; i++) data.push(i % 2 ? 0x11 : 0xec);
  var EXP = [], LOG = [];
  for (i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
  for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  var mul = function (a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; };
  var ecn = V[ver][0], gen = [1];
  for (i = 0; i < ecn; i++) {
    var ng = []; for (j = 0; j <= gen.length; j++) ng.push(0);
    for (j = 0; j < gen.length; j++) { ng[j] ^= gen[j]; ng[j + 1] ^= mul(gen[j], EXP[i]); }
    gen = ng;
  }
  var rs = function (d) {
    var r = []; for (var k = 0; k < ecn; k++) r.push(0);
    d.forEach(function (b) { var f = b ^ r[0]; r.shift(); r.push(0); for (var k = 0; k < ecn; k++) r[k] ^= mul(gen[k + 1], f); });
    return r;
  };
  var blocks = [], eccs = [], off = 0;
  V[ver][1].forEach(function (n) { var d = data.slice(off, off + n); off += n; blocks.push(d); eccs.push(rs(d)); });
  var cw = [], mx = Math.max.apply(null, V[ver][1]);
  for (i = 0; i < mx; i++) blocks.forEach(function (b) { if (i < b.length) cw.push(b[i]); });
  for (i = 0; i < ecn; i++) eccs.forEach(function (e) { cw.push(e[i]); });
  var N = ver * 4 + 17, Mx = [], F = [];
  for (i = 0; i < N; i++) { Mx.push([]); F.push([]); for (j = 0; j < N; j++) { Mx[i].push(0); F[i].push(0); } }
  var set = function (xx, yy, v) { Mx[yy][xx] = v ? 1 : 0; F[yy][xx] = 1; };
  var finder = function (cx, cy) {
    for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
      var xx = cx + dx, yy = cy + dy;
      if (xx < 0 || yy < 0 || xx >= N || yy >= N) continue;
      var dd = Math.max(Math.abs(dx), Math.abs(dy));
      set(xx, yy, dd !== 2 && dd !== 4);
    }
  };
  for (i = 0; i < N; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  finder(3, 3); finder(N - 4, 3); finder(3, N - 4);
  var al = AL[ver], la = al.length - 1;
  for (i = 0; i < al.length; i++) for (j = 0; j < al.length; j++) {
    if ((i === 0 && j === 0) || (i === 0 && j === la) || (i === la && j === 0)) continue;
    for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(al[i] + dx, al[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  }
  var drawFormat = function (mask) {
    var d = mask, rem = d;
    for (var k = 0; k < 10; k++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
    var bits = ((d << 10) | rem) ^ 0x5412, g = function (n) { return (bits >>> n) & 1; };
    for (k = 0; k <= 5; k++) set(8, k, g(k));
    set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8));
    for (k = 9; k < 15; k++) set(14 - k, 8, g(k));
    for (k = 0; k < 8; k++) set(N - 1 - k, 8, g(k));
    for (k = 8; k < 15; k++) set(8, N - 15 + k, g(k));
    set(8, N - 8, 1);
  };
  drawFormat(0);
  if (ver >= 7) {
    var rem = ver;
    for (i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
    var vb = (ver << 12) | rem;
    for (i = 0; i < 18; i++) { var bt = (vb >>> i) & 1, a = N - 11 + (i % 3), b = Math.floor(i / 3); set(a, b, bt); set(b, a, bt); }
  }
  var bi = 0;
  for (var right = N - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (var vert = 0; vert < N; vert++) for (j = 0; j < 2; j++) {
      x = right - j; var up = ((right + 1) & 2) === 0; y = up ? N - 1 - vert : vert;
      if (!F[y][x] && bi < cw.length * 8) { Mx[y][x] = (cw[bi >>> 3] >>> (7 - (bi & 7))) & 1; bi++; }
    }
  }
  var mf = [
    function (a, b) { return (a + b) % 2 === 0; }, function (a, b) { return b % 2 === 0; }, function (a) { return a % 3 === 0; },
    function (a, b) { return (a + b) % 3 === 0; }, function (a, b) { return (Math.floor(a / 3) + Math.floor(b / 2)) % 2 === 0; },
    function (a, b) { return ((a * b) % 2) + ((a * b) % 3) === 0; }, function (a, b) { return (((a * b) % 2) + ((a * b) % 3)) % 2 === 0; },
    function (a, b) { return (((a + b) % 2) + ((a * b) % 3)) % 2 === 0; },
  ];
  var flip = function (m) { for (var yy = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++) if (!F[yy][xx] && mf[m](xx, yy)) Mx[yy][xx] ^= 1; };
  var score = function () {
    var s = 0, dark = 0, yy, xx, run, k;
    for (yy = 0; yy < N; yy++) {
      run = 1;
      for (xx = 1; xx <= N; xx++) { if (xx < N && Mx[yy][xx] === Mx[yy][xx - 1]) run++; else { if (run >= 5) s += run - 2; run = 1; } }
    }
    for (xx = 0; xx < N; xx++) {
      run = 1;
      for (yy = 1; yy <= N; yy++) { if (yy < N && Mx[yy][xx] === Mx[yy - 1][xx]) run++; else { if (run >= 5) s += run - 2; run = 1; } }
    }
    for (yy = 0; yy < N - 1; yy++) for (xx = 0; xx < N - 1; xx++) { k = Mx[yy][xx]; if (k === Mx[yy][xx + 1] && k === Mx[yy + 1][xx] && k === Mx[yy + 1][xx + 1]) s += 3; }
    for (yy = 0; yy < N; yy++) for (xx = 0; xx < N; xx++) dark += Mx[yy][xx];
    return s + Math.floor(Math.abs(dark * 20 - N * N * 10) / (N * N)) * 10;
  };
  var best = 0, bs = 1e9;
  for (var m = 0; m < 8; m++) { flip(m); drawFormat(m); var sc = score(); if (sc < bs) { bs = sc; best = m; } flip(m); }
  flip(best); drawFormat(best);
  var p = "", q = 4;
  for (y = 0; y < N; y++) for (x = 0; x < N; x++) if (Mx[y][x]) p += "M" + (x + q) + " " + (y + q) + "h1v1h-1z";
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (N + 8) + " " + (N + 8) + '"' + (px ? ' width="' + px + '" height="' + px + '"' : "") + ' shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + p + '" fill="#000"/></svg>';
}
/* MCFITUR-48 [MC-R07][MC-F03] Drive proyek: the "Folder Drive proyek" link saved on a project (website project: drive,
   Notion Proyek Gabungan: Cloud Project) becomes a Drive folder that project members can open in the website.
   Koordinator: every project. Others: only projects they belong to. A project without a valid folder link stays locked. */
function mc48Fid(u) {
  return (String(u || "").match(/^https:\/\/drive\.google\.com\/(?:[^?#\s]*\/)?folders\/([A-Za-z0-9_-]{10,})/) || [])[1] || null;
}
// The community root folder and the division folders can never act as a project folder (a project link pointing there
// would otherwise open another division's files to project members). Such a link is treated as not filled in.
function mc48Reserved(env) {
  return new Set([env && env.DRIVE_ROOT_FOLDER_ID, Be, ...ee.map((d) => pt(d.drive))].filter(Boolean));
}
function mc48Entry(key, name, link, project, src, env) {
  let id = mc48Fid(link);
  id && mc48Reserved(env).has(id) && (id = null);
  return { key, name: String(name || "Proyek").slice(0, 150), icon: "\u{1F4BC}", id, url: id ? String(link) : "", project, src, group: "proyek", locked: !id };
}
// opt.only = one key ("pj:<id>" website project, "np:<id>" Notion project): reads only what that key needs.
async function mc48ProjFolders(e, n, t, opt = {}) {
  let isK = te(t),
    me = re(t.email),
    only = String(opt.only || ""),
    out = [];
  if (only && !/^(pj|np):[A-Za-z0-9_-]{1,80}$/.test(only)) return out;
  if (!only || only.startsWith("pj:")) {
    let ids = only ? [only.slice(3)] : await mc31MS(e, "projidx", []),
      ps = (await Promise.all(ids.map((id) => mc31MS(e, "proj:" + id, null)))).filter(Boolean);
    for (let p of ps) {
      if (only && p.id !== only.slice(3)) continue;
      let mem = isK || re(p.owner) === me || (p.members || []).some((x) => re(x.email) === me);
      mem && out.push(mc48Entry("pj:" + p.id, p.name, p.drive, p.id, "web", e));
    }
  }
  if ((!only || only.startsWith("np:")) && n) {
    let mine = [me, re(t.notionEmail)].filter(Boolean);
    for (let p of await Ba(n).catch(() => [])) {
      if (only && "np:" + p.id !== only) continue;
      let mem =
        isK ||
        (p.team || []).some((x) => x.email && mine.includes(x.email)) ||
        (!!t.notionId && (p.tasks || []).some((k) => (k.assignees || []).some((z) => z.id === t.notionId)));
      mem && out.push(mc48Entry("np:" + p.id, p.name, p.drive, p.id, "notion", e));
    }
  }
  return out;
}
// MCFITUR-48: Ruang Relawan drive list = manual folders (Kelola) + website project folders + Notion project folders.
// A project the user belongs to without a folder link is listed as locked (no url) so the volunteer sees why.
function mc48VolDrives(manual, A, raw, H, env) {
  let reserved = mc48Reserved(env),
    seen = new Set(manual.map((d) => String(d.url || ""))),
    out = [...manual],
    add = (name, link, project, key, member, src) => {
      let fid = mc48Fid(link),
        ok = /^https:\/\/(drive|docs)\.google\.com\//.test(String(link || ""));
      if (ok) {
        if (seen.has(String(link))) return;
        seen.add(String(link));
        return out.push({
          title: "Drive " + name,
          url: String(link),
          project,
          note: src === "notion" ? "Cloud Project (Notion)" : "Folder Drive proyek",
          auto: !0,
          ...(fid && !reserved.has(fid) ? { key } : {}),
        });
      }
      member &&
        out.push({ title: "Drive " + name, url: "", project, note: "Link folder Drive proyek belum diisi", auto: !0, locked: !0 });
    };
  for (let N of A) add(N.name, (raw.find((x) => x.id === N.id) || {}).drive, N.id, "pj:" + N.id, N.isMember, "web");
  for (let N of H) add(N.name, N.drive, "", "np:" + N.id, N.isMember, "notion");
  return out;
}
