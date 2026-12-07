// T7B.2 Phase 2 — deterministic synthetic fixtures for the local development runtime (LOCAL ONLY).
//
// Everything here is fictional: @example.test addresses (RFC 2606 reserved domain), invented names, invented ids.
// No production record, identity, address, project or document is copied. The KV formats are the ones the existing
// offline suites already use (alat-uji/mcfitur33/fixtures.mjs, alat-uji/mcfitur34/lib.mjs), which are reused here.
import * as F33 from "../mcfitur33/fixtures.mjs";

export const SEED_MARKER_KEY = "local_dev_seed"; // local-only marker; the application never reads it
export const SEED_VERSION = "t7b2-phase2/1";

// Five test identities. `inAccessList` = row in the mock Notion access list (the application looks users up there).
const ketua = F33.user(1), anggota = F33.user(2), luar = F33.user(3);
export const IDENTITIES = Object.freeze([
  { id: "admin", label: "Koordinator (admin)", desc: "Bisa melihat semua menu dan semua proyek.", ...F33.KOOR, inAccessList: true },
  { id: "ketua", label: "Ketua proyek", desc: "Ketua di Proyek Uji. Bisa mengelola tugas dan forum proyek.", ...ketua, name: "Ketua Proyek Uji", inAccessList: true },
  { id: "anggota", label: "Anggota proyek", desc: "Anggota biasa di Proyek Uji.", ...anggota, name: "Anggota Proyek Uji", inAccessList: true },
  { id: "luar", label: "Relawan bukan anggota", desc: "Terdaftar, tetapi bukan anggota Proyek Uji (harus ditolak di proyek).", ...luar, name: "Relawan Luar Uji", inAccessList: true },
  { id: "tamu", label: "Tamu belum terdaftar", desc: "Tidak ada di daftar akses (login harus ditolak).", email: "tamu1@example.test", name: "Tamu Uji", level: "", divisi: "", inAccessList: false },
]);
export const identity = (id) => IDENTITIES.find((x) => x.id === id) || null;
export const accessListPeople = () => IDENTITIES.filter((x) => x.inAccessList).map(({ email, name, level, divisi }) => ({ email, name, level, divisi }));

// Projects (format of F33.project(): members/tasks/chat inside proj:<id>).
export const PID = F33.PID; // "pjuji0000001"
export const PID2 = "pjuji0000002";
function projects() {
  const k = identity("ketua"), a = identity("anggota");
  const p1 = F33.project([k, a], {
    name: "Proyek Uji Kajian Muamalah",
    tasks: [
      { id: "t0001", title: "Menyusun kerangka materi kajian", phase: "Persiapan", status: "Belum mulai", assignee: a.email, assignees: [a.email], created: "2026-11-01T00:00:00Z", by: k.name },
      { id: "t0002", title: "Menghubungi pemateri (fiktif)", phase: "Persiapan", status: "Sedang dikerjakan", assignee: k.email, assignees: [k.email], created: "2026-11-02T00:00:00Z", by: k.name },
      { id: "t0003", title: "Desain poster acara", phase: "Persiapan", status: "Review", assignee: a.email, assignees: [a.email], created: "2026-11-03T00:00:00Z", by: k.name },
      { id: "t0004", title: "Membuat formulir pendaftaran", phase: "Persiapan", status: "Selesai", assignee: k.email, assignees: [k.email, a.email], created: "2026-11-04T00:00:00Z", by: k.name },
    ],
  });
  const p2 = { ...F33.project([identity("admin")], { name: "Proyek Uji Kedua (khusus koordinator)" }), id: PID2 };
  return [p1, p2];
}
// Forum posts are created through the application's own API at seed time (original formats and side effects).
export const FORUM_POSTS = Object.freeze([
  { as: "ketua", pid: PID, text: "Assalamu'alaikum, ini forum Proyek Uji. Silakan cek tugas masing-masing." },
  { as: "anggota", pid: PID, text: "Siap, kerangka materi sedang saya susun." },
]);

const notif = (id, t, title, body, link, read) => ({ id, t, kind: "info", title, body, link, read });

// KV entries written once into an empty local store. Values: objects are stored as JSON, strings as-is (same rule as
// F33.createKV). google_refresh_token makes the application's Google paths talk to the (mock) Google API.
export function kvSeed() {
  const [p1, p2] = projects();
  const seed = {
    projidx: [p1.id, p2.id],
    ["proj:" + p1.id]: p1,
    ["proj:" + p2.id]: p2,
    google_refresh_token: "local-dev-refresh-token",
    google_account: { email: "akun-komunitas@example.test", name: "Akun Komunitas Uji", at: "2026-11-01T00:00:00.000Z", by: F33.KOOR.email, scope: "" },
  };
  for (const x of IDENTITIES.filter((i) => i.inAccessList)) {
    seed["notif:" + x.email] = [
      notif("n-" + x.id + "-1", "2026-12-06T02:00:00.000Z", "Selamat datang di lingkungan lokal", "Ini notifikasi contoh yang belum dibaca.", "#/", false),
      notif("n-" + x.id + "-2", "2026-12-05T02:00:00.000Z", "Notifikasi lama", "Ini notifikasi contoh yang sudah dibaca.", "#/", true),
    ];
  }
  seed[SEED_MARKER_KEY] = { version: SEED_VERSION, note: "synthetic local development data (T7B.2)" };
  return seed;
}

// Mock Google / Zoom resources (served by mocks.mjs).
export const CALENDAR = Object.freeze({
  id: "local-dev-calendar",
  events: [
    { id: "ev-local-1", summary: "Rapat koordinasi (fiktif)", start: { dateTime: "2026-12-10T13:00:00+07:00" }, end: { dateTime: "2026-12-10T14:00:00+07:00" }, location: "Daring" },
    { id: "ev-local-2", summary: "Kajian pekanan (fiktif)", start: { dateTime: "2026-12-12T19:30:00+07:00" }, end: { dateTime: "2026-12-12T21:00:00+07:00" }, location: "Masjid Uji" },
  ],
});
export const DRIVE_FILES = Object.freeze([
  { id: "drv-local-folder", name: "Folder Uji", mimeType: "application/vnd.google-apps.folder" },
  { id: "drv-local-doc", name: "Notulen rapat (fiktif)", mimeType: "application/vnd.google-apps.document" },
  { id: "drv-local-pdf", name: "Materi kajian (fiktif).pdf", mimeType: "application/pdf", size: "2048" },
]);
export const ZOOM_MEETINGS = Object.freeze([
  { id: 91000000001, topic: "Rapat Proyek Uji (fiktif)", start_time: "2026-12-10T06:00:00Z", duration: 60, type: 2 },
]);
