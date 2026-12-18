---
name: molybdenum-cold-wheat
description: Reproduce and visualize the winter-wheat molybdenum cold-stress experiment reported by Sun et al. (2006), using traceable paper-derived effect data, Qa checks, summary statistics, publication-style SVG figures, and a GitHub Pages-ready JSON bundle.
---

# Molybdenum Cold Wheat

Reanalyze the reported effects of molybdenum supply on reactive oxygen species and antioxidant enzymes in two winter-wheat cultivars under low-temperature stress.

## Research target

Compare Mo-efficient cultivar `97003` with Mo-inefficient cultivar `97014` under `without_mo` and `with_mo` treatments at low-temperature exposure times `0, 2, 4, 6` days.

## Inputs

Read the three CSV files in `research/data/`:

- `o2_timecourse.csv`: digitized approximation from Figure 1. Required columns: `cultivar`, `mo_efficiency`, `mo_treatment`, `stress_days`, `o2_rate`, `unit`, `uncertainty`.
- `reported_summary.csv`: author-reported SOD percent increases from Results 2.3.
- `evidence_matrix.csv`: author-reported direction and significance for O2 production, SOD, CAT, POD, and APX.

Treat missing values as missing. Never present digitized values as raw replicate observations.

## Workflow

1. Run the deterministic helper from the repository root:

   ```bash
   node skills/molybdenum-cold-wheat/scripts/analyze_molybdenum.mjs --data research/data --output research/results --web-data research/report/data.js
   ```

2. Validate the inputs before analysis:
   - `o2_timecourse.csv` has 16 rows: 2 cultivars × 2 Mo treatments × 4 time points.
   - `reported_summary.csv` has 4 SOD comparisons.
   - `evidence_matrix.csv` contains 38 cultivar × endpoint × time records.
   - Rates and percentages are non-negative; treatments are `without_mo` and `with_mo`.
3. Quantify Mo-associated changes:
   - For each cultivar and time point, calculate `(without_mo - with_mo) / without_mo × 100` as the reduction in superoxide production rate.
   - Compare the mean reduction and day 0-to-6 accumulation between cultivars.
   - Compute the 97014/97003 ratio of reported mean SOD increase during low-temperature exposure.
   - Summarize evidence consistency, significant comparisons, and pre-stress exceptions.
4. Generate three figures: O2 time course, reported SOD response, and the evidence-significance matrix.
5. Write `summary.json`, summary CSV files, figures, and the browser data bundle.

## Quality gates

Stop if any gate fails:

- Expected row counts differ, a required column is missing, or values are negative.
- More than one evidence direction conflicts with the expected endpoint direction.
- Reported SOD rows do not recover 64, 72, 34, and 70 percent.
- Any generated statistic is `NaN`, any percentage is outside a plausible range, or generated files change on a second run.

## Outputs

- `o2_reductions.csv`
- `evidence_summary.csv`
- `summary.json`
- `figures/o2_timecourse.svg`
- `figures/sod_response.svg`
- `figures/evidence_matrix.svg`
- browser data bundle from `--web-data`

Always retain the distinction between digitized figure estimates and author-reported statistics in the report and JSON metadata.
