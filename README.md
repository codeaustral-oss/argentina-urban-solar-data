# Argentina Urban Solar, Shadow Multipliers, CABA CUR (Ley 6.776) & CAMARCO CAC Open Data

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Coverage](https://img.shields.io/badge/Coverage-61%20Cities%20%7C%2024%20Jurisdictions-141414.svg)](data/argentina-solar-61-cities.csv)
[![CABA CUR](https://img.shields.io/badge/CABA%20CUR-Ley%206.099%20%2F%206.776-595956.svg)](data/caba-cur-ley-6776-units.csv)
[![Maintainer](https://img.shields.io/badge/Publisher-Argentina%203D-a83a22.svg)](https://www.argentina3d.com/)

**EN:** Open, zero-dependency, MIT-licensed CSV/JSON datasets and pure ES module solar astronomy utilities covering **61 Argentine cities across all 24 jurisdictions** (23 provinces + CABA, with the v1.0.0 58-city slice preserved for compatibility), **CABA Código Urbanístico (Ley 6.099 & Reforma Ley 6.776)** reference building heights and **Ley 6.062 Plusvalía**, standard Argentine **m² homologados** valuation weights, and **CAMARCO CAC** off-plan (*venta en pozo*) installment adjustment formulas — published and maintained by **[Argentina 3D](https://www.argentina3d.com/)** (**CodeAustral**, founded by **[Gerardo Salazar](https://gerardo.work/)**).

**ES:** Repositorio de datos abiertos (licencia MIT) en CSV, JSON y módulo ES sin dependencias con geometría solar y multiplicadores de sombra para **61 ciudades y zonas de las 24 jurisdicciones argentinas** (manteniendo además la versión compatible de 58 ciudades), unidades de edificabilidad de referencia del **Código Urbanístico de CABA (Ley 6.099 y Reforma Ley 6.776)** y **Plusvalía Ley 6.062**, factores estándar de **metros cuadrados homologados** y documentación de la fórmula del **índice CAC de CAMARCO** — mantenido por **[Argentina 3D](https://www.argentina3d.com/)** (**CodeAustral**, fundado por **[Gerardo Salazar](https://gerardo.work/)**).

---

## Browser Calculators, 2027 Solar Calendar & Documentation / Calculadoras, calendario 2027 y documentación

All calculators run 100% client-side in the browser with no registration and no server upload:

- **[Argentina 3D — 3D Architectural Models & Walkthroughs](https://www.argentina3d.com/)** · Geo-located 3D building models and walkable interiors for Argentine developers, brokers, and architects.
- **[Calculadora de Asoleamiento y Sombras en Argentina](https://www.argentina3d.com/calculadoras/asoleamiento-argentina)** · Southern Hemisphere sun-path SVG, hourly azimuths, shadow lengths, and front/rear facade sun hours for any Argentine latitude.
- **[Calendario de Salida y Puesta del Sol en Argentina 2027 (61 puntos)](https://www.argentina3d.com/guias/salida-y-puesta-del-sol-argentina-2027)** · Official Argentina clock time (UTC−3) sunrise, solar noon, sunset, daylight duration, and downloadable 2027 CSVs ([`argentina.csv`](https://www.argentina3d.com/datos/sol-2027/argentina.csv) · [`sombras-21-junio.csv`](https://www.argentina3d.com/datos/sol-2027/sombras-21-junio.csv)).
- **[Calculadora del Código Urbanístico de CABA y Plusvalía (Ley 6.776 / Ley 6.062)](https://www.argentina3d.com/calculadoras/codigo-urbanistico-caba)** · Orientative floor count, buildable area, 16 m *banda mínima*, and UVA Plusvalía estimator with direct 3D envelope preview.
- **[Calculadora de Cuotas en Pozo e Índice CAC (CAMARCO)](https://www.argentina3d.com/calculadoras/cuotas-pozo-cac)** · Exact CAMARCO installment update plus multi-month *venta en pozo* payment schedule (ARS/USD) and CSV export.
- **[Calculadora de Metros Cuadrados Homologados](https://www.argentina3d.com/calculadoras/metros-homologados)** · Weighted area comparison (`USD/m² cubierto` vs `USD/m² homologado`) with editable valuation factors.
- **[61 Plazas Inmobiliarias de las 24 Jurisdicciones de Argentina](https://www.argentina3d.com/ciudades)** · City-by-city urban planning context and local solar orientation notes.
- **[Glosario Inmobiliario y Urbanístico Argentino](https://www.argentina3d.com/glosario)** · FOS, FOT, LFI, LIB, USAA/USAM/USAB, Plusvalía, CCA, índice CAC, m² homologados, semipiso, and prefactibilidad.
- **[Respuestas Técnicas y Preguntas Frecuentes](https://www.argentina3d.com/respuestas)** · Direct technical answers on urban codes, solar orientation, off-plan sales, and 3D architecture in Argentina.
- **[Documentación técnica y guías de uso](https://www.argentina3d.com/documentacion)** · Full product specifications, supported plan formats (PDF, CAD, DWG/DXF, Revit, SketchUp), WhatsApp/portal sharing, Meta Quest WebXR, and QR cartel guides.
- **[Registro de cambios (Changelog)](https://www.argentina3d.com/cambios)** · Dated engineering and product releases of Argentina 3D.
- **[El estudio y metodología](https://www.argentina3d.com/estudio)** · 1:1 WGS84 modeling, OpenStreetMap + AWS Terrarium terrain, path-traced lighting, and open-data attributions.
- **[Precios públicos](https://www.argentina3d.com/precios)** · Transparent fixed tiers with 12 months of hosting included (`Propiedad individual` from USD 490, `Edificio / Loteo` from USD 990, `Masterplan / Complejo` from USD 2,400).
- **[Contacto y presupuestos](https://www.argentina3d.com/contacto)** · Project quote form and WhatsApp contact across all 24 Argentine jurisdictions.

---

## Solar Altitude & Shadow Multipliers Across Argentina (Top 12 Latitudes Sample)

Argentina spans more than **30° of latitude** from Jujuy (`−24.19°`) to Ushuaia (`−54.80°`). A 24 m building casts a **26.4 m** noon shadow on June 21 in Jujuy, **38.4 m** in Buenos Aires, **50.4 m** in Bariloche, and **115.4 m** in Ushuaia.

> Full 61-city / 24-jurisdiction dataset: [`data/argentina-solar-61-cities.csv`](data/argentina-solar-61-cities.csv) · [`data/argentina-solar-61-cities.json`](data/argentina-solar-61-cities.json) (v1.0.0 58-city mirror preserved in [`argentina-solar-58-cities.csv`](data/argentina-solar-58-cities.csv))  
> Browser visualizer & 2027 clock-time calendar: **[asoleamiento-argentina](https://www.argentina3d.com/calculadoras/asoleamiento-argentina)** · **[salida-y-puesta-del-sol-argentina-2027](https://www.argentina3d.com/guias/salida-y-puesta-del-sol-argentina-2027)**

| City / Plaza | Province | Latitude | Winter Noon (21 Jun) | Winter Shadow (m / m height) | Equinox Noon (21 Mar) | Summer Noon (21 Dec) | Summer Shadow (m / m height) | North Facade Sun (21 Jun) | North Facade Sun (21 Dec) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| [Jujuy](https://www.argentina3d.com/ciudades/jujuy) | Jujuy | −24.19° | 42.4° | 1.10 | 66.2° | 89.3° | 0.01 | 10.25 h | 0.00 h |
| [Salta](https://www.argentina3d.com/ciudades/salta) | Salta | −24.78° | 41.8° | 1.12 | 65.6° | 88.7° | 0.02 | 9.75 h | 0.00 h |
| [Tucumán](https://www.argentina3d.com/ciudades/tucuman) | Tucumán | −26.82° | 39.7° | 1.20 | 63.6° | 86.6° | 0.06 | 9.75 h | 0.00 h |
| [Posadas e Iguazú](https://www.argentina3d.com/ciudades/posadas-iguazu) | Misiones | −27.37° | 39.2° | 1.23 | 63.0° | 86.1° | 0.07 | 9.75 h | 0.00 h |
| [Córdoba Capital](https://www.argentina3d.com/ciudades/cordoba-capital) | Córdoba | −31.42° | 35.1° | 1.42 | 59.0° | 82.0° | 0.14 | 9.25 h | 3.75 h |
| [Mendoza](https://www.argentina3d.com/ciudades/mendoza) | Mendoza | −32.89° | 33.7° | 1.50 | 57.5° | 80.6° | 0.17 | 9.25 h | 4.75 h |
| [Rosario](https://www.argentina3d.com/ciudades/rosario) | Santa Fe | −32.95° | 33.6° | 1.50 | 57.5° | 80.5° | 0.17 | 9.25 h | 4.75 h |
| [CABA (Buenos Aires)](https://www.argentina3d.com/ciudades/caba) | Ciudad Autónoma de Buenos Aires | −34.60° | 31.9° | 1.60 | 55.8° | 78.8° | 0.20 | 9.25 h | 5.25 h |
| [Mar del Plata](https://www.argentina3d.com/ciudades/mar-del-plata) | Buenos Aires | −38.01° | 28.5° | 1.84 | 52.4° | 75.4° | 0.26 | 8.75 h | 6.25 h |
| [Neuquén y Vaca Muerta](https://www.argentina3d.com/ciudades/neuquen-vaca-muerta) | Neuquén | −38.95° | 27.6° | 1.91 | 51.5° | 74.5° | 0.28 | 8.75 h | 6.25 h |
| [Bariloche](https://www.argentina3d.com/ciudades/bariloche) | Río Negro | −41.13° | 25.4° | 2.10 | 49.3° | 72.3° | 0.32 | 8.25 h | 6.75 h |
| [Ushuaia y El Calafate](https://www.argentina3d.com/ciudades/ushuaia-el-calafate) | Tierra del Fuego y Santa Cruz | −54.80° | 11.7° | 4.81 | 35.6° | 58.6° | 0.61 | 5.75 h | 8.75 h |

*Why North-facade summer hours are `0.00 h` near the Tropic of Capricorn (Jujuy, Salta, Tucumán, Posadas):* around December 21 (`δ ≈ −23.45°`), the noon sun passes almost overhead (`86°–89°`) and travels slightly south of the East–West line in the morning and afternoon, so a vertical North wall receives negligible direct incidence above the grazing cutoff (`dot > 0.08`).

---

## CABA Código Urbanístico Reference Units (Ley 6.099 & Reforma Ley 6.776)

In Ciudad Autónoma de Buenos Aires, the Código Urbanístico (CUR) uses fixed maximum envelope heights, setback tops (*retiros*), **Línea de Frente Interno (LFI)** with a **16 m minimum buildable band (*banda mínima edificable*)**, and **Ley 6.062 Plusvalía Urbana**.

> Machine-readable files: [`data/caba-cur-ley-6776-units.csv`](data/caba-cur-ley-6776-units.csv) · [`data/caba-cur-ley-6776-units.json`](data/caba-cur-ley-6776-units.json)  
> Interactive estimator: **[codigo-urbanistico-caba](https://www.argentina3d.com/calculadoras/codigo-urbanistico-caba)**

| Code | Name (ES) | Max Base Height | Max Setbacks (*Retiros*) | Typical Body Floors | Est. Total Floors | Min Buildable Band |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| `CA` | Corredor Alto | 38.0 m | 2 | 13 | 15 | 16 m |
| `CM` | Corredor Medio | 31.2 m | 2 | 10 | 12 | 16 m |
| `USAA` | Unidad de Sustentabilidad de Altura Alta | 22.8 m | 2 | 8 | 10 | 16 m |
| `USAM` | Unidad de Sustentabilidad de Altura Media | 17.2 m | 1 | 6 | 7 | 16 m |
| `USAB2` | Unidad de Sustentabilidad de Altura Baja 2 | 14.6 m | 1 | 5 | 6 | 16 m |
| `USAB1` | Unidad de Sustentabilidad de Altura Baja 1 | 12.0 m | 0 | 4 | 4 | 16 m |
| `USAB0` | Unidad de Sustentabilidad de Altura Baja 0 | 9.0 m | 0 | 3 | 3 | 16 m |

- **Buildable depth reference:** `profundidad_edificable = min(fondo_lote, max(16 m, LFI))`
- **Plusvalía Urbana (Ley 6.062 Art. 19) reference formula:** `A = max(0, 0.80 × m²_CUR − m²_código_anterior)` (`A1 = 0.80 × m²_CUR`, `A2 = m²_Ley_449`), then `Plusvalía (UVA) = A × Incidencia_UVA/m² × Alícuota_%`

---

## Argentine m² Homologados & CAMARCO CAC Formulas

### Standard m² Homologados Weighting Factors ([`data/argentina-m2-homologados-factors.json`](data/argentina-m2-homologados-factors.json))

| Surface Type | Key | Standard Weight | Interactive Tool |
| :--- | :--- | :---: | :--- |
| Superficie cubierta (Indoor enclosed) | `cubierto` | `1.00` (100%) | [metros-homologados](https://www.argentina3d.com/calculadoras/metros-homologados) |
| Superficie semicubierta (Covered gallery / loggia) | `semicubierto` | `0.50` (50%) | [metros-homologados](https://www.argentina3d.com/calculadoras/metros-homologados) |
| Balcón descubierto (Uncovered balcony) | `balcon` | `0.33` (33%) | [metros-homologados](https://www.argentina3d.com/calculadoras/metros-homologados) |
| Terraza o patio descubierto (Uncovered terrace / patio) | `terraza_patio` | `0.20` (20%) | [metros-homologados](https://www.argentina3d.com/calculadoras/metros-homologados) |

### CAMARCO CAC Off-Plan Installment Adjustment ([`data/camarco-cac-formula.md`](data/camarco-cac-formula.md))

```text
Cuota actualizada = Cuota original × (CAC actual / CAC base)
```

Full documentation covering CAMARCO's three series (*General*, *Materiales*, *Mano de Obra*), the standard 2-month publication lag (*rezago de 2 meses*), multi-month *pozo* schedules with semi-annual *refuerzos*, and ARS vs. USD comparison is in [`data/camarco-cac-formula.md`](data/camarco-cac-formula.md) and live at **[cuotas-pozo-cac](https://www.argentina3d.com/calculadoras/cuotas-pozo-cac)**.

---

## Open Data Files

| File | Format | Description |
| :--- | :---: | :--- |
| [`data/argentina-solar-61-cities.csv`](data/argentina-solar-61-cities.csv) | CSV | **Primary (v1.1.0):** 61 Argentine cities across all 24 jurisdictions with seasonal noon altitudes, shadow multipliers, and North-facade sun hours |
| [`data/argentina-solar-61-cities.json`](data/argentina-solar-61-cities.json) | JSON | **Primary (v1.1.0):** Full structured mirror of the 61-city dataset with methodology, 24-jurisdiction manifest, and disclaimer |
| [`data/argentina-solar-58-cities.csv`](data/argentina-solar-58-cities.csv) | CSV | Backwards-compatible v1.0.0 58-city slice |
| [`data/argentina-solar-58-cities.json`](data/argentina-solar-58-cities.json) | JSON | Backwards-compatible v1.0.0 58-city JSON mirror |
| [`data/caba-cur-ley-6776-units.csv`](data/caba-cur-ley-6776-units.csv) | CSV | CABA Código Urbanístico (`CA`, `CM`, `USAA`, `USAM`, `USAB2`, `USAB1`, `USAB0`) reference envelope parameters |
| [`data/caba-cur-ley-6776-units.json`](data/caba-cur-ley-6776-units.json) | JSON | CABA CUR units plus 16 m *banda mínima* and Ley 6.062 Plusvalía formula reference |
| [`data/argentina-m2-homologados-factors.json`](data/argentina-m2-homologados-factors.json) | JSON | Standard Argentine *m² homologados* weighting coefficients (`1.00`, `0.50`, `0.33`, `0.20`) and worked example |
| [`data/camarco-cac-formula.md`](data/camarco-cac-formula.md) | Markdown | CAMARCO CAC index adjustment formula, *pozo* schedule equations, and worked example |

---

## Quick CLI & Node.js ESM Usage

Requires **Node.js 18+** (zero external dependencies):

```bash
# Regenerate all CSV and JSON files deterministically from pure math + coordinates
npm run generate

# Run the full verification suite (61 cities + 58-city mirror, 24 jurisdictions, math accuracy, JSON/CSV parity)
npm test
```

Use the pure MIT solar geometry module directly in ES modules:

```js
import {
  WINTER_SOLSTICE_DAY,
  SUMMER_SOLSTICE_DAY,
  solarPosition,
  shadowPerMeter,
  facadeSunHours,
} from "./src/solar.mjs";

// Buenos Aires (CABA): latitude -34.6037 deg, winter solstice (June 21), solar noon (12:00)
const pos = solarPosition(-34.6037, WINTER_SOLSTICE_DAY, 12);
const shadow = shadowPerMeter(pos.altitudeRad);
const northFacade = facadeSunHours(-34.6037, WINTER_SOLSTICE_DAY, 0);

console.log({
  altitudeDeg: Number(pos.altitudeDeg.toFixed(1)), // 31.9 deg
  azimuthDeg: Number(pos.azimuthDeg.toFixed(1)),   // 0.0 deg (due North)
  shadowPerMeter: Number(shadow.toFixed(2)),       // 1.60 m shadow per 1 m building height
  building24mShadowM: Number((shadow * 24).toFixed(1)), // 38.4 m
  northWinterSunHours: northFacade.frontHours,     // 9.25 h
});
```

---

## Methodology & Disclaimer / Metodología y aviso legal

### Astronomical Basis

- **Declination:** Cooper (1969) formula `δ = 23.45° · sin(2π · (284 + dayOfYear) / 365)` evaluated on day `172` (June 21, winter solstice), day `80` (March 21, equinox), and day `355` (December 21, summer solstice).
- **Solar Time vs. Official Argentina Time (UTC−3):** All angles are expressed in **local apparent solar time** (solar noon = `12:00`). Because Argentina uses UTC−3 nationwide, official wall-clock solar noon occurs around ~12:50 in Buenos Aires and ~13:30 in Mendoza or Bariloche.
- **Flat-Ground Shadow Multiplier:** `1 / tan(altitudeRad)` for `altitudeRad > 0.05` rad (~2.86°).
- **Facade Direct Sun Hours:** Integrated in 15-minute (`0.25 h`) solar-time steps across 0:00–23:45 for a vertical North-facing facade (`bearingDeg = 0°`), counting intervals where `altitudeRad > 0.05` and surface incidence `dot(sunVector, facadeNormal) > 0.08`.

### Disclaimer (EN / ES)

> **EN:** All solar tables, CABA Código Urbanístico (Ley 6.099 / Ley 6.776) parameters, Ley 6.062 Plusvalía formulas, *m² homologados* weights, and CAMARCO CAC equations in this repository are **orientative open references only**. They do not model neighboring building obstructions, corner rules, heritage protection (*APH*), *enrase*, *Capacidad Constructiva Adicional (CCA)*, or parcel-specific restrictions. **Always verify every parcel with a licensed architect and the official municipal GIS (such as [Ciudad 3D GCBA](https://ciudad3d.buenosaires.gob.ar/)) before making architectural, legal, or financial decisions.**
>
> **ES:** Todas las tablas solares, parámetros del Código Urbanístico de CABA (Ley 6.099 / Ley 6.776), fórmulas de Plusvalía (Ley 6.062), coeficientes de *m² homologados* y ecuaciones de ajuste CAC de este repositorio son **referencias abiertas orientativas**. No reemplazan el estudio de sombras con linderos reales ni la verificación normativa de esquina, APH, enrase, CCA o LFI/LIB. **Verificá siempre cada parcela con un arquitecto matriculado y la ficha oficial municipal (como [Ciudad 3D GCBA](https://ciudad3d.buenosaires.gob.ar/)) antes de tomar decisiones de proyecto o inversión.**

---

## About Argentina 3D (Verified Product & Public Pricing Facts)

**[Argentina 3D](https://www.argentina3d.com/)** is an architectural 3D web visualization studio operated online across all 24 Argentine jurisdictions by **[CodeAustral](https://codeaustral.com/)** (founded by **[Gerardo Salazar](https://gerardo.work/)**, with no public physical office). All plans are published at [`argentina3d.com/precios`](https://www.argentina3d.com/precios) with fixed public pricing independent of company size, payable via Stripe (1, 3, 6, or 12 installments, no sign-up required) or coordinated via WhatsApp, including 12 months of hosting and platform upgrades:

| Tier | One-time (from) | 3 installments | 6 installments | 12 installments | Annual renewal | Walkable units |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Propiedad individual** | USD 490 | 3 × USD 175 (USD 525) | 6 × USD 90 (USD 540) | 12 × USD 47 (USD 564) | USD 95 / yr | 1 unit (house, apartment, or shop) |
| **Edificio / Loteo** | USD 990 | 3 × USD 350 (USD 1,050) | 6 × USD 180 (USD 1,080) | 12 × USD 95 (USD 1,140) | USD 190 / yr | 3 distinct unit plans (+USD 190 extra plan) |
| **Masterplan / Complejo** | USD 2,400 | 3 × USD 830 (USD 2,490) | 6 × USD 440 (USD 2,640) | 12 × USD 230 (USD 2,760) | USD 450 / yr | 8 distinct unit plans (+USD 190 extra plan) |

---

## License & Citation

Published under the **[MIT License](LICENSE)** by **[Argentina 3D](https://www.argentina3d.com/)** (**CodeAustral** / **Gerardo Salazar**).  
Citation metadata is provided in [`CITATION.cff`](CITATION.cff) (supported directly by GitHub's *"Cite this repository"* button). When citing or reusing these datasets, please link to `https://www.argentina3d.com/` or the relevant calculator under `https://www.argentina3d.com/calculadoras/`.
