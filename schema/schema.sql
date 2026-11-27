/* 肝胆癌与混合型肝胆恶性肿瘤（NCCN #16 Hepatobiliary Cancers · 小肝胆宝 HepbiliPal）规范化数据模型（schema.sql / 0001_initial）
 *
 * 家族四条契约：
 *   1. 看法恒不为结论（viewpoints 只是患者/家属视角记录，无 is_conclusion 列）；
 *   2. 显式 null ≠ 0：未知日期、缺失测量值一律 NULL，不用空串或 0 冒充；
 *   3. 更正只新增版本，不覆盖（事实表带 ver 与 superseded_by，历史行保留）；
 *   4. 事实四层不合并（原始文件 / 导入候选 / 核对事实 / 指标观测分表存放）。
 *
 * 肝胆癌数据层红线（0 判读列）：
 *   A. 全库不设任何判读类、分期推算类、危险度推算类或入选资格类列名；
 *   B. WHO 5th 肝胆病理（cHCC-CCA/pCCA/iCCA/FLHCC）、双表型 IHC（HepPar-1/Arginase-1/GPC3/CK7/CK19）、
 *      NGS 分子谱（FGFR2/IDH1/BRAF/HER2/MSI-H/DNAJB1::PRKACA）、BCLC/CNLC/AJCC 8th/Bismuth-Corlette 分期及 Child-Pugh/mRECIST 结论仅原话照录，工作台绝不推算；
 *   C. 9 大分组 26 项核心指标（含 PVTT_BDTT_GRADE / CHILD_PUGH_GRADE / BILIARY_STENT_GRADE 离散散点）仅存客观测量值与自带参考区间；
 *   D. 临床试验匹配仅存核对项数（matched_count / checked_count / unknown_count），pct 读时计算；
 *   E. 私密记录三出口隔离：所有含隐私敏感风险的表均设 is_private（feelings_logs 缺省为 1），
 *      读模型看板摘要 / 复诊导出 / AI 上下文三出口共用同一 filterPublicRecords() 强制排除 is_private=1。
 */

PRAGMA foreign_keys = ON;

/* ---------- 一、档案与页面目录（4） ---------- */

CREATE TABLE IF NOT EXISTS subjects (
  profile_key   TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  age_years     INTEGER,
  meta          TEXT,            -- 侧栏第二行（如 cHCC-CCA 双表型伴 Vp2 癌栓 · 转化 + PVE → R0 切除）
  headline      TEXT,            -- 看板顶部客观事实摘要
  anchor_date   TEXT,            -- 确诊或启治锚点（YYYY-MM-DD，无则 NULL）
  anchor_label  TEXT,            -- 如「抗病毒+转化治疗启治」「ERCP 减黄与系统治疗起点」
  action_plan   TEXT,            -- 医生行动计划【原话照录】，界面不生成；无则 NULL
  dash_keys     TEXT,            -- JSON 数组：看板快捷卡键序
  created_on    TEXT,
  is_demo       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS section_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  key         TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, key)
);

CREATE TABLE IF NOT EXISTS metric_defs (
  key           TEXT PRIMARY KEY,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL,   -- 9大随访分组 key
  unit          TEXT NOT NULL,
  decimals      INTEGER NOT NULL DEFAULT 1,
  chart_mode    TEXT NOT NULL DEFAULT 'curve', -- curve（连续曲线） / dots（离散散点，不连折线）
  change_mode   TEXT NOT NULL DEFAULT 'pct',   -- pct / abs
  color         TEXT NOT NULL,
  ctcae_term    TEXT,            -- 关联 CTCAE / ISGLS / NCCN 条目，无则 NULL
  note          TEXT,
  ord           INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS metric_group_titles (
  profile_key TEXT NOT NULL REFERENCES subjects(profile_key),
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  ord         INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (profile_key, category)
);

/* ---------- 二、核心化验与监测指标（1） ---------- */

CREATE TABLE IF NOT EXISTS lab_results (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  metric_key    TEXT NOT NULL REFERENCES metric_defs(key),
  measured_on   TEXT,            -- YYYY-MM-DD，未知则 NULL
  care_phase    TEXT,            -- 首诊基线 / 减黄达标 / 转化评估 / PVE后 / 术后随访 / 二线靶向
  value         REAL,            -- 数值型测量值
  value_text    TEXT,            -- 补充文本
  unit          TEXT,
  ref_low       REAL,            -- 报告自带参考下限
  ref_high      REAL,            -- 报告自带参考上限
  method        TEXT,            -- 化学发光 / 普美显 MRI / 三维 CT 体积 / 高敏 PCR / 常规生化
  org           TEXT,            -- 检验/影像机构或「患者自录」
  report_id     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  note          TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 三、肝胆癌专属临床实体（7） ---------- */

/* 1. 肝胆肿瘤组织病理、双表型免疫组化、分期原话与分子靶点谱照录表 */
CREATE TABLE IF NOT EXISTS hepbili_pathology (
  id                        INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key               TEXT NOT NULL REFERENCES subjects(profile_key),
  specimen_date             TEXT,            -- 活检或手术病理报告日期
  anatomical_site           TEXT NOT NULL,   -- 解剖部位（如 右肝前叶 S5/S8 段 / 左右肝管汇合部 Bismuth-Corlette IIIb 型）
  who_subtype_text          TEXT,            -- WHO 5th 病理诊断原话（cHCC-CCA / pCCA / iCCA / FLHCC，工作台绝不推算）
  ihc_biphenotypic_text     TEXT NOT NULL,   -- 双表型免疫组化原话（HepPar-1/Arginase-1/GPC3/CK7/CK19/EpCAM/HER2/MMR）
  molecular_ngs_text        TEXT,            -- DNA+RNA NGS 原话（FGFR2::BICC1/IDH1/BRAF/ERBB2/MSI-H/DNAJB1::PRKACA）
  staging_verbatim_text     TEXT,            -- BCLC / CNLC / AJCC 8th TNM / Bismuth-Corlette 病历原话照录
  hbv_hcv_baseline_text     TEXT,            -- 乙肝五项、高敏 HBV-DNA、胃镜静脉曲张筛查及一线抗病毒原话
  pathology_org             TEXT,
  report_ref                TEXT,
  is_private                INTEGER NOT NULL DEFAULT 0,
  ver                       INTEGER NOT NULL DEFAULT 1,
  superseded_by             INTEGER,
  created_on                TEXT
);

/* 2. 普美显增强 MRI/CT mRECIST 活性病灶、癌栓分级、胆道引流与三维 CT 残肝体积（sFLR）评估表 */
CREATE TABLE IF NOT EXISTS imaging_flr_assessments (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on           TEXT NOT NULL,
  timepoint_label       TEXT NOT NULL,   -- baseline / post_drainage / conversion_c3 / post_pve / post_resection / targeted_c4
  modality_text         TEXT,            -- Gd-EOB-DTPA 普美显增强 MRI + 三维 CT 肝体积重建 / MRCP
  viable_sld_mm         REAL,            -- 动脉期强化活性靶病灶径线之和（mm）
  pvtt_bdtt_grade       INTEGER,         -- 门脉/胆管癌栓侵犯分级（0–4 离散节点）
  sflr_pct              REAL,            -- 三维 CT 标准残余肝体积比（%）
  biliary_stent_grade   INTEGER,         -- 胆道引流与支架通畅分级（0–3 离散节点）
  child_pugh_verbatim   TEXT,            -- 医院评估的 Child-Pugh 分数与分级原话
  report_note_verbatim  TEXT,            -- 影像科与肝胆 MDT 原话照录
  imaging_org           TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER,
  created_on            TEXT
);

/* 3. 肝胆癌手术、PVE/ALPPS、局部介入与系统靶免/精准靶向治疗历程 */
CREATE TABLE IF NOT EXISTS treatment_courses (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key      TEXT NOT NULL REFERENCES subjects(profile_key),
  course_kind      TEXT NOT NULL,     -- surgery_hepatectomy_pve_alpps / locoregional_tace_haic_y90 / btc_firstline_topaz1_kn966 / hcc_firstline_imbrave150_cares310 / precision_fgfr2_idh1_targeted / precision_her2_braf_adc_dual / other
  title            TEXT NOT NULL,     -- 简短标签（用于一图秀泳道）
  regimen_text     TEXT,              -- 完整方案原话
  start_date       TEXT NOT NULL,
  end_date         TEXT,              -- NULL 表示进行中
  cycle_count      INTEGER,           -- 周期数或次数
  cumulative_note  TEXT,              -- 关键剂量与里程碑备注（如 PVE 促 sFLR 至 46.5% / R0 切除 / 更换 SEMS）
  status_text      TEXT,              -- 已完成 / 进行中 / 计划中 / 维持随访中
  org              TEXT,
  note             TEXT,
  is_private       INTEGER NOT NULL DEFAULT 0,
  ver              INTEGER NOT NULL DEFAULT 1,
  superseded_by    INTEGER,
  created_on       TEXT
);

/* 4. 胆汁淤积与胆道引流/支架通畅监护日志 */
CREATE TABLE IF NOT EXISTS biliary_stent_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  biliary_stent_grade   INTEGER,         -- 0=自然通畅 1=支架通畅 2=胆泥淤积 3=堵塞/急性胆管炎（离散节点）
  stent_type_text       TEXT,            -- 塑料支架 / 全覆膜金属支架 SEMS / PTCD / 无支架
  alp_ul                REAL,            -- 碱性磷酸酶 ALP（U/L）
  ggt_ul                REAL,            -- γ-谷氨酰转移酶 GGT（U/L）
  tbil_umol             REAL,            -- 血清总胆红素 TBIL（μmol/L）
  management_note       TEXT,            -- 减黄引流、换管解压与抗感染处置原话
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 5. 乙肝/丙肝病毒复制与抗病毒防线日志 */
CREATE TABLE IF NOT EXISTS hbv_antiviral_logs (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key           TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on             TEXT NOT NULL,
  hbv_dna_log           REAL,            -- 高敏 HBV-DNA 对数定量（log10 IU/mL，<20 IU/mL 记 1.00）
  alt_ul                REAL,            -- ALT（U/L）
  ast_ul                REAL,            -- AST（U/L）
  antiviral_drug_text   TEXT,            -- 恩替卡韦 ETV 0.5mg qd / 丙酚替诺福韦 TAF 25mg qd / TDF
  intervention_note     TEXT,            -- 抗病毒依从性与转氨酶波动排查原话
  org                   TEXT,
  note                  TEXT,
  is_private            INTEGER NOT NULL DEFAULT 0,
  ver                   INTEGER NOT NULL DEFAULT 1,
  superseded_by         INTEGER
);

/* 6. 靶免联合不良反应（高血压与免疫性甲减）安全日志 */
CREATE TABLE IF NOT EXISTS tk_ici_safety_logs (
  id                   INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key          TEXT NOT NULL REFERENCES subjects(profile_key),
  assessed_on          TEXT NOT NULL,
  regimen_cycle_text   TEXT,            -- 当前靶免方案与周期
  sbp_mmhg             REAL,            -- 清晨静息收缩压（mmHg）
  tsh_miu_l            REAL,            -- 血清促甲状腺激素 TSH（mIU/L）
  management_note      TEXT,            -- 降压药（氨氯地平/ARB）与优甲乐替代原话
  org                  TEXT,
  note                 TEXT,
  is_private           INTEGER NOT NULL DEFAULT 0,
  ver                  INTEGER NOT NULL DEFAULT 1,
  superseded_by        INTEGER
);

/* 7. FGFR2/IDH1 靶向高磷血症与营养肌少症随访日志 */
CREATE TABLE IF NOT EXISTS fgfr_phos_qol_logs (
  id                      INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key             TEXT NOT NULL REFERENCES subjects(profile_key),
  logged_on               TEXT NOT NULL,
  serum_phosphorus_mmol   REAL,            -- 空腹血清无机磷（mmol/L，>1.78 启动司维拉姆）
  body_weight_kg          REAL,            -- 清晨空腹干体重（kg）
  kps_score               INTEGER,         -- Karnofsky 体能评分（0–100）
  sevelamer_oct_note      TEXT,            -- 司维拉姆服药周/停药周同步停服及眼科 OCT 排查 RPED 原话
  nutrition_rehab_note    TEXT,            -- 睡前支链氨基酸 BCAA 加餐与步行康复要点
  note                    TEXT,
  is_private              INTEGER NOT NULL DEFAULT 0,
  ver                     INTEGER NOT NULL DEFAULT 1,
  superseded_by           INTEGER
);

/* ---------- 四、私密感受、复诊准备与临床试验（4） ---------- */

CREATE TABLE IF NOT EXISTS feelings_logs (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  kind          TEXT NOT NULL,   -- feel / mri_anxiety / stent_care / family
  noted_on      TEXT NOT NULL,
  topic         TEXT,            -- 复查增强 MRI 前焦虑 / 支架防堵与发热警觉 / 术后康复心绪
  body          TEXT NOT NULL,
  author        TEXT,            -- 患者 / 家属
  is_private    INTEGER NOT NULL DEFAULT 1,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS visit_prep_items (
  id                  INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key         TEXT NOT NULL REFERENCES subjects(profile_key),
  item_kind           TEXT NOT NULL, -- question / checklist / reminder
  content             TEXT NOT NULL,
  source_ref          TEXT,          -- 来源说明（如 PVE 后 sFLR 复核 / 金属支架通畅与血磷控制 / HBV-DNA 压制）
  selected_for_export INTEGER NOT NULL DEFAULT 1,
  added_on            TEXT,
  answered_on         TEXT,          -- NULL = 待问
  is_private          INTEGER NOT NULL DEFAULT 0,
  ver                 INTEGER NOT NULL DEFAULT 1,
  superseded_by       INTEGER
);

CREATE TABLE IF NOT EXISTS trials_matches (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key       TEXT NOT NULL REFERENCES subjects(profile_key),
  nct_id            TEXT NOT NULL,
  record_id         TEXT NOT NULL,
  snapshot_date     TEXT NOT NULL,
  tier_label        TEXT NOT NULL, -- 字段都对得上 / 部分对得上 / 需补充信息 / 硬性条件不满足
  matched_count     INTEGER NOT NULL DEFAULT 0,
  checked_count     INTEGER NOT NULL DEFAULT 0,
  unknown_count     INTEGER NOT NULL DEFAULT 0,
  evidence_json     TEXT,
  status_note       TEXT NOT NULL DEFAULT '登记状态，未核实',
  is_saved          INTEGER NOT NULL DEFAULT 0,
  user_track_state  TEXT,          -- 在跟 / 准备问 / 已归档
  saved_on          TEXT,
  note              TEXT,
  UNIQUE (profile_key, nct_id)
);

CREATE TABLE IF NOT EXISTS viewpoints (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  scope         TEXT,
  body          TEXT NOT NULL,
  author        TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

/* ---------- 五、资料档案、用药、医院与导入闭环（9） ---------- */

CREATE TABLE IF NOT EXISTS reports (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  report_key    TEXT,
  title         TEXT NOT NULL,
  kind          TEXT,            -- 肝胆病理与NGS / 普美显MRI与sFLR / ERCP胆道支架 / 双轨标志物与血磷
  reported_on   TEXT,
  source_state  TEXT,            -- 原件已登记 / 官方入口 / 未取得原件 / 仅题录
  key_finding   TEXT,            -- 报告原话摘录
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS hospitals (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  dept          TEXT,
  contact       TEXT,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  doc_type      TEXT,
  doc_date      TEXT,
  state         TEXT,            -- 已登记 / 已核对 / 待核对
  file_path     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  created_on    TEXT
);

CREATE TABLE IF NOT EXISTS meds (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  name          TEXT NOT NULL,
  schedule_text TEXT,            -- 处方医嘱原文照录
  since_on      TEXT,
  note          TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER
);

CREATE TABLE IF NOT EXISTS profile_facts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  fact_key      TEXT NOT NULL,
  fact_value    TEXT NOT NULL,
  fact_date     TEXT,
  is_private    INTEGER NOT NULL DEFAULT 0,
  ver           INTEGER NOT NULL DEFAULT 1,
  superseded_by INTEGER,
  UNIQUE (profile_key, fact_key, ver)
);

CREATE TABLE IF NOT EXISTS import_batches (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  profile_key   TEXT NOT NULL REFERENCES subjects(profile_key),
  imported_on   TEXT,
  source_desc   TEXT,
  status        TEXT             -- pending / partial / done / failed
);

CREATE TABLE IF NOT EXISTS import_candidates (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  target_table  TEXT NOT NULL,
  payload       TEXT NOT NULL,
  in_use        INTEGER NOT NULL DEFAULT 0,
  is_private    INTEGER NOT NULL DEFAULT 0,
  review_note   TEXT
);

CREATE TABLE IF NOT EXISTS import_conflicts (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  batch_id      INTEGER NOT NULL REFERENCES import_batches(id),
  candidate_id  INTEGER REFERENCES import_candidates(id),
  conflict_kind TEXT,            -- duplicate / unit_mismatch / method_mismatch
  detail        TEXT,
  resolved_on   TEXT
);

CREATE TABLE IF NOT EXISTS app_setting (
  key        TEXT PRIMARY KEY,
  value      TEXT,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

/* ---------- 六、查询索引 ---------- */

CREATE INDEX IF NOT EXISTS idx_lab_profile_metric ON lab_results(profile_key, metric_key, measured_on);
CREATE INDEX IF NOT EXISTS idx_hepbili_pathology_profile ON hepbili_pathology(profile_key, specimen_date);
CREATE INDEX IF NOT EXISTS idx_imaging_flr_profile ON imaging_flr_assessments(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_treatments_profile ON treatment_courses(profile_key, start_date);
CREATE INDEX IF NOT EXISTS idx_biliary_stent_profile ON biliary_stent_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_hbv_antiviral_profile ON hbv_antiviral_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_tk_ici_safety_profile ON tk_ici_safety_logs(profile_key, assessed_on);
CREATE INDEX IF NOT EXISTS idx_fgfr_phos_qol_profile ON fgfr_phos_qol_logs(profile_key, logged_on);
CREATE INDEX IF NOT EXISTS idx_feelings_profile ON feelings_logs(profile_key, noted_on, is_private);
CREATE INDEX IF NOT EXISTS idx_visits_profile ON visit_prep_items(profile_key, added_on);
CREATE INDEX IF NOT EXISTS idx_trials_profile ON trials_matches(profile_key, is_saved);
