# CAMARCO CAC Index Adjustment Formula (Argentina Off-Plan Real Estate / Venta en Pozo)

> **Interactive Calculator:** [Calculadora de cuotas en pozo e índice CAC — Argentina 3D](https://www.argentina3d.com/calculadoras/cuotas-pozo-cac)  
> **Glossary Entry:** [Índice CAC (Cámara Argentina de la Construcción)](https://www.argentina3d.com/glosario/indice-cac)  
> **License:** MIT — CodeAustral / [Argentina 3D](https://www.argentina3d.com/)

---

## 1. Core Single-Installment Update Formula / Fórmula de actualización puntual

In Argentine off-plan real-estate contracts (*boletos de compraventa en pozo* and *fideicomisos al costo*), ARS-denominated monthly installments are commonly indexed to the **CAC Index** published monthly by the **Cámara Argentina de la Construcción (CAMARCO)**.

```text
Updated Installment = Original Installment × (CAC_current / CAC_base)
Cuota actualizada   = Cuota original       × (CAC_actual  / CAC_base)
```

Where:

- **`CAC_base`**: Official CAMARCO index value for the contract base month (*mes base del boleto*).
- **`CAC_current` (`CAC_actual`)**: Official CAMARCO index value applicable to the billing month.
- **`Coefficient = CAC_current / CAC_base`**: Cumulative adjustment multiplier.
- **`Variation (%) = (Coefficient − 1) × 100`**: Cumulative percentage increase since the base month.

### Published CAMARCO Sub-Indices

CAMARCO publishes three monthly construction-cost series:

| Series | Spanish Name | Typical Contract Usage |
|---|---|---|
| General Cost Index | **Costo de Construcción (General)** | Most common benchmark for *venta en pozo* and residential *fideicomisos* |
| Materials Sub-Index | **Materiales** | Used in material-only supply clauses or specific hybrid contracts |
| Labor Sub-Index | **Mano de Obra** | Used when labor cost adjustments are tracked separately |

### Standard Two-Month Publication Lag (*Rezago de 2 meses*)

Because CAMARCO releases each month's index several weeks after month-end, Argentine contracts customarily specify a **two-month lag** (e.g., an installment due in July references May's published CAC index). Always confirm the exact index series and base-month lag written in the signed contract.

---

## 2. Multi-Month Off-Plan Payment Schedule / Cronograma en pozo

A standard Argentine off-plan (*pozo*) payment plan consists of four components:

1. **Down payment (*Anticipo al firmar*, month 0):** `A = P × (anticipo_pct / 100)`
2. **Handover balance (*Saldo a la posesión*, month N + 1):** `H_base = P × (posesion_pct / 100)`
3. **Semi-annual lump sums (*Refuerzos*, typically every 6 months):** `R_total` split evenly across reinforcement months `m ∈ {6, 12, 18, ... ≤ N}`
4. **Monthly installments (*Cuotas*, months 1..N):** `C_base = max(0, P − A − H_base − R_total) / N`

For a projected constant monthly adjustment rate `r = monthly_adjustment_pct / 100`:

```text
Factor(m)         = (1 + r)^(m − 1)           for installment month m = 1..N
Installment(m)    = C_base × Factor(m)
Reinforcement(m)  = R_unit × Factor(m)        when m is a reinforcement month
Handover_adjusted = H_base × (1 + r)^N        at handover (month N + 1)
Total_paid        = A + Σ_{m=1..N} [Installment(m) + Reinforcement(m)] + Handover_adjusted
```

### ARS vs. USD Equivalent Comparison

When installments are paid in ARS adjusted by CAC while the buyer tracks cost in USD, the effective USD outlay at month `m` with initial exchange rate `FX_0` and monthly FX change `d` is:

```text
FX(m)           = FX_0 × (1 + d)^(m − 1)
Payment_USD(m)  = Payment_ARS(m) / FX(m)
```

- When **CAC rises faster than the exchange rate** (`r > d`), cumulative payments increase in USD terms (*encarecimiento en dólares*).
- When **the exchange rate rises faster than CAC** (`d > r`), cumulative payments decrease in USD terms.

---

## 3. Illustrative Worked Example (Round Test Numbers)

> *Note: Round hypothetical numbers for formula verification only — not actual market quotes.*

### A. Single CAMARCO Adjustment

- `Original Installment`: ARS 1,000,000
- `CAC_base`: 14,000
- `CAC_current`: 17,500
- `Coefficient`: `17,500 / 14,000 = 1.2500` (`+25.0%`)
- `Updated Installment`: `1,000,000 × 1.25 = ARS 1,250,000`

### B. 24-Month Off-Plan Schedule

- Unit price: `USD 120,000`
- Down payment (`30%`): `USD 36,000`
- Handover balance (`10%`): `USD 12,000` base
- Semi-annual reinforcements: `USD 12,000` (`4 × USD 3,000` at months 6, 12, 18, 24)
- Remaining balance in 24 monthly installments: `USD 60,000` → Base installment `USD 2,500`
- With `1.0%` monthly adjustment (`r = 0.01`):
  - Month 1 installment: `USD 2,500`
  - Month 24 installment: `2,500 × 1.01^23 = USD 3,142.91`
  - Adjusted handover balance: `12,000 × 1.01^24 = USD 15,236.82`
  - Total paid across schedule: `≈ USD 132,495` (`1.10×` nominal base price)

---

## 4. Disclaimer / Aviso

This documentation and formula reference are provided for educational and orientative modeling purposes only under the MIT License. They do not constitute legal, tax, accounting, or financial advice, nor do they replace official CAMARCO publications or the contractual settlement calculated by a developer, trust administrator (*fiduciario*), or notary (*escribano*).
