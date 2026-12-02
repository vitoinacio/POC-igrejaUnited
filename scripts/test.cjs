const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { test } = require("node:test");
const ts = require("typescript");

// Compile only the pure campus model so Node's test runner needs no additional dependency.
const output = path.resolve("tmp/architecture-tests");
fs.mkdirSync(output, { recursive: true });
const directory = "src/shared/campuses/model";
const program = ts.createProgram(
  ["campus-model.ts", "campus.data.ts", "campus.types.ts"].map(
    (file) => `${directory}/${file}`,
  ),
  {
    outDir: output,
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2023,
    strict: true,
    skipLibCheck: true,
    esModuleInterop: true,
  },
);
const diagnostics = ts.getPreEmitDiagnostics(program);
assert.equal(
  diagnostics.length,
  0,
  ts.formatDiagnosticsWithColorAndContext(diagnostics, {
    getCanonicalFileName: (file) => file,
    getCurrentDirectory: () => process.cwd(),
    getNewLine: () => "\n",
  }),
);
assert.equal(program.emit().emitSkipped, false);
const model = require(path.join(output, "campus-model.js"));
const { campuses } = require(path.join(output, "campus.data.js"));
const campus = model.findCampus(model.defaultCampusId);
const source = { status: "source-supplied", reference: "test fixture" };

test("the default campus is active and resolves by ID and slug", () => {
  assert.ok(campus?.active);
  for (const item of campuses.filter((item) => item.active)) {
    assert.equal(model.findCampus(item.id), item);
    assert.equal(model.findCampus(item.slug), item);
  }
  assert.equal(model.findCampus("unknown-campus"), undefined);
});
test("campus links preserve query parameters and fragments", () => {
  const href = model.campusHref("/eventos?tipo=weekly#agenda-local", campus, {
    perfil: "Jovens",
  });
  const url = new URL(href, "https://example.test");
  assert.equal(url.searchParams.get("campus"), campus.slug);
  assert.equal(url.searchParams.get("tipo"), "weekly");
  assert.equal(url.searchParams.get("perfil"), "Jovens");
  assert.equal(url.hash, "#agenda-local");
});
test("weekly gatherings exclude pending and unrelated records and keep Sunday first", () => {
  const rows = [
    {
      id: "thu",
      campusId: campus.id,
      weekday: 4,
      times: ["20h"],
      title: "Thursday",
      type: "weekly",
      source,
    },
    {
      id: "sun",
      campusId: campus.id,
      weekday: 0,
      times: ["18h"],
      title: "Sunday",
      type: "weekly",
      source,
    },
  ];
  const records = [
    ...rows,
    { ...rows[0], id: "pending", source: { ...source, status: "pending" } },
    { ...rows[0], id: "other", campusId: "other" },
  ];
  assert.deepEqual(
    model.getWeeklyGatherings(campus.id, records).map((row) => row.id),
    ["sun", "thu"],
  );
  assert.equal(records[0].id, "thu");
});
test("groups are filtered by published campus and category", () => {
  const base = {
    id: "young",
    campusId: campus.id,
    name: "Test group",
    category: "Jovens",
    source,
  };
  const records = [
    base,
    { ...base, id: "couples", category: "Casais" },
    { ...base, id: "other", campusId: "other" },
    { ...base, id: "pending", source: { ...source, status: "pending" } },
  ];
  assert.deepEqual(
    model.getCampusGroups(campus.id, "Jovens", records).map((row) => row.id),
    ["young"],
  );
  assert.equal(model.getCampusGroups(campus.id, "Todos", records).length, 2);
});
test("events reject missing, invalid, past and unpublished dates and sort future events", () => {
  const base = {
    id: "later",
    campusId: campus.id,
    title: "Test",
    description: "Fixture",
    type: "event",
    start: "2027-02-01T18:00:00-03:00",
    source,
  };
  const records = [
    base,
    { ...base, id: "first", start: "2027-01-01T18:00:00-03:00" },
    { ...base, id: "past", start: "2025-01-01" },
    { ...base, id: "invalid", start: "invalid" },
    { ...base, id: "missing", start: undefined },
    { ...base, id: "pending", source: { ...source, status: "pending" } },
  ];
  assert.deepEqual(
    model
      .getCampusEvents(campus, records, Date.parse("2026-12-02"))
      .map((row) => row.id),
    ["first", "later"],
  );
});
test("series exclude archives, pending records and other campuses", () => {
  const base = {
    id: "current",
    campusId: campus.id,
    title: "Test",
    summary: "Fixture",
    artwork: "/fixture.webp",
    artworkAlt: "Fixture",
    status: "current",
    source,
  };
  const records = [
    base,
    { ...base, id: "archive", status: "archive" },
    { ...base, id: "other", campusId: "other" },
    { ...base, id: "pending", source: { ...source, status: "pending" } },
  ];
  assert.deepEqual(
    model.getCampusSeries(campus.id, records).map((row) => row.id),
    ["current"],
  );
});
test("school offerings require the selected campus and a published source", () => {
  const base = {
    id: "school",
    campusId: campus.id,
    schoolId: "escola-united",
    description: "Fixture",
    source,
  };
  assert.deepEqual(
    model.getSchoolOfferings(campus.id, [
      base,
      { ...base, id: "pending", source: { ...source, status: "pending" } },
      { ...base, id: "other", campusId: "other" },
    ]),
    [base],
  );
});
test("unconfirmed addresses stay private and contacts are never invented", () => {
  assert.equal(
    model.publicAddress({ ...campus, addressPending: true }),
    undefined,
  );
  assert.equal(
    model.publicAddress({
      ...campus,
      addressPending: false,
      address: "Fixture",
    }),
    "Fixture",
  );
  assert.equal(
    model.campusContact({ ...campus, instagram: undefined }),
    undefined,
  );
  assert.equal(
    model.campusContact({ ...campus, instagram: "test-profile" }),
    "https://www.instagram.com/test-profile/",
  );
});
test("search normalizes accents and dates use the campus timezone", () => {
  assert.equal(model.normalizeSearch("  SÃO PAULO "), "sao paulo");
  assert.match(
    model.formatCampusDate("2026-12-02T01:00:00Z", {
      ...campus,
      timezone: "America/Sao_Paulo",
    }),
    /01\/12/,
  );
});
test("pages remain isolated and the route graph has no unreachable source or cycles", () => {
  assert.deepEqual(require("./check-architecture.cjs").issues, []);
});
