#!/usr/bin/env node
/**
 * Verification suite for argentina-urban-solar-data.
 *
 * Checks:
 *  1. Pure solar astronomy math (solarPosition, shadowPerMeter, facadeSunHours)
 *  2. All 58 Argentine cities & all 24 Argentine jurisdictions represented
 *  3. Finite angles, physically consistent seasonal ordering, and latitude gradients
 *  4. Exact JSON <-> CSV parity for both 58-city solar and CABA CUR datasets
 *  5. CABA Ley 6.776 reference heights, 16 m banda mínima, Ley 6.062 Plusvalía, and disclaimers
 *  6. Argentine m² homologados standard factors & worked example
 *  7. CAMARCO CAC formula documentation presence
 *  8. Zero leaked local paths or credentials across repo text files
 */

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { ARGENTINA_24_JURISDICTIONS } from "../src/cities.mjs";
import {
  EQUINOX_DAY,
  SUMMER_SOLSTICE_DAY,
  WINTER_SOLSTICE_DAY,
  facadeSunHours,
  shadowPerMeter,
  solarPosition,
} from "../src/solar.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const DATA_DIR = resolve(ROOT, "data");

/** Minimal RFC 4180 CSV parser (handles quoted cells and escaped double quotes). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(cell);
      cell = "";
    } else if (ch === "\n") {
      row.push(cell);
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
      cell = "";
    } else if (ch !== "\r") {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  const [headers, ...body] = rows;
  return {
    headers,
    records: body.map((cols) => Object.fromEntries(headers.map((h, idx) => [h, cols[idx]]))),
  };
}

let passed = 0;
function test(name, fn) {
  fn();
  passed++;
  console.log(`  PASS  ${name}`);
}

console.log("Running argentina-urban-solar-data verification suite...\n");

/* 1. Solar astronomy math */
test("solarPosition matches Buenos Aires solstice & equinox geometry", () => {
  const winter = solarPosition(-34.6037, WINTER_SOLSTICE_DAY, 12);
  const equinox = solarPosition(-34.6037, EQUINOX_DAY, 12);
  const summer = solarPosition(-34.6037, SUMMER_SOLSTICE_DAY, 12);

  assert.ok(Math.abs(winter.altitudeDeg - 31.95) < 0.15, `winter=${winter.altitudeDeg}`);
  assert.ok(Math.abs(equinox.altitudeDeg - 55.8) < 0.5, `equinox=${equinox.altitudeDeg}`);
  assert.ok(Math.abs(summer.altitudeDeg - 78.84) < 0.15, `summer=${summer.altitudeDeg}`);

  // At solar noon in Buenos Aires winter, the sun is due North (azimuth ~ 0 deg / 360 deg).
  const distFromNorth = Math.min(winter.azimuthDeg, 360 - winter.azimuthDeg);
  assert.ok(distFromNorth < 0.01, `expected due North azimuth, got ${winter.azimuthDeg}`);

  // Morning (09:00) is in the East-Northeast quadrant (0..90 deg); afternoon (15:00) is West-Northwest (270..360 deg).
  const morning = solarPosition(-34.6037, WINTER_SOLSTICE_DAY, 9);
  const afternoon = solarPosition(-34.6037, WINTER_SOLSTICE_DAY, 15);
  assert.ok(morning.azimuthDeg > 20 && morning.azimuthDeg < 90, `morning az=${morning.azimuthDeg}`);
  assert.ok(afternoon.azimuthDeg > 270 && afternoon.azimuthDeg < 340, `afternoon az=${afternoon.azimuthDeg}`);
});

test("shadowPerMeter handles 45 deg, grazing horizon, and negative altitudes", () => {
  assert.ok(Math.abs(shadowPerMeter(Math.PI / 4) - 1) < 1e-12);
  assert.equal(shadowPerMeter(0), null);
  assert.equal(shadowPerMeter(0.04), null);
  assert.equal(shadowPerMeter(-0.5), null);
  assert.equal(shadowPerMeter(Number.NaN), null);

  const baWinter = solarPosition(-34.6037, WINTER_SOLSTICE_DAY, 12);
  assert.ok(Math.abs(shadowPerMeter(baWinter.altitudeRad) - 1.60) < 0.02);
});

test("facadeSunHours honors North/South winter asymmetry and front/rear symmetry", () => {
  const northWinter = facadeSunHours(-34.6037, WINTER_SOLSTICE_DAY, 0);
  const southWinter = facadeSunHours(-34.6037, WINTER_SOLSTICE_DAY, 180);

  assert.ok(northWinter.frontHours >= 9 && northWinter.frontHours <= 10, `northWinter=${northWinter.frontHours}`);
  assert.equal(northWinter.rearHours, 0);
  assert.equal(southWinter.frontHours, 0);
  assert.equal(southWinter.rearHours, northWinter.frontHours);
  assert.ok(Math.abs(northWinter.peakAltitudeDeg - 31.95) < 0.1, `peak=${northWinter.peakAltitudeDeg}`);
});

/* 2. 61 Argentine cities (+ 58-city v1.0.0 mirror) & 24 jurisdictions */
const solar61Json = JSON.parse(readFileSync(resolve(DATA_DIR, "argentina-solar-61-cities.json"), "utf8"));
const solar61Csv = parseCsv(readFileSync(resolve(DATA_DIR, "argentina-solar-61-cities.csv"), "utf8"));
const solarJson = JSON.parse(readFileSync(resolve(DATA_DIR, "argentina-solar-58-cities.json"), "utf8"));
const solarCsv = parseCsv(readFileSync(resolve(DATA_DIR, "argentina-solar-58-cities.csv"), "utf8"));

const EXPECTED_SOLAR_COLS = [
  "slug",
  "name",
  "province",
  "region",
  "lat",
  "lon",
  "winter_noon_deg",
  "winter_shadow_per_m",
  "equinox_noon_deg",
  "summer_noon_deg",
  "summer_shadow_per_m",
  "north_facade_winter_hours",
  "north_facade_summer_hours",
  "argentina3d_city_url",
  "calculator_url",
];

test("argentina-solar-61-cities contains 61 unique cities and preserves 58-city v1.0.0 mirror", () => {
  assert.equal(solar61Json.cities.length, 61);
  assert.equal(solar61Json.coverage.cities_count, 61);
  assert.equal(solar61Csv.records.length, 61);
  assert.deepEqual(solar61Csv.headers, EXPECTED_SOLAR_COLS);
  assert.equal(new Set(solar61Json.cities.map((c) => c.slug)).size, 61, "Duplicate city slug in 61-city dataset");

  assert.equal(solarJson.cities.length, 58);
  assert.equal(solarJson.coverage.cities_count, 58);
  assert.equal(solarCsv.records.length, 58);
  assert.deepEqual(solarCsv.headers, EXPECTED_SOLAR_COLS);
  assert.equal(new Set(solarJson.cities.map((c) => c.slug)).size, 58, "Duplicate city slug detected");
});

test("argentina-solar-61-cities JSON and CSV have 100% row & field parity", () => {
  for (let i = 0; i < solar61Json.cities.length; i++) {
    const j = solar61Json.cities[i];
    const c = solar61Csv.records[i];
    for (const col of EXPECTED_SOLAR_COLS) {
      assert.equal(String(j[col]), c[col], `61-city CSV/JSON mismatch at row ${i} (${j.slug}), col ${col}`);
    }
  }
});

test("all 24 Argentine jurisdictions (23 provinces + CABA) are represented", () => {
  const found = new Set();
  for (const city of solarJson.cities) {
    for (const part of city.province.split(" y ")) {
      found.add(part.trim());
    }
  }
  assert.equal(ARGENTINA_24_JURISDICTIONS.length, 24);
  for (const jurisdiction of ARGENTINA_24_JURISDICTIONS) {
    assert.ok(found.has(jurisdiction), `Missing Argentine jurisdiction: ${jurisdiction}`);
  }
  assert.equal(found.size, 24, `Expected 24 jurisdictions, got ${found.size}: ${[...found].join(", ")}`);
});

test("all 58 cities have finite solar angles, shadows, sun hours & valid URLs", () => {
  for (const c of solarJson.cities) {
    assert.ok(Number.isFinite(c.lat) && c.lat <= -21 && c.lat >= -56, `${c.slug} lat=${c.lat}`);
    assert.ok(Number.isFinite(c.lon) && c.lon <= -53 && c.lon >= -74, `${c.slug} lon=${c.lon}`);
    assert.ok(Number.isFinite(c.winter_noon_deg) && c.winter_noon_deg > 10 && c.winter_noon_deg < 45);
    assert.ok(Number.isFinite(c.equinox_noon_deg) && c.equinox_noon_deg > c.winter_noon_deg);
    assert.ok(Number.isFinite(c.summer_noon_deg) && c.summer_noon_deg > c.equinox_noon_deg && c.summer_noon_deg <= 90);
    assert.ok(Number.isFinite(c.winter_shadow_per_m) && c.winter_shadow_per_m > 0.5 && c.winter_shadow_per_m < 6);
    assert.ok(Number.isFinite(c.summer_shadow_per_m) && c.summer_shadow_per_m >= 0 && c.summer_shadow_per_m < c.winter_shadow_per_m);
    assert.ok(Number.isFinite(c.north_facade_winter_hours) && c.north_facade_winter_hours >= 5 && c.north_facade_winter_hours <= 12);
    assert.ok(Number.isFinite(c.north_facade_summer_hours) && c.north_facade_summer_hours >= 0 && c.north_facade_summer_hours <= 16);
    assert.equal(c.argentina3d_city_url, `https://www.argentina3d.com/ciudades/${c.slug}`);
    assert.ok(c.calculator_url.startsWith("https://www.argentina3d.com/calculadoras/asoleamiento-argentina#lat="));
  }

  // North-to-South latitude gradient sanity: Jujuy -> Buenos Aires -> Ushuaia
  const bySlug = Object.fromEntries(solarJson.cities.map((c) => [c.slug, c]));
  assert.ok(bySlug.jujuy.winter_noon_deg > bySlug.caba.winter_noon_deg);
  assert.ok(bySlug.caba.winter_noon_deg > bySlug["ushuaia-el-calafate"].winter_noon_deg);
  assert.ok(bySlug.jujuy.winter_shadow_per_m < bySlug.caba.winter_shadow_per_m);
  assert.ok(bySlug.caba.winter_shadow_per_m < bySlug["ushuaia-el-calafate"].winter_shadow_per_m);
});

test("argentina-solar-58-cities JSON and CSV have 100% row & field parity", () => {
  for (let i = 0; i < solarJson.cities.length; i++) {
    const j = solarJson.cities[i];
    const c = solarCsv.records[i];
    for (const col of EXPECTED_SOLAR_COLS) {
      assert.equal(String(j[col]), c[col], `CSV/JSON mismatch at row ${i} (${j.slug}), col ${col}`);
    }
  }
});

/* 3. CABA CUR Ley 6.776 */
const cabaJson = JSON.parse(readFileSync(resolve(DATA_DIR, "caba-cur-ley-6776-units.json"), "utf8"));
const cabaCsv = parseCsv(readFileSync(resolve(DATA_DIR, "caba-cur-ley-6776-units.csv"), "utf8"));

test("CABA CUR Ley 6.776 units match official reference heights, banda mínima, Plusvalía & CSV parity", () => {
  const expectedHeights = {
    CA: 38.0,
    CM: 31.2,
    USAA: 22.8,
    USAM: 17.2,
    USAB2: 14.6,
    USAB1: 12.0,
    USAB0: 9.0,
  };

  assert.equal(cabaJson.units.length, 7);
  assert.equal(cabaCsv.records.length, 7);
  assert.equal(cabaJson.legal_framework.banda_minima_edificable_m, 16);
  assert.equal(cabaJson.plusvalia_ley_6062.a1_factor, 0.8);
  assert.match(cabaJson.plusvalia_ley_6062.formula, /0\.80 \* m2_cur - m2_codigo_anterior/);
  assert.match(cabaJson.disclaimer, /Ciudad 3D/i);
  assert.match(cabaJson.disclaimer, /architect/i);

  for (let i = 0; i < cabaJson.units.length; i++) {
    const u = cabaJson.units[i];
    const row = cabaCsv.records[i];
    assert.equal(u.max_height_m, expectedHeights[u.code], `Unexpected height for ${u.code}`);
    assert.equal(u.min_buildable_band_m, 16);
    for (const col of cabaCsv.headers) {
      assert.equal(String(u[col]), row[col], `CABA CSV/JSON mismatch at ${u.code}.${col}`);
    }
  }
});

/* 4. m² homologados & CAMARCO CAC */
test("argentina-m2-homologados-factors contains exact standard weights and worked example", () => {
  const m2 = JSON.parse(readFileSync(resolve(DATA_DIR, "argentina-m2-homologados-factors.json"), "utf8"));
  assert.equal(m2.standard_factors.cubierto.factor, 1.0);
  assert.equal(m2.standard_factors.semicubierto.factor, 0.5);
  assert.equal(m2.standard_factors.balcon.factor, 0.33);
  assert.equal(m2.standard_factors.terraza_patio.factor, 0.2);

  const ex = m2.worked_example.inputs_m2;
  const computed =
    ex.cubierto * m2.standard_factors.cubierto.factor +
    ex.semicubierto * m2.standard_factors.semicubierto.factor +
    ex.balcon * m2.standard_factors.balcon.factor +
    ex.terraza_patio * m2.standard_factors.terraza_patio.factor;
  assert.ok(Math.abs(computed - m2.worked_example.homologated_m2) < 1e-9);
});

test("camarco-cac-formula.md documents CAMARCO formula, disclaimer, and canonical link", () => {
  const md = readFileSync(resolve(DATA_DIR, "camarco-cac-formula.md"), "utf8");
  assert.match(md, /CAC_actual\s*\/\s*CAC_base/);
  assert.match(md, /https:\/\/www\.argentina3d\.com\/calculadoras\/cuotas-pozo-cac/);
  assert.match(md, /Disclaimer/i);
});

test("CITATION.cff exists with valid author, version, license, and canonical URLs", () => {
  const cff = readFileSync(resolve(ROOT, "CITATION.cff"), "utf8");
  assert.match(cff, /cff-version:\s*1\.2\.0/);
  assert.match(cff, /family-names:\s*Salazar/);
  assert.match(cff, /given-names:\s*Gerardo/);
  assert.match(cff, /https:\/\/www\.argentina3d\.com\//);
  assert.match(cff, /salida-y-puesta-del-sol-argentina-2027/);
});

/* 5. Security / leak hygiene */
test("no internal local paths or secrets appear in published files", () => {
  const filesToScan = [
    "README.md",
    "CITATION.cff",
    "package.json",
    "src/solar.mjs",
    "src/cities.mjs",
    "scripts/generate.mjs",
    "data/argentina-solar-61-cities.json",
    "data/argentina-solar-61-cities.csv",
    "data/argentina-solar-58-cities.json",
    "data/argentina-solar-58-cities.csv",
    "data/caba-cur-ley-6776-units.json",
    "data/caba-cur-ley-6776-units.csv",
    "data/argentina-m2-homologados-factors.json",
    "data/camarco-cac-formula.md",
  ];
  for (const rel of filesToScan) {
    const content = readFileSync(resolve(ROOT, rel), "utf8");
    assert.ok(!content.includes("/Users/"), `Local path leaked in ${rel}`);
    assert.ok(!/gho_[A-Za-z0-9]+/.test(content), `Token leaked in ${rel}`);
  }
});

console.log(`\nAll ${passed} verification checks passed.`);
