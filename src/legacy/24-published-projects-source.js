// MOD-02C — Published Projects read ports, KV adapters and orchestration (docs/MOD-02B-PUBLISHED-PROJECTS-CONTRACT.md).
// Standalone ES module: no imports; every dependency is passed in. The Worker build removes the "export" keywords
// (scripts/source-policy.mjs ES_MODULE_FRAGMENTS). Semantics are those of the legacy code they replace, unchanged:
// tolerant reads through the injected readJson (= M), no retries, no caching, no extra reads.

// ProjectCatalogReader over KV, identical to Fr(): one "projidx" read (default []), then one "proj:<id>" read per
// index entry, issued in parallel in index order; missing, malformed or unreadable rows are dropped; result in index
// order. A non-array index value rejects, as Fr() does (the caller's catch turns it into an empty list).
export function createKvProjectCatalog(readJson) {
  return {
    async listProjects() {
      const ids = await readJson("projidx", []);
      return (await Promise.all(ids.map((id) => readJson("proj:" + id, null)))).filter(Boolean);
    },
  };
}

// LandingCurationReader over KV, identical to the former mc26Proj read: one logical "lp_proj" read
// (default { items: [] }), then .items || []. A stored null rejects, as before.
export function createKvLandingCuration(readJson) {
  return {
    async listProjectOverrides() {
      return (await readJson("lp_proj", { items: [] })).items || [];
    },
  };
}

// Orchestration of the public project list: curation first, then the catalog (the legacy read order), then the WIB
// date from the injected clock (read after both reads, as before), then the injected projection.
export async function buildPublishedProjects({ catalog, curation, now, project }) {
  const overrides = await curation.listProjectOverrides();
  const projects = await catalog.listProjects();
  const todayWib = new Date(now() + 7 * 36e5).toISOString().slice(0, 10);
  return project(projects, overrides, todayWib);
}
