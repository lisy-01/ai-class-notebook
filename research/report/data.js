window.MO_REPORT = {
  "summary": {
    "title": "低温胁迫下钼对冬小麦抗氧化酶活性的影响：可复现证据分析",
    "citation": "孙学成, 谭启玲, 胡承孝, 甘巧巧, 易长城. 低温胁迫下钼对冬小麦抗氧化酶活性的影响. 中国农业科学, 2006, 39(5): 952-959.",
    "cnki_id": "ZNYK200605014",
    "source_url": "https://kns.cnki.net/kcms2/article/abstract?v=XoC28iAbEmQ8n8wbRyHXwqUF-F54u0SRf8VJG1PKUmuLrEg-cSw-ysYv5oubty311DXShNmlPVCh21nTg9zzOWbObaDLSg_Af9fcWOWDUXtm8S34Cc-r-E-_phwIjniPnOrv3jd8yXA=",
    "analysis_version": "1.0.0",
    "data_hash": {
      "o2_timecourse": "6ef4bef84b4c30e3de9f893adc8f3e67ce3654f36fe01171ddfc57a739e2dfc2",
      "reported_summary": "6ccaa1861be32dfecec7136a944ccfff44aa207e69d8eed87bd06f4853267eab",
      "evidence_matrix": "35c4687e8d2cb15129b7a8b945440463eca55892c39ea541eabc2f3cc9358a4b"
    },
    "design": {
      "experiment_type": "pot experiment",
      "cultivars": [
        {
          "id": "97003",
          "mo_efficiency": "high"
        },
        {
          "id": "97014",
          "mo_efficiency": "low"
        }
      ],
      "mo_treatments": [
        "without_mo",
        "with_mo"
      ],
      "mo_rate_mg_per_kg_soil": 0.15,
      "temperature_day_night_c": "5/2",
      "sampling_days": [
        0,
        2,
        4,
        6
      ],
      "biological_replicates_per_treatment": 4,
      "measured_endpoints": [
        "O2_production_rate",
        "SOD",
        "CAT",
        "POD",
        "APX"
      ]
    },
    "key_findings": {
      "mean_o2_reduction_percent_across_all_points": 58.44,
      "o2_by_cultivar": [
        {
          "cultivar": "97003",
          "mo_efficiency": "high",
          "mean_reduction_percent": 52.44,
          "minimum_reduction_percent": 47.5,
          "maximum_reduction_percent": 66.67,
          "without_mo_day0": 4.5,
          "without_mo_day6": 8,
          "with_mo_day0": 1.5,
          "with_mo_day6": 4.2
        },
        {
          "cultivar": "97014",
          "mo_efficiency": "low",
          "mean_reduction_percent": 64.44,
          "minimum_reduction_percent": 57.94,
          "maximum_reduction_percent": 72.13,
          "without_mo_day0": 6.1,
          "without_mo_day6": 10.7,
          "with_mo_day0": 1.7,
          "with_mo_day6": 4.5
        }
      ],
      "sod_reported": [
        {
          "phase": "0_day",
          "high_cultivar_percent": 64,
          "low_cultivar_percent": 72,
          "difference_percentage_points": 8,
          "ratio_low_to_high": 1.125
        },
        {
          "phase": "2_to_6_day_mean",
          "high_cultivar_percent": 34,
          "low_cultivar_percent": 70,
          "difference_percentage_points": 36,
          "ratio_low_to_high": 2.059
        }
      ],
      "stress_days_2_4_6": {
        "records": 30,
        "significant": 30,
        "direction_consistency_percent": 100
      },
      "pre_stress_day0": {
        "records": 8,
        "significant": 6,
        "exceptions": [
          "97003 CAT",
          "97003 POD"
        ]
      },
      "overall_evidence": {
        "records": 38,
        "significant": 36,
        "significant_percent": 94.7
      },
      "low_efficiency_sod_advantage_during_stress_percentage_points": 36,
      "low_efficiency_to_high_efficiency_sod_response_ratio": 2.059,
      "baseline_sod_ratio": 1.125
    },
    "evidence_summary": [
      {
        "endpoint": "O2_production_rate",
        "endpoint_label": "超氧阴离子产生速率",
        "total_records": 8,
        "significant_records": 8,
        "consistency_percent": 100
      },
      {
        "endpoint": "SOD",
        "endpoint_label": "SOD",
        "total_records": 8,
        "significant_records": 8,
        "consistency_percent": 100
      },
      {
        "endpoint": "CAT",
        "endpoint_label": "CAT",
        "total_records": 8,
        "significant_records": 7,
        "consistency_percent": 100
      },
      {
        "endpoint": "POD",
        "endpoint_label": "POD",
        "total_records": 8,
        "significant_records": 7,
        "consistency_percent": 100
      },
      {
        "endpoint": "APX",
        "endpoint_label": "APX",
        "total_records": 6,
        "significant_records": 6,
        "consistency_percent": 100
      }
    ],
    "limitations": [
      "公开页面没有提供原始重复测量值；O2 时间曲线来自图 1 像素换算，误差约 ±0.2。",
      "CAT、POD、APX 使用论文报告的方向与显著性矩阵，没有补造酶活性数值。",
      "0 d 的 APX 未在可获取页面中报告，因此不纳入证据矩阵。",
      "本复现不替代原论文的 SPSS 方差分析，也不证明田间产量效应。"
    ],
    "qa": {
      "passed": true,
      "checks": [
        {
          "name": "o2_row_count",
          "passed": true,
          "detail": "16 rows"
        },
        {
          "name": "evidence_row_count",
          "passed": true,
          "detail": "38 rows"
        },
        {
          "name": "reported_values_preserved",
          "passed": true,
          "detail": "64,72,34,70"
        },
        {
          "name": "directions_consistent",
          "passed": true,
          "detail": "all records match endpoint direction"
        },
        {
          "name": "no_negative_inputs",
          "passed": true,
          "detail": "all values non-negative"
        },
        {
          "name": "genotype_amplification",
          "passed": true,
          "detail": "ratio 2.059"
        },
        {
          "name": "finite_outputs",
          "passed": true,
          "detail": "all computed metrics finite"
        }
      ]
    }
  },
  "o2Rows": [
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "mo_treatment": "without_mo",
      "stress_days": 0,
      "o2_rate": 4.5,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "mo_treatment": "without_mo",
      "stress_days": 2,
      "o2_rate": 6.3,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "mo_treatment": "without_mo",
      "stress_days": 4,
      "o2_rate": 7.3,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "mo_treatment": "without_mo",
      "stress_days": 6,
      "o2_rate": 8,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "mo_treatment": "with_mo",
      "stress_days": 0,
      "o2_rate": 1.5,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "mo_treatment": "with_mo",
      "stress_days": 2,
      "o2_rate": 3.3,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "mo_treatment": "with_mo",
      "stress_days": 4,
      "o2_rate": 3.8,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "mo_treatment": "with_mo",
      "stress_days": 6,
      "o2_rate": 4.2,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "mo_treatment": "without_mo",
      "stress_days": 0,
      "o2_rate": 6.1,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "mo_treatment": "without_mo",
      "stress_days": 2,
      "o2_rate": 7.8,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "mo_treatment": "without_mo",
      "stress_days": 4,
      "o2_rate": 9.4,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "mo_treatment": "without_mo",
      "stress_days": 6,
      "o2_rate": 10.7,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "mo_treatment": "with_mo",
      "stress_days": 0,
      "o2_rate": 1.7,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "mo_treatment": "with_mo",
      "stress_days": 2,
      "o2_rate": 2.9,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "mo_treatment": "with_mo",
      "stress_days": 4,
      "o2_rate": 3.3,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "mo_treatment": "with_mo",
      "stress_days": 6,
      "o2_rate": 4.5,
      "unit": "nmol_gFW_min",
      "uncertainty": "approx_0.2"
    }
  ],
  "o2Reductions": [
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "stress_days": 0,
      "without_mo_rate": 4.5,
      "with_mo_rate": 1.5,
      "absolute_reduction": 3,
      "reduction_percent": 66.67
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "stress_days": 2,
      "without_mo_rate": 6.3,
      "with_mo_rate": 3.3,
      "absolute_reduction": 3,
      "reduction_percent": 47.62
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "stress_days": 4,
      "without_mo_rate": 7.3,
      "with_mo_rate": 3.8,
      "absolute_reduction": 3.5,
      "reduction_percent": 47.95
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "stress_days": 6,
      "without_mo_rate": 8,
      "with_mo_rate": 4.2,
      "absolute_reduction": 3.8,
      "reduction_percent": 47.5
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "stress_days": 0,
      "without_mo_rate": 6.1,
      "with_mo_rate": 1.7,
      "absolute_reduction": 4.4,
      "reduction_percent": 72.13
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "stress_days": 2,
      "without_mo_rate": 7.8,
      "with_mo_rate": 2.9,
      "absolute_reduction": 4.9,
      "reduction_percent": 62.82
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "stress_days": 4,
      "without_mo_rate": 9.4,
      "with_mo_rate": 3.3,
      "absolute_reduction": 6.1,
      "reduction_percent": 64.89
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "stress_days": 6,
      "without_mo_rate": 10.7,
      "with_mo_rate": 4.5,
      "absolute_reduction": 6.2,
      "reduction_percent": 57.94
    }
  ],
  "sodRows": [
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "SOD",
      "phase": "0_day",
      "reported_percent": 64,
      "unit": "percent_increase",
      "source": "Results_2.3"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "SOD",
      "phase": "0_day",
      "reported_percent": 72,
      "unit": "percent_increase",
      "source": "Results_2.3"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "SOD",
      "phase": "2_to_6_day_mean",
      "reported_percent": 34,
      "unit": "percent_increase",
      "source": "Results_2.3"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "SOD",
      "phase": "2_to_6_day_mean",
      "reported_percent": 70,
      "unit": "percent_increase",
      "source": "Results_2.3"
    }
  ],
  "evidenceRows": [
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "O2_production_rate",
      "stress_days": 0,
      "effect_direction": "with_mo_lower",
      "reported_significance": "yes",
      "source_section": "Results_2.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "O2_production_rate",
      "stress_days": 2,
      "effect_direction": "with_mo_lower",
      "reported_significance": "yes",
      "source_section": "Results_2.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "O2_production_rate",
      "stress_days": 4,
      "effect_direction": "with_mo_lower",
      "reported_significance": "yes",
      "source_section": "Results_2.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "O2_production_rate",
      "stress_days": 6,
      "effect_direction": "with_mo_lower",
      "reported_significance": "yes",
      "source_section": "Results_2.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "O2_production_rate",
      "stress_days": 0,
      "effect_direction": "with_mo_lower",
      "reported_significance": "yes",
      "source_section": "Results_2.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "O2_production_rate",
      "stress_days": 2,
      "effect_direction": "with_mo_lower",
      "reported_significance": "yes",
      "source_section": "Results_2.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "O2_production_rate",
      "stress_days": 4,
      "effect_direction": "with_mo_lower",
      "reported_significance": "yes",
      "source_section": "Results_2.2"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "O2_production_rate",
      "stress_days": 6,
      "effect_direction": "with_mo_lower",
      "reported_significance": "yes",
      "source_section": "Results_2.2"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "SOD",
      "stress_days": 0,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.3"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "SOD",
      "stress_days": 2,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.3"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "SOD",
      "stress_days": 4,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.3"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "SOD",
      "stress_days": 6,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.3"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "SOD",
      "stress_days": 0,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.3"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "SOD",
      "stress_days": 2,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.3"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "SOD",
      "stress_days": 4,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.3"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "SOD",
      "stress_days": 6,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.3"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "CAT",
      "stress_days": 0,
      "effect_direction": "with_mo_higher",
      "reported_significance": "no",
      "source_section": "Results_2.4"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "CAT",
      "stress_days": 2,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.4"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "CAT",
      "stress_days": 4,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.4"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "CAT",
      "stress_days": 6,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.4"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "CAT",
      "stress_days": 0,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.4"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "CAT",
      "stress_days": 2,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.4"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "CAT",
      "stress_days": 4,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.4"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "CAT",
      "stress_days": 6,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.4"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "POD",
      "stress_days": 0,
      "effect_direction": "with_mo_higher",
      "reported_significance": "no",
      "source_section": "Results_2.5"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "POD",
      "stress_days": 2,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.5"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "POD",
      "stress_days": 4,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.5"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "POD",
      "stress_days": 6,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.5"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "POD",
      "stress_days": 0,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.5"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "POD",
      "stress_days": 2,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.5"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "POD",
      "stress_days": 4,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.5"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "POD",
      "stress_days": 6,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Results_2.5"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "APX",
      "stress_days": 2,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Abstract_Results"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "APX",
      "stress_days": 4,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Abstract_Results"
    },
    {
      "cultivar": "97003",
      "mo_efficiency": "high",
      "endpoint": "APX",
      "stress_days": 6,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Abstract_Results"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "APX",
      "stress_days": 2,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Abstract_Results"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "APX",
      "stress_days": 4,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Abstract_Results"
    },
    {
      "cultivar": "97014",
      "mo_efficiency": "low",
      "endpoint": "APX",
      "stress_days": 6,
      "effect_direction": "with_mo_higher",
      "reported_significance": "yes",
      "source_section": "Abstract_Results"
    }
  ]
};
