(() => {
  "use strict";
  const report = window.MO_REPORT;
  if (!report) return;
  const { summary, o2Rows, sodRows, evidenceRows } = report;
  const state = { o2Cultivar: "97003", evidenceCultivar: "all" };
  const colors = { without_mo: "#9a5b49", with_mo: "#0f766e" };
  const labels = { without_mo: "不施钼", with_mo: "施钼" };
  const endpointLabels = {
    O2_production_rate: "超氧阴离子",
    SOD: "SOD",
    CAT: "CAT",
    POD: "POD",
    APX: "APX"
  };
  const endpoints = ["O2_production_rate", "SOD", "CAT", "POD", "APX"];
  const days = [0, 2, 4, 6];
  const toast = document.querySelector("#reportToast");

  const setText = (selector, value) => {
    const node = document.querySelector(selector);
    if (node) node.textContent = value;
  };

  setText(
    "#statReduction",
    `${summary.key_findings.mean_o2_reduction_percent_across_all_points}%`
  );
  setText(
    "#findingReduction",
    `${summary.key_findings.mean_o2_reduction_percent_across_all_points}%`
  );
  setText(
    "#findingReductionText",
    `${summary.key_findings.mean_o2_reduction_percent_across_all_points}%`
  );
  const ratio = summary.key_findings.low_efficiency_to_high_efficiency_sod_response_ratio;
  setText("#statRatio", `${ratio}×`);
  setText("#findingRatio", `${ratio}×`);
  setText("#findingRatioText", ratio);
  setText("#statEvidence", summary.key_findings.overall_evidence.records);
  setText(
    "#findingEvidence",
    `${summary.key_findings.overall_evidence.significant} / ${summary.key_findings.overall_evidence.records}`
  );
  setText("#findingException", `${summary.key_findings.pre_stress_day0.exceptions.length} 项`);

  const renderO2 = () => {
    const cultivar = state.o2Cultivar;
    const width = 760;
    const height = 350;
    const m = { top: 44, right: 28, bottom: 52, left: 72 };
    const pw = width - m.left - m.right;
    const ph = height - m.top - m.bottom;
    const x = (day) => m.left + (day / 6) * pw;
    const y = (value) => m.top + ph - (value / 12) * ph;
    const grid = [0, 2, 4, 6, 8, 10, 12]
      .map(
        (tick) =>
          `<line x1="${m.left}" y1="${y(tick)}" x2="${m.left + pw}" y2="${y(
            tick
          )}" stroke="#e2dbcf"/><text x="${m.left - 10}" y="${y(
            tick
          ) + 4}" text-anchor="end" class="chart-tick">${tick}</text>`
      )
      .join("");
    const lines = ["without_mo", "with_mo"]
      .map((treatment) => {
        const rows = days.map((day) =>
          o2Rows.find(
            (row) =>
              row.cultivar === cultivar &&
              row.mo_treatment === treatment &&
              row.stress_days === day
          )
        );
        const points = rows.map((row) => `${x(row.stress_days)},${y(row.o2_rate)}`).join(" ");
        const dots = rows
          .map(
            (row) =>
              `<circle cx="${x(row.stress_days)}" cy="${y(
                row.o2_rate
              )}" r="5" fill="${colors[treatment]}" stroke="#fffdf9" stroke-width="2"/><text x="${x(
                row.stress_days
              )}" y="${y(row.o2_rate) - 11}" text-anchor="middle" font-size="11" font-weight="700">${
                row.o2_rate
              }</text>`
          )
          .join("");
        return `<polyline points="${points}" fill="none" stroke="${
          colors[treatment]
        }" stroke-width="3" stroke-dasharray="${
          treatment === "without_mo" ? "8 5" : "0"
        }"/>${dots}`;
      })
      .join("");
    document.querySelector("#o2Chart").innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${cultivar} 超氧阴离子时间曲线">
        <text x="${m.left}" y="22" class="chart-title">${
          cultivar === "97003" ? "97003 钼高效品种" : "97014 钼低效品种"
        }</text>
        ${grid}${lines}
        <line x1="${m.left}" y1="${m.top + ph}" x2="${
          m.left + pw
        }" y2="${m.top + ph}" stroke="#173231"/>
        <line x1="${m.left}" y1="${m.top}" x2="${m.left}" y2="${
          m.top + ph
        }" stroke="#173231"/>
        ${days
          .map(
            (day) =>
              `<text x="${x(day)}" y="${
                m.top + ph + 24
              }" text-anchor="middle" class="chart-tick">${day}</text>`
          )
          .join("")}
        <text x="${m.left + pw / 2}" y="${height - 8}" text-anchor="middle" class="chart-label">低温处理时间（d）</text>
        <text x="18" y="${m.top + ph / 2}" text-anchor="middle" class="chart-label" transform="rotate(-90 18 ${
          m.top + ph / 2
        })">O₂⁻ 产生速率</text>
        <line x1="${m.left + pw - 170}" y1="20" x2="${m.left + pw - 142}" y2="20" stroke="${
          colors.without_mo
        }" stroke-width="2.5" stroke-dasharray="7 4"/><text x="${
          m.left + pw - 136
        }" y="24" class="chart-tick">不施钼</text>
        <line x1="${m.left + pw - 74}" y1="20" x2="${m.left + pw - 46}" y2="20" stroke="${
          colors.with_mo
        }" stroke-width="2.5"/><text x="${m.left + pw - 40}" y="24" class="chart-tick">施钼</text>
      </svg>`;
    const reductions = report.o2Reductions.filter((row) => row.cultivar === cultivar);
    setText(
      "#o2Caption",
      `${cultivar} 的施钼平均降幅为 ${report.summary.key_findings.o2_by_cultivar.find((row) => row.cultivar === cultivar).mean_reduction_percent}%，4 个时点降幅范围为 ${Math.min(...reductions.map((row) => row.reduction_percent))}%–${Math.max(...reductions.map((row) => row.reduction_percent))}%。`
    );
  };

  const renderSod = () => {
    const phases = ["0_day", "2_to_6_day_mean"];
    const width = 540;
    const height = 290;
    const left = 58;
    const top = 36;
    const plotH = 180;
    const plotW = 440;
    const y = (v) => top + plotH - (v / 80) * plotH;
    const bars = phases
      .map((phase, index) => {
        const rows = sodRows.filter((row) => row.phase === phase);
        const high = rows.find((row) => row.mo_efficiency === "high").reported_percent;
        const low = rows.find((row) => row.mo_efficiency === "low").reported_percent;
        const center = left + ((index + 0.5) / 2) * plotW;
        return [
          [center - 63, high, "#0f766e"],
          [center + 5, low, "#db684c"]
        ]
          .map(
            ([x, value, color]) =>
              `<rect x="${x}" y="${y(value)}" width="56" height="${
                y(0) - y(value)
              }" rx="4" fill="${color}"/><text x="${
                x + 28
              }" y="${y(value) - 7}" text-anchor="middle" font-size="12" font-weight="700">+${value}%</text>`
          )
          .join("");
      })
      .join("");
    document.querySelector("#sodChart").innerHTML = `<svg viewBox="0 0 ${width} ${height}" role="img">
      ${[0, 20, 40, 60, 80]
        .map(
          (tick) =>
            `<line x1="${left}" y1="${y(tick)}" x2="${left + plotW}" y2="${y(
              tick
            )}" stroke="#e2dbcf"/><text x="${left - 9}" y="${
              y(tick) + 4
            }" text-anchor="end" class="chart-tick">${tick}%</text>`
        )
        .join("")}${bars}
      <line x1="${left}" y1="${y(0)}" x2="${left + plotW}" y2="${y(0)}" stroke="#173231"/>
      <text x="${left + plotW * 0.25}" y="244" text-anchor="middle" class="chart-label">0 d</text>
      <text x="${left + plotW * 0.75}" y="244" text-anchor="middle" class="chart-label">2–6 d 平均</text>
      <circle cx="${left + 86}" cy="272" r="4" fill="#0f766e"/><text x="${left + 96}" y="276" class="chart-tick">97003 高效</text>
      <circle cx="${left + 232}" cy="272" r="4" fill="#db684c"/><text x="${left + 242}" y="276" class="chart-tick">97014 低效</text>
    </svg>`;
  };

  const renderEvidence = () => {
    const cultivar = state.evidenceCultivar;
    const rows = endpoints
      .map((endpoint) => {
        const cells = days
          .map((day) => {
            const records = evidenceRows.filter(
              (row) =>
                row.endpoint === endpoint &&
                row.stress_days === day &&
                (cultivar === "all" || row.cultivar === cultivar)
            );
            if (!records.length) {
              return `<div style="padding:12px;background:#eee9df;text-align:center;color:#788683;font-size:.72rem">未报告</div>`;
            }
            const sig = records.filter((row) => row.reported_significance === "yes").length;
            const bg = sig === records.length ? "#0f766e" : sig === 0 ? "#e6c5bc" : "#e6bd56";
            const color = sig === records.length ? "#fffdf9" : "#173231";
            return `<div style="padding:12px;background:${bg};color:${color};text-align:center;font-weight:700;font-size:.75rem">显著 ${sig}/${records.length}</div>`;
          })
          .join("");
        return `<div style="display:grid;grid-template-columns:112px repeat(4,1fr);gap:4px;align-items:center;margin-bottom:4px"><strong style="font-size:.76rem">${
          endpointLabels[endpoint]
        }</strong>${cells}</div>`;
      })
      .join("");
    document.querySelector("#evidenceChart").innerHTML = `
      <div style="display:grid;grid-template-columns:112px repeat(4,1fr);gap:4px;margin-bottom:6px;font-size:.67rem;color:#536664;text-align:center"><span></span><span>0 d</span><span>2 d</span><span>4 d</span><span>6 d</span></div>
      ${rows}`;
  };

  document.querySelectorAll("[data-o2-cultivar]").forEach((button) => {
    button.addEventListener("click", () => {
      state.o2Cultivar = button.dataset.o2Cultivar;
      document.querySelectorAll("[data-o2-cultivar]").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      renderO2();
    });
  });
  document.querySelectorAll("[data-evidence-cultivar]").forEach((button) => {
    button.addEventListener("click", () => {
      state.evidenceCultivar = button.dataset.evidenceCultivar;
      document.querySelectorAll("[data-evidence-cultivar]").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      renderEvidence();
    });
  });

  const checkLabels = {
    o2_row_count: "O₂⁻ 记录数",
    evidence_row_count: "证据矩阵记录数",
    reported_values_preserved: "SOD 报告值保留",
    directions_consistent: "效应方向一致性",
    no_negative_inputs: "输入值非负",
    genotype_amplification: "低效品种响应放大",
    finite_outputs: "统计量为有限数值"
  };
  document.querySelector("#qualityChecks").innerHTML = summary.qa.checks
    .map(
      (check) =>
        `<div class="quality-item"><i><svg><use href="#icon-check"></use></svg></i><span>${
          checkLabels[check.name] || check.name
        }<br><code>${check.name}</code></span><small>${check.detail}</small></div>`
    )
    .join("");
  document.querySelector("#dataSummary").innerHTML = [
    [report.o2Rows.length, "O₂⁻ 近似值"],
    [report.sodRows.length, "SOD 报告值"],
    [report.evidenceRows.length, "证据记录"],
    [summary.design.biological_replicates_per_treatment, "每处理重复数"],
    [summary.key_findings.pre_stress_day0.exceptions.length, "处理前例外"],
    [summary.key_findings.overall_evidence.significant, "显著记录"]
  ]
    .map(
      ([value, label]) =>
        `<div><strong>${value}</strong><span>${label}</span></div>`
    )
    .join("");

  const command =
    "node skills/molybdenum-cold-wheat/scripts/analyze_molybdenum.mjs --data research/data --output research/results --web-data research/report/data.js";
  const copyButton = document.querySelector("#copyCommand");
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(command);
      copyButton.querySelector("span").textContent = "已复制";
      toast.textContent = "分析命令已复制";
      toast.classList.add("is-visible");
    } catch {
      toast.textContent = "复制失败，请手动选择命令";
      toast.classList.add("is-visible");
    }
    setTimeout(() => {
      copyButton.querySelector("span").textContent = "复制命令";
      toast.classList.remove("is-visible");
    }, 1600);
  });

  renderO2();
  renderSod();
  renderEvidence();
})();
