// ===== MCFITUR-61: standard notulensi (meeting minutes) page format =====
// Owner decisions 16-12-2026: keep the existing "Notulensi Rapat" data source (Ee); the meeting creator is the chair
// (Ketua Rapat); the invitation number is sequential per division code per year, format
// "001/UND/<CODE>/MC/<ROMAN MONTH>/<YEAR>", derived from the numbers already written in the existing "Keterangan"
// property (no KV counter, no Notion schema change). Used by both notulensi creation paths: POST /api/meetings
// (fragment 31) and POST /api/meetings/:id/notulensi { action: "create" } (fragment 27).
var MC61_CODES = {
    "admin-komunitas": "ADM",
    finance: "FIN",
    program: "PRG",
    media: "MED",
    komunitas: "KOM",
    multimedia: "MMD",
  },
  MC61_ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"],
  MC61_DAYS = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
  MC61_MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
  MC61_EMPTY_DISCUSSION_ROWS = 4,
  MC61_MAX_ATTENDEE_ROWS = 60,
  MC61_RESERVED = ["ADM", "FIN", "PRG", "MED", "KOM", "MMD", "KOOR", "PRJ", "UND", "MC"];
// Division key -> invitation code; meetings without a known division are Koordinator (KOOR). A project meeting passes the
// project name (a string, possibly empty) and gets the project code instead (owner decision 17-12-2026).
function mc61Code(divKey, projectName) {
  return projectName != null ? mc61ProjectCode(projectName) : MC61_CODES[divKey] || "KOOR";
}
// Project name -> invitation code: initials of each word plus numbers kept whole, upper case, at most 6 characters
// ("Pesantren Kilat Muamalah" -> PKM, "Kajian Ramadhan 2027" -> KR2027). A single-word name keeps its first 3 letters
// ("Ramadhan 2027" -> RAM27). When the code would exceed 6, digits are cut to their last 2 and the initials make room
// ("Gerakan Wakaf Produktif Nasional Indonesia 2026" -> GWPN26). Apostrophes are dropped (Ta'lim is one word). A code
// equal to a division or reserved code gets "1" appended (PRG -> PRG1). No usable name -> PRJ. Projects with the same
// initials share one numbering sequence (numbers stay unique per code).
function mc61ProjectCode(name) {
  let words = String(name || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toUpperCase()
      .replace(/['\u2019`]/g, "")
      .split(/[^A-Z0-9]+/)
      .filter(Boolean),
    alpha = words.filter((w) => !/^\d+$/.test(w)),
    letters = alpha.map((w) => w[0]).join(""),
    digits = words.filter((w) => /^\d+$/.test(w)).join("");
  alpha.length === 1 && (letters = alpha[0].replace(/\d/g, "").slice(0, 3) || letters);
  letters = letters.slice(0, 6);
  letters.length + digits.length > 6 && ((digits = digits.slice(-2)), (letters = letters.slice(0, 6 - digits.length)));
  let code = (letters + digits).slice(0, 6);
  return code ? (MC61_RESERVED.includes(code) ? code + "1" : code) : "PRJ";
}
// "YYYY-MM-DD" (+ "HH:MM") -> "Selasa, 16 Desember 2026 · 14.00 WIB". Invalid input is returned as given.
function mc61DateLabel(date, time) {
  let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || ""));
  if (!m) return String(date || "-");
  let d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])),
    t = /^(\d{2}):(\d{2})/.exec(String(time || ""));
  return `${MC61_DAYS[d.getUTCDay()]}, ${+m[3]} ${MC61_MONTHS[+m[2] - 1]} ${m[1]}${t ? ` \xB7 ${t[1]}.${t[2]} WIB` : ""}`;
}
function mc61Location(platformLabel, link, location) {
  return [location, platformLabel && platformLabel !== "Offline / tatap muka" ? platformLabel : "", link].filter(Boolean).join(" — ") || "-";
}
// Next invitation number for `code`, issued on `issueDate` ("YYYY-MM-DD", WIB). One paginated query on the notulensi data
// source, filtered to pages created this year whose Keterangan carries a number with this code; the highest number + 1
// (a gap left by a trashed page is never reused). Throws on a Notion failure: the caller reports a warning and still
// creates the page without a number. Two notulensi created at the same moment may receive the same number (no lock).
async function mc61NextNumber(notion, code, issueDate) {
  let [y, mo] = String(issueDate).split("-"),
    tag = `/UND/${code}/MC/`,
    { results } = await notion.query(Ee, {
      filter: {
        and: [
          { property: "Keterangan", rich_text: { contains: tag } },
          { timestamp: "created_time", created_time: { on_or_after: `${+y - 1}-12-31T17:00:00.000Z` } },
        ],
      },
      all: !0,
    }),
    re = new RegExp(`(\\d{3,})${tag.replace(/\//g, "\\/")}[IVX]+\\/${y}\\b`),
    max = 0;
  for (let p of results || []) {
    let txt = ((p.properties?.Keterangan?.rich_text || []).map((r) => r.plain_text || "").join("")),
      hit = re.exec(txt);
    hit && (max = Math.max(max, +hit[1]));
  }
  return `${String(max + 1).padStart(3, "0")}${tag}${MC61_ROMAN[+mo - 1]}/${y}`;
}
// Invited participants for the "Hadir" column (owner decision 17-12-2026): attendee e-mails (shown by the invitee's name
// when the invitee list has one) followed by invitees without an e-mail on the attendee list (name or WhatsApp number).
// Duplicates are dropped; the notulen moves anyone absent to "Tidak Hadir".
function mc61Attendees(attendees, invitees) {
  let low = (x) => String(x || "").trim().toLowerCase(),
    inv = Array.isArray(invitees) ? invitees.filter((x) => x && typeof x == "object") : [],
    out = [],
    seen = new Set(),
    add = (key, label) => {
      key && label && !seen.has(key) && (seen.add(key), out.push(String(label).trim()));
    };
  for (let a of Array.isArray(attendees) ? attendees : []) {
    let e = low(a),
      p = inv.find((x) => low(x.email) === e);
    add("e:" + e, (p && p.name) || a);
  }
  for (let x of inv) {
    let e = low(x.email);
    e ? add("e:" + e, x.name || x.email) : add("w:" + String(x.wa || "").replace(/\D/g, ""), x.name || x.wa);
  }
  return out;
}
function mc61Text(s) {
  return [{ type: "text", text: { content: String(s).slice(0, 1900) } }];
}
function mc61Table(width, rows, header) {
  return {
    object: "block",
    type: "table",
    table: {
      table_width: width,
      has_column_header: !!header,
      has_row_header: !1,
      children: rows.map((r) => ({
        object: "block",
        type: "table_row",
        table_row: { cells: r.map((c) => (c ? mc61Text(c) : [])) },
      })),
    },
  };
}
function mc61Heading(s) {
  return { object: "block", type: "heading_3", heading_3: { rich_text: mc61Text(s) } };
}
function mc61AttendanceRows(names) {
  let list = Array.isArray(names) ? names : [];
  if (!list.length) return [["", ""]];
  let rows = list.slice(0, MC61_MAX_ATTENDEE_ROWS).map((n) => [n, ""]);
  list.length > MC61_MAX_ATTENDEE_ROWS && rows.push([`\u2026 dan ${list.length - MC61_MAX_ATTENDEE_ROWS} peserta lain`, ""]);
  return rows;
}
// Page body in the owner's template layout (Notion page "test", 16-12-2026).
function mc61Blocks(o) {
  let empty = (n) => Array.from({ length: n }, () => "");
  return [
    mc61Table(2, [
      [`Nama Rapat : ${o.title || "-"}`, `Nomor Undangan Rapat : ${o.number || "-"}`],
      [`Hari & Tanggal : ${o.dateLabel || "-"}`, `Tempat & Lokasi : ${o.location || "-"}`],
      [`Agenda Rapat : ${o.agenda || "-"}`, `Ketua Rapat : ${o.chair || "-"}`],
    ]),
    mc61Heading("Pembahasan"),
    mc61Table(
      5,
      [
        ["No.", "Rincian Pembahasan", "Rencana Tindak Lanjutan", "Batas Waktu", "Penanggung Jawab"],
        ...Array.from({ length: MC61_EMPTY_DISCUSSION_ROWS }, (_, i) => [String(i + 1), "", "", "", ""]),
      ],
      !0,
    ),
    mc61Heading("Kesimpulan/Catatan Tambahan"),
    mc61Table(1, [["Catatan Tambahan/Simpulan"], empty(1)], !0),
    mc61Heading("Kehadiran Peserta Rapat"),
    mc61Table(2, [["Hadir", "Tidak Hadir"], ...mc61AttendanceRows(o.attendees)], !0),
    mc61Heading("Dokumentasi Rapat"),
    { object: "block", type: "paragraph", paragraph: { rich_text: mc61Text("(unggah foto dokumentasi rapat di sini)") } },
  ];
}
// Shared entry point: number (best effort) + blocks + the Keterangan prefix line.
async function mc61Prepare(notion, o, warnings) {
  let number = "";
  try {
    number = await mc61NextNumber(notion, o.code, o.issueDate);
  } catch (er) {
    warnings && warnings.push("Nomor undangan notulensi belum bisa dibuat: " + er.message);
  }
  return {
    number,
    blocks: mc61Blocks({ ...o, number }),
    keteranganPrefix: number ? `No. Undangan: ${number}\n` : "",
  };
}
// Platform key (stored meeting record) -> label, same labels as the POST /api/meetings form (fragment 31).
var MC61_PLATFORM_LABELS = {
  zoom: "Zoom",
  meet: "Google Meet",
  wa: "WhatsApp Call",
  link: "Link lain",
  offline: "Offline / tatap muka",
};
