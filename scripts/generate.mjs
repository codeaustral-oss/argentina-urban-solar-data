#!/usr/bin/env node
/**
 * Deterministic open-data generator for argentina-urban-solar-data.
 *
 * Computes solar altitude angles, flat-ground shadow multipliers, and direct
 * North-facade sunlight hours for all 61 Argentine cities across all 24
 * jurisdictions (plus the v1.0.0 58-city backwards-compatible slice), CABA
 * Código Urbanístico (Ley 6.099 / Reforma Ley 6.776) reference units, and
 * Argentine m² homologados weighting factors.
 *
 * Run: `npm run generate` (or `node scripts/generate.mjs`)
 * License: MIT — CodeAustral / Argentina 3D (https://www.argentina3d.com/)
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ARGENTINA_24_JURISDICTIONS,
  ARGENTINA_58_CITIES,
  ARGENTINA_61_CITIES,
} from "../src/cities.mjs";
import {
  EQUINOX_DAY,
  SUMMER_SOLSTICE_DAY,
  WINTER_SOLSTICE_DAY,
  facadeSunHours,
  shadowPerMeter,
  solarPosition,
} from "../src/solar.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_DIR = resolve(__dirname, "../data");
const BASE_URL = "https://www.argentina3d.com";

const round1 = (n) => Math.round(n * 10) / 10;
const round2 = (n) => Math.round(n * 100) / 100;

function csvEscape(value) {
  if (value === null || value === undefined) return "";
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replaceAll('"', '""')}"`;
  }
  return str;
}

function toCsv(columns, rows) {
  const header = columns.map(csvEscape).join(",");
  const lines = rows.map((row) => columns.map((col) => csvEscape(row[col])).join(","));
  return `${[header, ...lines].join("\n")}\n`;
}

function buildSolarCitiesDataset(cityList, datasetId, titleLabel) {
  const columns = [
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

  const cities = cityList.map((city) => {
    const winterNoon = solarPosition(city.lat, WINTER_SOLSTICE_DAY, 12);
    const equinoxNoon = solarPosition(city.lat, EQUINOX_DAY, 12);
    const summerNoon = solarPosition(city.lat, SUMMER_SOLSTICE_DAY, 12);

    const winterShadow = shadowPerMeter(winterNoon.altitudeRad);
    const summerShadow = shadowPerMeter(summerNoon.altitudeRad);

    const northWinter = facadeSunHours(city.lat, WINTER_SOLSTICE_DAY, 0);
    const northSummer = facadeSunHours(city.lat, SUMMER_SOLSTICE_DAY, 0);

    return {
      slug: city.slug,
      name: city.name,
      province: city.province,
      region: city.region,
      lat: city.lat,
      lon: city.lon,
      winter_noon_deg: round1(winterNoon.altitudeDeg),
      winter_shadow_per_m: winterShadow !== null ? round2(winterShadow) : null,
      equinox_noon_deg: round1(equinoxNoon.altitudeDeg),
      summer_noon_deg: round1(summerNoon.altitudeDeg),
      summer_shadow_per_m: summerShadow !== null ? round2(summerShadow) : null,
      north_facade_winter_hours: northWinter.frontHours,
      north_facade_summer_hours: northSummer.frontHours,
      argentina3d_city_url: `${BASE_URL}/ciudades/${city.slug}`,
      calculator_url: `${BASE_URL}/calculadoras/asoleamiento-argentina#lat=${city.lat}&rumbo=0&altura=24`,
    };
  });

  const jsonPayload = {
    schema_version: "1.1.0",
    dataset: datasetId,
    title: titleLabel,
    license: "MIT",
    publisher: {
      name: "Argentina 3D",
      organization: "CodeAustral",
      author: "Gerardo Salazar",
      url: `${BASE_URL}/`,
      calculator_url: `${BASE_URL}/calculadoras/asoleamiento-argentina`,
      solar_calendar_2027_url: `${BASE_URL}/guias/salida-y-puesta-del-sol-argentina-2027`,
      cities_hub_url: `${BASE_URL}/ciudades`,
      documentation_url: `${BASE_URL}/documentacion`,
      changelog_url: `${BASE_URL}/cambios`,
      contact_url: `${BASE_URL}/contacto`,
    },
    methodology: {
      declination_model: "Cooper (1969): delta = 23.45 deg * sin(2*pi*(284 + dayOfYear)/365)",
      time_basis: "Local apparent solar time (solar noon = 12:00; Argentina official UTC-3 shifts clock noon ~45-95 min later depending on longitude)",
      reference_days: {
        winter_solstice: { day_of_year: WINTER_SOLSTICE_DAY, date_label: "June 21" },
        equinox: { day_of_year: EQUINOX_DAY, date_label: "March 21" },
        summer_solstice: { day_of_year: SUMMER_SOLSTICE_DAY, date_label: "December 21" },
      },
      shadow_formula: "shadow_per_m = 1 / tan(altitude_rad) on unobstructed flat ground (altitude_rad > 0.05)",
      facade_hours_integration: "15-minute (0.25 h) steps over 24 h; counts direct sunlight on a vertical North-facing facade (bearing 0 deg) with altitude > 0.05 rad and dot(sun, normal) > 0.08",
    },
    coverage: {
      cities_count: cities.length,
      jurisdictions_count: ARGENTINA_24_JURISDICTIONS.length,
      jurisdictions: ARGENTINA_24_JURISDICTIONS,
    },
    disclaimer:
      "Theoretical clear-sky astronomical geometry over unobstructed flat terrain. Does not model neighboring buildings, urban canyon masking, or topography. Verify every parcel and solar envelope with a licensed architect.",
    cities,
  };

  return {
    json: `${JSON.stringify(jsonPayload, null, 2)}\n`,
    csv: toCsv(columns, cities),
  };
}

function buildCabaCurDataset() {
  const columns = [
    "code",
    "name_es",
    "name_en",
    "max_height_m",
    "max_setback_floors",
    "suggested_ground_floor_m",
    "suggested_typical_floor_m",
    "estimated_body_floors",
    "estimated_total_floors",
    "min_buildable_band_m",
    "typical_urban_context",
    "calculator_url",
  ];

  const rawUnits = [
    {
      code: "CA",
      name_es: "Corredor Alto",
      name_en: "High Corridor",
      max_height_m: 38.0,
      max_setback_floors: 2,
      suggested_ground_floor_m: 3.6,
      suggested_typical_floor_m: 2.8,
      typical_urban_context: "Major avenues and high-density urban corridors",
    },
    {
      code: "CM",
      name_es: "Corredor Medio",
      name_en: "Medium Corridor",
      max_height_m: 31.2,
      max_setback_floors: 2,
      suggested_ground_floor_m: 3.4,
      suggested_typical_floor_m: 2.8,
      typical_urban_context: "Neighborhood avenues with mid-to-high scale residential buildings",
    },
    {
      code: "USAA",
      name_es: "Unidad de Sustentabilidad de Altura Alta",
      name_en: "High Height Sustainability Unit",
      max_height_m: 22.8,
      max_setback_floors: 2,
      suggested_ground_floor_m: 3.2,
      suggested_typical_floor_m: 2.8,
      typical_urban_context: "Consolidated urban fabric, typically 7-8 body floors plus setbacks",
    },
    {
      code: "USAM",
      name_es: "Unidad de Sustentabilidad de Altura Media",
      name_en: "Medium Height Sustainability Unit",
      max_height_m: 17.2,
      max_setback_floors: 1,
      suggested_ground_floor_m: 3.2,
      suggested_typical_floor_m: 2.8,
      typical_urban_context: "Mid-scale residential streets, typically 5-6 body floors plus 1 setback",
    },
    {
      code: "USAB2",
      name_es: "Unidad de Sustentabilidad de Altura Baja 2",
      name_en: "Low Height Sustainability Unit 2",
      max_height_m: 14.6,
      max_setback_floors: 1,
      suggested_ground_floor_m: 3.0,
      suggested_typical_floor_m: 2.8,
      typical_urban_context: "Low-to-mid residential fabric up to 14.6 m base height",
    },
    {
      code: "USAB1",
      name_es: "Unidad de Sustentabilidad de Altura Baja 1",
      name_en: "Low Height Sustainability Unit 1",
      max_height_m: 12.0,
      max_setback_floors: 0,
      suggested_ground_floor_m: 3.0,
      suggested_typical_floor_m: 2.8,
      typical_urban_context: "Low-density residential neighborhoods up to 12.0 m",
    },
    {
      code: "USAB0",
      name_es: "Unidad de Sustentabilidad de Altura Baja 0",
      name_en: "Low Height Sustainability Unit 0",
      max_height_m: 9.0,
      max_setback_floors: 0,
      suggested_ground_floor_m: 3.0,
      suggested_typical_floor_m: 2.8,
      typical_urban_context: "Low-rise houses and small residential complexes up to 9.0 m",
    },
  ];

  const units = rawUnits.map((u) => {
    const bodyFloors =
      1 + Math.floor((u.max_height_m - u.suggested_ground_floor_m) / u.suggested_typical_floor_m + 1e-6);
    return {
      ...u,
      estimated_body_floors: bodyFloors,
      estimated_total_floors: bodyFloors + u.max_setback_floors,
      min_buildable_band_m: 16,
      calculator_url: `${BASE_URL}/calculadoras/codigo-urbanistico-caba`,
    };
  });

  const jsonPayload = {
    schema_version: "1.0.0",
    dataset: "caba-cur-ley-6776-units",
    title: "CABA Código Urbanístico (Ley 6.099 & Reforma Ley 6.776) Reference Building Units & Ley 6.062 Plusvalía",
    jurisdiction: "Ciudad Autónoma de Buenos Aires, Argentina",
    license: "MIT",
    publisher: {
      name: "Argentina 3D",
      organization: "CodeAustral",
      url: `${BASE_URL}/`,
      calculator_url: `${BASE_URL}/calculadoras/codigo-urbanistico-caba`,
      glossary_url: `${BASE_URL}/glosario/usaa-usam-usab`,
    },
    legal_framework: {
      base_law: "Ley 6.099 (Código Urbanístico de la Ciudad Autónoma de Buenos Aires)",
      reform_law: "Ley 6.776 (Actualización / Reforma del Código Urbanístico de CABA)",
      plusvalia_law: "Ley 6.062 (Derecho para el Desarrollo Urbano y el Hábitat Sustentable)",
      banda_minima_edificable_m: 16,
      buildable_depth_formula: "profundidad_edificable = min(fondo_lote, max(16, LFI))",
      morphological_notes:
        "CABA replaced legacy FOT multipliers with fixed-height building envelopes (Unidades de Edificabilidad and Corredores), setback tops (retiros), Línea de Frente Interno (LFI), Línea Interna de Basamento (LIB), Espacio Libre de Manzana (ELM), and corner / neighboring-enrase rules.",
    },
    plusvalia_ley_6062: {
      law: "Ley 6.062 Art. 19 (CABA)",
      unit_of_account: "UVA (Unidad de Valor Adquisitivo)",
      a1_factor: 0.8,
      formula: "A = max(0, 0.80 * m2_cur - m2_codigo_anterior); plusvalia_uva = A * incidencia_uva_m2 * (alicuota_pct / 100)",
      notes:
        "Per Ley 6.062 Art. 19, additional buildable area is A = A1 - A2, where A1 = 80% of total requested floor area above parcel datum (cota de parcela) under the CUR and A2 = prior Código de Planeamiento Urbano (Ley 449) buildable capacity. Positive A is multiplied by parcel UVA/m² incidence and zonal rate (alícuota).",
    },
    official_verification_portal: "https://ciudad3d.buenosaires.gob.ar/",
    disclaimer:
      "ORIENTATIVE REFERENCE ONLY — NOT OFFICIAL ZONING ADVICE. Corner lots, heritage protection areas (APH), neighboring height matching (enrase), street widening, Capacidad Constructiva Adicional (CCA under Ley 6.776), and parcel-specific LFI/LIB lines can materially alter buildable area. Always verify every individual parcel with a licensed architect and the official Ciudad 3D GCBA parcel sheet (ciudad3d.buenosaires.gob.ar).",
    disclaimer_es:
      "SOLO REFERENCIA ORIENTATIVA — NO REEMPLAZA LA FICHA PARCELARIA OFICIAL. Lotes en esquina, Áreas de Protección Histórica (APH), enrases con linderos, afectaciones de ensanche, Capacidad Constructiva Adicional (CCA Ley 6.776) y trazas de LFI/LIB pueden modificar la edificabilidad real. Verificá siempre cada parcela con un arquitecto matriculado y la ficha oficial de Ciudad 3D (GCBA).",
    units,
  };

  return {
    json: `${JSON.stringify(jsonPayload, null, 2)}\n`,
    csv: toCsv(columns, units),
  };
}

function buildM2HomologadosDataset() {
  const payload = {
    schema_version: "1.0.0",
    dataset: "argentina-m2-homologados-factors",
    title: "Argentina Real-Estate Weighted Area (Metros Cuadrados Homologados) Standard Reference Factors",
    jurisdiction: "Argentina",
    license: "MIT",
    publisher: {
      name: "Argentina 3D",
      organization: "CodeAustral",
      url: `${BASE_URL}/`,
      calculator_url: `${BASE_URL}/calculadoras/metros-homologados`,
      glossary_url: `${BASE_URL}/glosario/metros-cuadrados-homologados`,
    },
    formula:
      "m2_homologados = cubierto * 1.00 + semicubierto * 0.50 + balcon * 0.33 + terraza_patio * 0.20",
    standard_factors: {
      cubierto: {
        factor: 1.0,
        percent: 100,
        label_es: "Superficie cubierta",
        label_en: "Enclosed indoor area",
        typical_range: [1.0, 1.0],
        notes: "Fully roofed and enclosed livable floor area; baseline 100% weight.",
      },
      semicubierto: {
        factor: 0.5,
        percent: 50,
        label_es: "Superficie semicubierta (galería, logia o balcón techado)",
        label_en: "Semi-covered area (roofed gallery or covered balcony)",
        typical_range: [0.45, 0.55],
        notes: "Roofed space open on at least one side.",
      },
      balcon: {
        factor: 0.33,
        percent: 33,
        label_es: "Balcón descubierto",
        label_en: "Uncovered balcony",
        typical_range: [0.25, 0.35],
        notes: "Uncovered projecting or recessed balcony.",
      },
      terraza_patio: {
        factor: 0.2,
        percent: 20,
        label_es: "Terraza o patio descubierto",
        label_en: "Uncovered terrace or patio",
        typical_range: [0.1, 0.25],
        notes: "Appraisers often reduce large terraces or ground-floor patios toward 10%–15%.",
      },
    },
    optional_complements: {
      baulera: {
        default_factor: 0.5,
        percent: 50,
        notes: "Only include when bundled in the asking price; set to 0 if priced separately.",
      },
      cochera: {
        default_factor: 0.5,
        percent: 50,
        notes: "Commonly valued as a separate unit in Argentina; include only when bundled into total price.",
      },
    },
    worked_example: {
      note: "Illustrative round numbers only (not a market price quote).",
      inputs_m2: {
        cubierto: 60,
        semicubierto: 8,
        balcon: 6,
        terraza_patio: 15,
      },
      total_real_m2: 89.0,
      homologated_m2: 68.98,
      illustrative_price_usd: 150000,
      usd_per_m2_cubierto: 2500.0,
      usd_per_m2_homologado: 2174.54,
      difference_pct: -13.02,
    },
    disclaimer:
      "Market valuation conventions in Argentina (referencing Tribunal de Tasaciones and real-estate broker boards) are non-statutory guidelines. A licensed appraiser or broker adjusts weights by building quality, floor, orientation, neighborhood, and usable outdoor layout.",
    disclaimer_es:
      "Estos coeficientes son referencias habituales de tasación en Argentina (como los criterios del Tribunal de Tasaciones y colegios de corredores) y no son obligatorios por ley. Un tasador o corredor matriculado ajusta cada porcentaje según calidad constructiva, ubicación y aprovechamiento real.",
  };

  return `${JSON.stringify(payload, null, 2)}\n`;
}

function main() {
  mkdirSync(DATA_DIR, { recursive: true });

  const solar61 = buildSolarCitiesDataset(
    ARGENTINA_61_CITIES,
    "argentina-solar-61-cities",
    "Argentina Urban Solar Altitude, Shadow Multipliers & North-Facade Sun Hours (61 Cities / 24 Jurisdictions)",
  );
  writeFileSync(resolve(DATA_DIR, "argentina-solar-61-cities.json"), solar61.json, "utf8");
  writeFileSync(resolve(DATA_DIR, "argentina-solar-61-cities.csv"), solar61.csv, "utf8");

  const solar58 = buildSolarCitiesDataset(
    ARGENTINA_58_CITIES,
    "argentina-solar-58-cities",
    "Argentina Urban Solar Altitude, Shadow Multipliers & North-Facade Sun Hours (58 Cities / 24 Jurisdictions — v1.0.0 compatible)",
  );
  writeFileSync(resolve(DATA_DIR, "argentina-solar-58-cities.json"), solar58.json, "utf8");
  writeFileSync(resolve(DATA_DIR, "argentina-solar-58-cities.csv"), solar58.csv, "utf8");

  const caba = buildCabaCurDataset();
  writeFileSync(resolve(DATA_DIR, "caba-cur-ley-6776-units.json"), caba.json, "utf8");
  writeFileSync(resolve(DATA_DIR, "caba-cur-ley-6776-units.csv"), caba.csv, "utf8");

  const m2 = buildM2HomologadosDataset();
  writeFileSync(resolve(DATA_DIR, "argentina-m2-homologados-factors.json"), m2, "utf8");

  console.log(
    `Generated datasets in ${DATA_DIR}: 61 cities (plus 58-city v1.0.0 mirror, ${ARGENTINA_24_JURISDICTIONS.length} jurisdictions), 7 CABA CUR units, m2 homologados factors.`,
  );
}

main();
