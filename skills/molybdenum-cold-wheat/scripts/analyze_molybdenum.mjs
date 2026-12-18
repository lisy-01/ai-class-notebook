#!/usr/bin/env node

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(scriptDir, "../../..");
const args = {
  data: resolve(repoRoot, "research/data"),
  output: resolve(repoRoot, "research/results"),
  webData: resolve(repoRoot, "research/report/data.js")
};

for (let index = 2; index < process.argv.length; index += 1) {
  const flag = process.argv[index];
  const value = process.argv[index + 1];
  if (flag === "--data") args.data = resolve(process.cwd(), value), (index += 1);
  else if (flag === "--output") args.output = resolve(process.cwd(), value), (index += 1);
  else if (flag === "--web-data") args.webData = resolve(process.cwd(), value), (index += 1);
  else throw new Error(`Unknown argument: ${flag}`);
}

const parseCsv = (text) => {
  const lines = text.replace(/^\uFEFF/, "").trim().split(/\r?\n/);
  const headers = lines.shift().split(",");
  return lines.map((line) =>
    Object.fromEntries(line.split(",").map((value, index) => [headers[index], value]))
  );
};

const csvCell = (value) => {
  const text = value == null ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

const writeCsv = (path, rows) => {
  const columns = Object.keys(rows[0]);
  const text = [
    columns.join(","),
    ...rows.map((row) => columns.map((column) => csvCell(row[column])).join(","))
  ].join("\n");
  writeFileSync(path, `${text}\n`, "utf8");
};

const round = (value, digits = 3) => {
  if (!Number.isFinite(value)) throw new Error(`Non-finite value: ${value}`);
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

const mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
const sum = (values) => values.reduce((total, value) => total + value, 0);

const readInput = (name) => {
  const text = readFileSync(resolve(args.data, name), "utf8");
  return {
    rows: parseCsv(text),
    sha256: createHash("sha256").update(text).digest("hex")
  };
};

const o2Input = readInput("o2_timecourse.csv");
const sodInput = readInput("reported_summary.csv");
const evidenceInput = readInput("evidence_matrix.csv");

const o2Rows = o2Input.rows.map((row) => ({
  cultivar: row.cultivar,
  mo_efficiency: row.mo_efficiency,
  mo_treatment: row.mo_treatment,
  stress_days: Number(row.stress_days),
  o2_rate: Number(row.o2_rate),
  unit: row.unit,
  uncertainty: row.uncertainty
}));
const sodRows = sodInput.rows.map((row) => ({
  cultivar: row.cultivar,
  mo_efficiency: row.mo_efficiency,
  endpoint: row.endpoint,
  phase: row.phase,
  reported_percent: Number(row.reported_percent),
  unit: row.unit,
  source: row.source
}));
const evidenceRows = evidenceInput.rows.map((row) => ({
  cultivar: row.cultivar,
  mo_efficiency: row.mo_efficiency,
  endpoint: row.endpoint,
  stress_days: Number(row.stress_days),
  effect_direction: row.effect_direction,
  reported_significance: row.reported_significance,
  source_section: row.source_section
}));

const cultivars = ["97003", "97014"];
const days = [0, 2, 4, 6];
const endpoints = ["O2_production_rate", "SOD", "CAT", "POD", "APX"];
const endpointLabels = {
  O2_production_rate: "超氧阴离子产生速率",
  SOD: "SOD",
  CAT: "CAT",
  POD: "POD",
  APX: "APX"
};

const o2Reductions = [];
for (const cultivar of cultivars) {
  for (const day of days) {
    const rows = o2Rows.filter(
      (row) => row.cultivar === cultivar && row.stress_days === day
    );
    const withoutMo = rows.find((row) => row.mo_treatment === "without_mo");
    const withMo = rows.find((row) => row.mo_treatment === "with_mo");
    if (!withoutMo || !withMo) throw new Error(`Missing O2 observation: ${cultivar} ${day}d`);
    const reduction = ((withoutMo.o2_rate - withMo.o2_rate) / withoutMo.o2_rate) * 100;
    o2Reductions.push({
      cultivar,
      mo_efficiency: withoutMo.mo_efficiency,
      stress_days: day,
      without_mo_rate: withoutMo.o2_rate,
      with_mo_rate: withMo.o2_rate,
      absolute_reduction: round(withoutMo.o2_rate - withMo.o2_rate),
      reduction_percent: round(reduction, 2)
    });
  }
}

const o2ByCultivar = cultivars.map((cultivar) => {
  const subset = o2Rows.filter((row) => row.cultivar === cultivar);
  const reductions = o2Reductions.filter((row) => row.cultivar === cultivar);
  const without = subset.filter((row) => row.mo_treatment === "without_mo");
  const withMo = subset.filter((row) => row.mo_treatment === "with_mo");
  return {
    cultivar,
    mo_efficiency: subset[0].mo_efficiency,
    mean_reduction_percent: round(mean(reductions.map((row) => row.reduction_percent)), 2),
    minimum_reduction_percent: round(
      Math.min(...reductions.map((row) => row.reduction_percent)),
      2
    ),
    maximum_reduction_percent: round(
      Math.max(...reductions.map((row) => row.reduction_percent)),
      2
    ),
    without_mo_day0: without.find((row) => row.stress_days === 0).o2_rate,
    without_mo_day6: without.find((row) => row.stress_days === 6).o2_rate,
    with_mo_day0: withMo.find((row) => row.stress_days === 0).o2_rate,
    with_mo_day6: withMo.find((row) => row.stress_days === 6).o2_rate
  };
});

const sodByPhase = ["0_day", "2_to_6_day_mean"].map((phase) => {
  const rows = sodRows.filter((row) => row.phase === phase);
  const high = rows.find((row) => row.mo_efficiency === "high");
  const low = rows.find((row) => row.mo_efficiency === "low");
  return {
    phase,
    high_cultivar_percent: high.reported_percent,
    low_cultivar_percent: low.reported_percent,
    difference_percentage_points: round(low.reported_percent - high.reported_percent, 2),
    ratio_low_to_high: round(low.reported_percent / high.reported_percent, 3)
  };
});

const evidenceSummary = endpoints.map((endpoint) => {
  const rows = evidenceRows.filter((row) => row.endpoint === endpoint);
  const significant = rows.filter((row) => row.reported_significance === "yes").length;
  const expectedDirection =
    endpoint === "O2_production_rate" ? "with_mo_lower" : "with_mo_higher";
  return {
    endpoint,
    endpoint_label: endpointLabels[endpoint],
    total_records: rows.length,
    significant_records: significant,
    consistency_percent: round(
      (rows.filter((row) => row.effect_direction === expectedDirection).length / rows.length) * 100,
      1
    )
  };
});

const stressDays = new Set([2, 4, 6]);
const stressEvidence = evidenceRows.filter((row) => stressDays.has(row.stress_days));
const preStressEvidence = evidenceRows.filter((row) => row.stress_days === 0);
const significantTotal = evidenceRows.filter(
  (row) => row.reported_significance === "yes"
).length;
const stressSignificant = stressEvidence.filter(
  (row) => row.reported_significance === "yes"
).length;
const preStressSignificant = preStressEvidence.filter(
  (row) => row.reported_significance === "yes"
).length;
const stressInterval = sodByPhase.find((row) => row.phase === "2_to_6_day_mean");
const day0Sod = sodByPhase.find((row) => row.phase === "0_day");
const meanReductionAll = mean(o2Reductions.map((row) => row.reduction_percent));

const qaChecks = [
  ["o2_row_count", o2Rows.length === 16, `${o2Rows.length} rows`],
  ["evidence_row_count", evidenceRows.length === 38, `${evidenceRows.length} rows`],
  [
    "reported_values_preserved",
    sodRows.map((row) => row.reported_percent).sort((a, b) => a - b).join(",") === "34,64,70,72",
    sodRows.map((row) => row.reported_percent).join(",")
  ],
  [
    "directions_consistent",
    evidenceSummary.every((row) => row.consistency_percent === 100),
    "all records match endpoint direction"
  ],
  [
    "no_negative_inputs",
    o2Rows.every((row) => row.o2_rate >= 0) && sodRows.every((row) => row.reported_percent >= 0),
    "all values non-negative"
  ],
  [
    "genotype_amplification",
    stressInterval.ratio_low_to_high > 1.8,
    `ratio ${stressInterval.ratio_low_to_high}`
  ],
  [
    "finite_outputs",
    [
      meanReductionAll,
      ...o2ByCultivar.flatMap((row) => [
        row.mean_reduction_percent,
        row.minimum_reduction_percent,
        row.maximum_reduction_percent
      ]),
      ...sodByPhase.flatMap((row) => [row.difference_percentage_points, row.ratio_low_to_high])
    ].every(Number.isFinite),
    "all computed metrics finite"
  ]
].map(([name, passed, detail]) => ({ name, passed, detail }));

const failed = qaChecks.filter((check) => !check.passed);
if (failed.length) {
  throw new Error(`QA failed: ${failed.map((check) => `${check.name} (${check.detail})`).join("; ")}`);
}

const summary = {
  title: "低温胁迫下钼对冬小麦抗氧化酶活性的影响：可复现证据分析",
  citation:
    "孙学成, 谭启玲, 胡承孝, 甘巧巧, 易长城. 低温胁迫下钼对冬小麦抗氧化酶活性的影响. 中国农业科学, 2006, 39(5): 952-959.",
  cnki_id: "ZNYK200605014",
  source_url:
    "https://kns.cnki.net/kcms2/article/abstract?v=XoC28iAbEmQ8n8wbRyHXwqUF-F54u0SRf8VJG1PKUmuLrEg-cSw-ysYv5oubty311DXShNmlPVCh21nTg9zzOWbObaDLSg_Af9fcWOWDUXtm8S34Cc-r-E-_phwIjniPnOrv3jd8yXA=",
  analysis_version: "1.0.0",
  data_hash: {
    o2_timecourse: o2Input.sha256,
    reported_summary: sodInput.sha256,
    evidence_matrix: evidenceInput.sha256
  },
  design: {
    experiment_type: "pot experiment",
    cultivars: [
      { id: "97003", mo_efficiency: "high" },
      { id: "97014", mo_efficiency: "low" }
    ],
    mo_treatments: ["without_mo", "with_mo"],
    mo_rate_mg_per_kg_soil: 0.15,
    temperature_day_night_c: "5/2",
    sampling_days: days,
    biological_replicates_per_treatment: 4,
    measured_endpoints: endpoints
  },
  key_findings: {
    mean_o2_reduction_percent_across_all_points: round(meanReductionAll, 2),
    o2_by_cultivar: o2ByCultivar,
    sod_reported: sodByPhase,
    stress_days_2_4_6: {
      records: stressEvidence.length,
      significant: stressSignificant,
      direction_consistency_percent: 100
    },
    pre_stress_day0: {
      records: preStressEvidence.length,
      significant: preStressSignificant,
      exceptions: preStressEvidence
        .filter((row) => row.reported_significance === "no")
        .map((row) => `${row.cultivar} ${row.endpoint}`)
    },
    overall_evidence: {
      records: evidenceRows.length,
      significant: significantTotal,
      significant_percent: round((significantTotal / evidenceRows.length) * 100, 1)
    },
    low_efficiency_sod_advantage_during_stress_percentage_points:
      stressInterval.difference_percentage_points,
    low_efficiency_to_high_efficiency_sod_response_ratio: stressInterval.ratio_low_to_high,
    baseline_sod_ratio: day0Sod.ratio_low_to_high
  },
  evidence_summary: evidenceSummary,
  limitations: [
    "公开页面没有提供原始重复测量值；O2 时间曲线来自图 1 像素换算，误差约 ±0.2。",
    "CAT、POD、APX 使用论文报告的方向与显著性矩阵，没有补造酶活性数值。",
    "0 d 的 APX 未在可获取页面中报告，因此不纳入证据矩阵。",
    "本复现不替代原论文的 SPSS 方差分析，也不证明田间产量效应。"
  ],
  qa: { passed: true, checks: qaChecks }
};

const figuresDir = resolve(args.output, "figures");
mkdirSync(figuresDir, { recursive: true });
mkdirSync(dirname(args.webData), { recursive: true });

const svgEscape = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const renderO2Figure = () => {
  const width = 940;
  const height = 470;
  const panelWidth = 390;
  const panelGap = 54;
  const plotTop = 76;
  const plotHeight = 290;
  const panelXs = [62, 538];
  const colors = { without_mo: "#9a5b49", with_mo: "#0f766e" };
  const labels = { without_mo: "不施钼", with_mo: "施钼" };
  const panels = cultivars
    .map((cultivar, panelIndex) => {
      const x0 = panelXs[panelIndex];
      const xScale = (day) => x0 + 44 + (day / 6) * (panelWidth - 68);
      const yScale = (value) => plotTop + plotHeight - (value / 12) * plotHeight;
      const grid = [0, 2, 4, 6, 8, 10, 12]
        .map(
          (tick) =>
            `<line x1="${x0 + 44}" y1="${yScale(tick)}" x2="${
              x0 + panelWidth - 24
            }" y2="${yScale(tick)}" stroke="#e3ddd2"/><text x="${x0 + 35}" y="${
              yScale(tick) + 4
            }" text-anchor="end" class="tick">${tick}</text>`
        )
        .join("");
      const lines = ["without_mo", "with_mo"]
        .map((treatment) => {
          const data = days.map((day) =>
            o2Rows.find(
              (row) =>
                row.cultivar === cultivar &&
                row.stress_days === day &&
                row.mo_treatment === treatment
            )
          );
          const points = data
            .map((row) => `${xScale(row.stress_days)},${yScale(row.o2_rate)}`)
            .join(" ");
          const circles = data
            .map(
              (row) =>
                `<circle cx="${xScale(row.stress_days)}" cy="${yScale(
                  row.o2_rate
                )}" r="4.5" fill="${colors[treatment]}" stroke="#fffdf9" stroke-width="1.5"><title>${cultivar} ${labels[treatment]} ${row.stress_days}d: ${row.o2_rate}</title></circle>`
            )
            .join("");
          return `<polyline points="${points}" fill="none" stroke="${colors[treatment]}" stroke-width="2.7" stroke-dasharray="${
            treatment === "without_mo" ? "7 5" : "0"
          }"/>${circles}`;
        })
        .join("");
      return `
        <text x="${x0 + panelWidth / 2}" y="42" text-anchor="middle" class="panel-title">${
          cultivar === "97003" ? "97003（钼高效）" : "97014（钼低效）"
        }</text>
        ${grid}${lines}
        <line x1="${x0 + 44}" y1="${plotTop + plotHeight}" x2="${
          x0 + panelWidth - 24
        }" y2="${plotTop + plotHeight}" stroke="#173231"/>
        <line x1="${x0 + 44}" y1="${plotTop}" x2="${x0 + 44}" y2="${
          plotTop + plotHeight
        }" stroke="#173231"/>
        ${days
          .map(
            (day) =>
              `<text x="${xScale(day)}" y="${plotTop + plotHeight + 24}" text-anchor="middle" class="tick">${day}</text>`
          )
          .join("")}
        <text x="${x0 + panelWidth / 2}" y="${height - 14}" text-anchor="middle" class="axis">低温处理时间（d）</text>
      `;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="两种冬小麦超氧阴离子产生速率时间曲线">
    <style>text{font-family:"Microsoft YaHei",sans-serif;fill:#173231}.panel-title{font-size:17px;font-weight:700}.tick{font-size:11px;fill:#536664}.axis{font-size:12px;fill:#536664}</style>
    <rect width="${width}" height="${height}" rx="14" fill="#fffdf9"/>
    <text x="62" y="20" font-size="12" fill="#536664">纵轴：O₂⁻ 产生速率（nmol·g⁻¹ FW·min⁻¹）；数据为图 1 数字化近似值</text>
    ${panels}
    <line x1="722" y1="82" x2="752" y2="82" stroke="${colors.without_mo}" stroke-width="2.4" stroke-dasharray="7 5"/><text x="760" y="86" font-size="12">不施钼</text>
    <line x1="722" y1="108" x2="752" y2="108" stroke="${colors.with_mo}" stroke-width="2.4"/><text x="760" y="112" font-size="12">施钼</text>
  </svg>`;
};

const renderSodFigure = () => {
  const width = 760;
  const height = 420;
  const margin = { left: 78, right: 34, top: 58, bottom: 74 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const maxValue = 80;
  const yScale = (value) => margin.top + plotHeight - (value / maxValue) * plotHeight;
  const groups = sodByPhase;
  const bars = groups
    .map((group, groupIndex) => {
      const center = margin.left + ((groupIndex + 0.5) / groups.length) * plotWidth;
      const barWidth = 58;
      const values = [
        { value: group.high_cultivar_percent, label: "97003 高效", color: "#0f766e", x: center - 68 },
        { value: group.low_cultivar_percent, label: "97014 低效", color: "#db684c", x: center + 10 }
      ];
      return values
        .map((item) => {
          const top = yScale(item.value);
          const barHeight = yScale(0) - top;
          return `<rect x="${item.x}" y="${top}" width="${barWidth}" height="${barHeight}" rx="4" fill="${
            item.color
          }"/><text x="${item.x + barWidth / 2}" y="${
            top - 8
          }" text-anchor="middle" font-size="13" font-weight="700">+${
            item.value
          }%</text>`;
        })
        .join("");
    })
    .join("");
  const grid = [0, 20, 40, 60, 80]
    .map(
      (tick) =>
        `<line x1="${margin.left}" y1="${yScale(tick)}" x2="${
          margin.left + plotWidth
        }" y2="${yScale(tick)}" stroke="#e3ddd2"/><text x="${
          margin.left - 10
        }" y="${yScale(tick) + 4}" text-anchor="end" font-size="11" fill="#536664">${tick}%</text>`
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="论文报告的施钼后 SOD 活性提升百分比">
    <style>text{font-family:"Microsoft YaHei",sans-serif;fill:#173231}</style>
    <rect width="${width}" height="${height}" rx="14" fill="#fffdf9"/>
    <text x="${margin.left}" y="28" font-size="18" font-weight="700">论文报告的 SOD 活性提升</text>
    <text x="${margin.left}" y="47" font-size="11" fill="#536664">数值为施钼相对于不施钼的提升百分比，来自结果 2.3</text>
    ${grid}${bars}
    <line x1="${margin.left}" y1="${yScale(0)}" x2="${
      margin.left + plotWidth
    }" y2="${yScale(0)}" stroke="#173231"/>
    <text x="${margin.left + plotWidth * 0.25}" y="${
      margin.top + plotHeight + 32
    }" text-anchor="middle" font-size="13" font-weight="700">低温处理前（0 d）</text>
    <text x="${margin.left + plotWidth * 0.75}" y="${
      margin.top + plotHeight + 32
    }" text-anchor="middle" font-size="13" font-weight="700">低温处理 2–6 d 平均</text>
    <text x="${width / 2}" y="${height - 14}" text-anchor="middle" font-size="11" fill="#536664">低谷效品种 97014 在低温期间的平均响应约为高效品种的 ${
      stressInterval.ratio_low_to_high
    } 倍</text>
  </svg>`;
};

const renderEvidenceFigure = () => {
  const width = 880;
  const height = 420;
  const left = 176;
  const top = 92;
  const cellW = 156;
  const cellH = 54;
  const columns = [0, 2, 4, 6];
  const rows = endpoints
    .map((endpoint, rowIndex) => {
      const y = top + rowIndex * cellH;
      const cells = columns
        .map((day, columnIndex) => {
          const records = evidenceRows.filter(
            (row) => row.endpoint === endpoint && row.stress_days === day
          );
          if (!records.length) {
            return `<rect x="${left + columnIndex * cellW + 3}" y="${
              y + 3
            }" width="${cellW - 6}" height="${
              cellH - 6
            }" rx="5" fill="#eee9df"/><text x="${
              left + columnIndex * cellW + cellW / 2
            }" y="${y + 32}" text-anchor="middle" font-size="11" fill="#788683">未报告</text>`;
          }
          const sig = records.filter((item) => item.reported_significance === "yes").length;
          const all = records.length;
          const fill = sig === all ? "#0f766e" : sig === 0 ? "#e6c5bc" : "#e6bd56";
          const ink = sig === all ? "#fffdf9" : "#173231";
          return `<rect x="${left + columnIndex * cellW + 3}" y="${
            y + 3
          }" width="${cellW - 6}" height="${
            cellH - 6
          }" rx="5" fill="${fill}"/><text x="${
            left + columnIndex * cellW + cellW / 2
          }" y="${y + 33}" text-anchor="middle" font-size="13" font-weight="700" fill="${ink}">显著 ${sig}/${all}</text>`;
        })
        .join("");
      return `<text x="${left - 16}" y="${y + 33}" text-anchor="end" font-size="13" font-weight="700">${
        endpointLabels[endpoint]
      }</text>${cells}`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="论文报告的施钼效应显著性矩阵">
    <style>text{font-family:"Microsoft YaHei",sans-serif;fill:#173231}</style>
    <rect width="${width}" height="${height}" rx="14" fill="#fffdf9"/>
    <text x="${left}" y="34" font-size="18" font-weight="700">施钼效应证据矩阵</text>
    <text x="${left}" y="54" font-size="11" fill="#536664">每个单元格统计两个品种；绿色表示全部比较达到论文报告的显著水平</text>
    ${columns
      .map(
        (day, index) =>
          `<text x="${left + index * cellW + cellW / 2}" y="78" text-anchor="middle" font-size="12" font-weight="700">${
            day === 0 ? "处理前 0 d" : `低温 ${day} d`
          }</text>`
      )
      .join("")}
    ${rows}
    <text x="${left}" y="${height - 26}" font-size="11" fill="#536664">0 d 时 97003 的 CAT 与 POD 为不显著差异；APX 的 0 d 未纳入。</text>
  </svg>`;
};

writeCsv(resolve(args.output, "o2_reductions.csv"), o2Reductions);
writeCsv(resolve(args.output, "evidence_summary.csv"), evidenceSummary);
writeFileSync(resolve(args.output, "summary.json"), `${JSON.stringify(summary, null, 2)}\n`, "utf8");
writeFileSync(resolve(figuresDir, "o2_timecourse.svg"), renderO2Figure(), "utf8");
writeFileSync(resolve(figuresDir, "sod_response.svg"), renderSodFigure(), "utf8");
writeFileSync(resolve(figuresDir, "evidence_matrix.svg"), renderEvidenceFigure(), "utf8");
writeFileSync(
  args.webData,
  `window.MO_REPORT = ${JSON.stringify(
    {
      summary,
      o2Rows,
      o2Reductions,
      sodRows,
      evidenceRows
    },
    null,
    2
  )};\n`,
  "utf8"
);

console.log(
  JSON.stringify(
    {
      qa_passed: true,
      o2_rows: o2Rows.length,
      evidence_rows: evidenceRows.length,
      mean_o2_reduction_percent: round(meanReductionAll, 2),
      sod_stress_response_ratio: stressInterval.ratio_low_to_high,
      outputs: args.output,
      web_data: args.webData
    },
    null,
    2
  )
);
