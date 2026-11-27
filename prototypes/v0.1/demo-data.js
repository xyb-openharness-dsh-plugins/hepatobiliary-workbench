/* 肝胆癌与混合型肝胆恶性肿瘤（NCCN #16 Hepatobiliary Cancers · 小肝胆宝 HepbiliPal）演示种子（唯一同源，供原型与 SQLite 共同读取）
 * 严格声明：0 患者/家属访谈 · 0 临床审核 · 虚构合成示例。
 */
window.DEMO_DATA = {
  TODAY: '2026-11-27',
  METRIC_GROUPS: [
    { key: 'dual_tumor_markers', title: '1. 双轨肿瘤血清标志物' },
    { key: 'hepatic_lesion_burden', title: '2. 肝脏靶病灶影像负荷' },
    { key: 'liver_functional_reserve', title: '3. 肝脏储备功能' },
    { key: 'biliary_drainage_stent', title: '4. 胆汁淤积与胆道引流/支架通畅' },
    { key: 'hbv_hcv_antiviral', title: '5. 乙肝/丙肝病毒复制与抗病毒防线' },
    { key: 'flr_portal_hematology', title: '6. 残肝体积 FLR 与门脉高压血液学' },
    { key: 'tk_ici_ir_adverse', title: '7. 靶免联合不良反应' },
    { key: 'fgfr_idh_hyperphos', title: '8. FGFR2/IDH1 靶向高磷血症监测' },
    { key: 'nutrition_sarcopenia_kps', title: '9. 营养肌少症与体能评分' }
  ],
  METRIC_DEFS: [
    { key: 'SERUM_AFP', title: '血清甲胎蛋白', shortTitle: 'AFP', category: 'dual_tumor_markers', unit: 'ng/mL', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#0f5c4d', refText: '正常 <20.0 ng/mL；≥400 高度提示肝细胞分化成分，cHCC-CCA 需与 CA19-9 双轨追踪' },
    { key: 'PIVKA_II', title: '异常凝血酶原（PIVKA-II）', shortTitle: 'PIVKA-II', category: 'dual_tumor_markers', unit: 'mAU/mL', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#1b7a68', refText: '正常 <40 mAU/mL；AFP 阴性 HCC/FLHCC 及门脉癌栓敏感指标（重度梗阻性黄疸缺维生素 K 可假性升高）' },
    { key: 'CA19_9', title: '糖类抗原 19-9', shortTitle: 'CA19-9', category: 'dual_tumor_markers', unit: 'U/mL', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#2b6cb0', refText: '正常 <37.0 U/mL；胆管癌与 cHCC-CCA 胆管轨主力指标（重度梗阻性黄疸减黄后须重新标定真实基线）' },
    { key: 'CEA_LEVEL', title: '血清癌胚抗原', shortTitle: 'CEA', category: 'dual_tumor_markers', unit: 'ng/mL', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#3b82f6', refText: '正常 <5.0 ng/mL；胆管上皮轨辅助联合标志物' },

    { key: 'MRECIST_VIABLE_SLD', title: '增强影像活性靶病灶径线之和（mRECIST）', shortTitle: 'mRECIST 活性径线', category: 'hepatic_lesion_burden', unit: 'mm', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#c05621', refText: '仅测量动脉期强化活性部分；缩小 ≥30% 为 mRECIST PR，活性完全消失 0.0 mm 为 CR' },
    { key: 'PVTT_BDTT_GRADE', title: '门静脉/胆管癌栓侵犯分级（0–4级）', shortTitle: '癌栓分级', category: 'hepatic_lesion_burden', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#9b2c2c', refText: '离散 0–4 级：0=Vp0/B0 无癌栓 · 1=Vp1/B1 三级分支 · 2=Vp2/B2 二级分支 · 3=Vp3/B3 左右主干 · 4=Vp4/B4 主干' },

    { key: 'TBIL', title: '血清总胆红素', shortTitle: 'TBIL', category: 'liver_functional_reserve', unit: 'μmol/L', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#b7791f', refText: '正常 3.4–20.5 μmol/L；大范围切肝术前减黄要求 <50 μmol/L（<34.2 为 Child-Pugh 1分）' },
    { key: 'DBIL', title: '血清直接胆红素', shortTitle: 'DBIL', category: 'liver_functional_reserve', unit: 'μmol/L', decimals: 1, chartMode: 'curve', changeMode: 'pct', color: '#d97706', refText: '正常 0.0–6.8 μmol/L；DBIL/TBIL >60% 提示胆汁淤积或机械性胆道梗阻' },
    { key: 'ALB', title: '血清白蛋白', shortTitle: '白蛋白', category: 'liver_functional_reserve', unit: 'g/L', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#0369a1', refText: '正常 35.0–50.0 g/L；>35 为 Child-Pugh 1分，联合 TBIL 用于客观 ALBI 储备评估' },
    { key: 'INR_VALUE', title: '凝血酶原国际标准化比值', shortTitle: 'INR', category: 'liver_functional_reserve', unit: '比值', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#4c51bf', refText: '正常 0.85–1.15；<1.7 为 Child-Pugh 1分（梗阻性黄疸缺维生素 K 可升高，肌注 VitK1 纠正）' },
    { key: 'CHILD_PUGH_GRADE', title: 'Child-Pugh 肝功能储备分级（A/B/C 1–3级）', shortTitle: 'Child-Pugh', category: 'liver_functional_reserve', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#6b4c9a', refText: '离散 1–3 级：1=A 级(5–6分，代偿良好绿灯) · 2=B 级(7–9分，减黄/纠偏) · 3=C 级(10–15分，系统治疗禁忌)' },

    { key: 'ALP_LEVEL', title: '血清碱性磷酸酶', shortTitle: 'ALP', category: 'biliary_drainage_stent', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#7c2d12', refText: '正常 45–125 U/L；与 GGT 同步飙升提示胆道梗阻或支架胆泥淤积' },
    { key: 'GGT_LEVEL', title: '血清 γ-谷氨酰转移酶', shortTitle: 'GGT', category: 'biliary_drainage_stent', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#9a3412', refText: '正常 10–60 U/L；胆道引流减黄及支架通畅度敏感前哨指标' },
    { key: 'BILIARY_STENT_GRADE', title: '胆道引流与支架通畅分级（0–3级）', shortTitle: '支架分级', category: 'biliary_drainage_stent', unit: '级', decimals: 0, chartMode: 'dots', discrete: true, changeMode: 'abs', color: '#b91c1c', refText: '离散 0–3 级：0=自然/吻合口通畅 · 1=支架/PTCD 在位通畅 · 2=轻度淤积减慢 · 3=完全堵塞/急性胆管炎(急诊解压!)' },

    { key: 'HBV_DNA_LOG', title: '高敏乙肝病毒 DNA 对数定量', shortTitle: 'HBV-DNA', category: 'hbv_hcv_antiviral', unit: 'log10 IU/mL', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#047857', refText: '下限 <20 IU/mL（≤1.30，未检出记 1.00）；HBsAg+ 须终身 ETV/TDF/TAF 压制，反弹 ≥2.00 警惕再激活' },
    { key: 'ALT', title: '丙氨酸氨基转移酶', shortTitle: 'ALT', category: 'hbv_hcv_antiviral', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#15803d', refText: '正常 7–40 U/L；持续 >3–5×ULN 须鉴别免疫性肝炎、药物肝损与 HBV 再激活' },
    { key: 'AST', title: '天门冬氨酸氨基转移酶', shortTitle: 'AST', category: 'hbv_hcv_antiviral', unit: 'U/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#166534', refText: '正常 13–35 U/L；介入后一过性升高多在 5–7 天回落' },

    { key: 'SFLR_PCT', title: '标准残余肝体积比（三维 CT 重建）', shortTitle: 'sFLR 残肝比', category: 'flr_portal_hematology', unit: '%', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#0f766e', refText: '正常肝要求 ≥25%–30%；乙肝肝硬化切肝安全线 ≥40%–50%，不足须先行 PVE/ALPPS 促增生' },
    { key: 'PLT', title: '血小板计数', shortTitle: 'PLT', category: 'flr_portal_hematology', unit: '×10⁹/L', decimals: 0, chartMode: 'curve', changeMode: 'pct', color: '#1d4ed8', ctcaeTerm: 'Platelet count decreased', refText: '正常 100–300 ×10⁹/L；肝硬化脾亢常 50–90，<50 须升板或化疗/靶向减量' },
    { key: 'ANC', title: '中性粒细胞绝对值', shortTitle: 'ANC', category: 'flr_portal_hematology', unit: '×10⁹/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#2563eb', ctcaeTerm: 'Neutrophil count decreased', refText: '正常 1.80–6.30 ×10⁹/L；GemCis 给药前要求 ≥1.50' },
    { key: 'HB', title: '血红蛋白浓度', shortTitle: 'Hb', category: 'flr_portal_hematology', unit: 'g/L', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#c53030', ctcaeTerm: 'Anemia', refText: '正常 120–160 g/L；骤降伴黑便须警惕食管胃底静脉曲张破裂出血' },

    { key: 'SBP_MMHG', title: '清晨静息收缩压（抗血管生成监测）', shortTitle: '收缩压', category: 'tk_ici_ir_adverse', unit: 'mmHg', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#be123c', ctcaeTerm: 'Hypertension', refText: '目标 <140 mmHg；140–159 启动氨氯地平/ARB，≥160 需双联降压或暂停抗血管药' },
    { key: 'TSH_LEVEL', title: '血清促甲状腺激素（免疫毒性监测）', shortTitle: 'TSH', category: 'tk_ici_ir_adverse', unit: 'mIU/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#7e22ce', ctcaeTerm: 'Hypothyroidism', refText: '正常 0.27–4.20 mIU/L；免疫性甲减 >10 或伴 FT4 降低时补充左甲状腺素钠，无需停免疫药' },

    { key: 'SERUM_PHOSPHORUS', title: '空腹血清无机磷浓度（FGFR2 监测）', shortTitle: '空腹血磷', category: 'fgfr_idh_hyperphos', unit: 'mmol/L', decimals: 2, chartMode: 'curve', changeMode: 'abs', color: '#b45309', ctcaeTerm: 'Hyperphosphatemia', refText: '正常 0.85–1.51 mmol/L；>1.78 启动限磷饮食+司维拉姆（佩米替尼 d15–21 停药周同步停司维拉姆防低磷！）' },

    { key: 'BODY_WEIGHT_KG', title: '清晨空腹干体重（排除腹水波动）', shortTitle: '干体重', category: 'nutrition_sarcopenia_kps', unit: 'kg', decimals: 1, chartMode: 'curve', changeMode: 'abs', color: '#0369a1', refText: '睡前支链氨基酸 BCAA 加餐防肌少症；数日骤增 >2–3 kg 伴腹围增大须排查腹水' },
    { key: 'KPS_SCORE', title: 'Karnofsky 体能状态评分', shortTitle: 'KPS 评分', category: 'nutrition_sarcopenia_kps', unit: '分', decimals: 0, chartMode: 'curve', changeMode: 'abs', color: '#0f766e', refText: '90–100 分正常生活与活动，70–80 分生活自理，<60 分需协助照护' }
  ],
  TRIAL_SAMPLES: [
    {
      nctId: 'NCT03875235',
      title: '度伐利尤单抗（Durvalumab）联合吉西他滨+顺铂（GemCis）对比安慰剂+GemCis 一线治疗晚期胆道癌（肝内/肝门部/远端胆管癌及胆囊癌）的随机双盲全球 III 期研究（TOPAZ-1）',
      fullTitle: 'A Phase III Randomized, Double-Blind, Placebo-Controlled Study of Durvalumab in Combination With Gemcitabine Plus Cisplatin in Patients With First-Line Advanced Biliary Tract Cancer (TOPAZ-1)',
      conditions: ['Advanced Biliary Tract Cancer', 'Intrahepatic Cholangiocarcinoma (iCCA)', 'Perihilar Cholangiocarcinoma (Klatskin Tumor)'],
      interventions: ['Durvalumab (1500 mg) + Gemcitabine + Cisplatin', 'Placebo + Gemcitabine + Cisplatin'],
      phase: 'PHASE3',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isHepbiliSpecific: true,
      summary: '入组：≥18岁未经系统治疗的不可切除局晚期或转移性肝内/肝门部/远端胆管癌或胆囊癌，ECOG 0–1，胆道梗阻已充分引流（TBIL ≤2.0×ULN），合并慢性 HBV 者须接受稳定抗病毒治疗；排除：壶腹癌、活动性胆管炎未控制。'
    },
    {
      nctId: 'NCT06033118',
      title: 'GEMOX 化疗联合安罗替尼（Anlotinib）与信迪利单抗（Sintilimab）一线治疗晚期混合型肝细胞-胆管细胞癌（cHCC-CCA / cHCC-ICC）的中国多中心 II 期临床研究',
      fullTitle: 'Phase II Study of Gemcitabine/Oxaliplatin (GEMOX) Combined With Anlotinib and Sintilimab in Advanced Combined Hepatocellular-Cholangiocarcinoma (cHCC-ICC)',
      conditions: ['Combined Hepatocellular-Cholangiocarcinoma (cHCC-CCA)', 'Mixed Hepatocellular and Intrahepatic Cholangiocarcinoma'],
      interventions: ['GEMOX (Gemcitabine + Oxaliplatin) + Anlotinib + Sintilimab'],
      phase: 'PHASE2',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isHepbiliSpecific: true,
      summary: '入组：18–75岁经组织病理学与双表型免疫组化（HepPar-1/Arginase-1 与 CK7/CK19）确诊的不可切除或转移性混合型肝细胞-胆管细胞癌（cHCC-CCA），Child-Pugh A级或良好B级（≤7分），HBsAg+ 患者同步口服恩替卡韦/替诺福韦控制 HBV-DNA。'
    },
    {
      nctId: 'NCT03656536',
      title: '佩米替尼（Pemigatinib，选择性 FGFR1–3 抑制剂）对比吉西他滨+顺铂一线治疗携带 FGFR2 基因重排/融合的不可切除或转移性胆管癌的开放标签随机 III 期研究（FIGHT-302）',
      fullTitle: 'A Phase 3, Open-Label, Randomized, Active-Controlled, Multicenter Study to Evaluate the Efficacy and Safety of Pemigatinib Versus Gemcitabine Plus Cisplatin Chemotherapy in First-Line Treatment of Patients With Unresectable or Metastatic Cholangiocarcinoma With FGFR2 Rearrangement (FIGHT-302)',
      conditions: ['Cholangiocarcinoma With FGFR2 Fusion or Rearrangement', 'Intrahepatic Cholangiocarcinoma'],
      interventions: ['Pemigatinib (13.5 mg QD)', 'Gemcitabine + Cisplatin'],
      phase: 'PHASE3',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isHepbiliSpecific: true,
      summary: '入组：≥18岁不可切除或转移性胆管癌，经中心或本地 NGS/FISH 确认携带 FGFR2 融合或重排，基线血清无机磷 ≤ULN（≤1.51 mmol/L），眼科检查排除角膜病变或视网膜色素上皮脱离（RPED）。'
    },
    {
      nctId: 'NCT02989857',
      title: '艾伏尼布（Ivosidenib / AG-120，口服 IDH1 抑制剂）对比安慰剂治疗既往经治携带 IDH1 R132 突变的不可切除或转移性胆管癌的全球 III 期随机对照研究（ClarIDHy）',
      fullTitle: 'A Phase 3, Multicenter, Randomized, Double-Blind, Placebo-Controlled Study of AG-120 in Previously-Treated Subjects With Nonresectable or Metastatic Cholangiocarcinoma With an IDH1 Mutation (ClarIDHy)',
      conditions: ['IDH1-Mutant Cholangiocarcinoma', 'Unresectable or Metastatic Intrahepatic Cholangiocarcinoma'],
      interventions: ['Ivosidenib (500 mg QD orally)', 'Placebo (crossover permitted upon progression)'],
      phase: 'PHASE3',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'COMPLETED',
      hasChinaSite: false,
      healthyVolunteers: false,
      isHepbiliSpecific: true,
      summary: '入组：≥18岁组织学确诊胆管癌且携带 IDH1 R132C/G/H/L/S 突变，既往接受 1–2 线含吉西他滨或氟尿嘧啶方案进展，Child-Pugh A级，QTcF <450 ms。'
    },
    {
      nctId: 'NCT03764293',
      title: '卡瑞利珠单抗（Camrelizumab）联合阿帕替尼（Rivoceranib / Apatinib）对比索拉非尼一线治疗不可切除或转移性肝细胞癌（含伴门脉癌栓与 HBV 相关肝癌）的国际多中心随机 III 期研究（CARES-310）',
      fullTitle: 'A Randomized, Open-Label, International, Multicenter Phase 3 Study of Camrelizumab Plus Rivoceranib (Apatinib) Versus Sorafenib as First-Line Therapy in Patients With Unresectable Hepatocellular Carcinoma (CARES-310)',
      conditions: ['Unresectable Hepatocellular Carcinoma (HCC)', 'BCLC Stage B/C with Portal Vein Tumor Thrombus (PVTT)', 'HBV-Related Liver Cancer'],
      interventions: ['Camrelizumab (200 mg Q2W) + Rivoceranib/Apatinib (250 mg QD)', 'Sorafenib (400 mg BID)'],
      phase: 'PHASE3',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isHepbiliSpecific: true,
      summary: '入组：≥18岁不可切除或转移性 HCC（BCLC B 或 C 期，涵盖门静脉分支癌栓 Vp1–Vp3），Child-Pugh A级，胃镜排除未处理的高危食管胃底静脉曲张出血风险，HBV-DNA 经核苷酸类似物规范压制。'
    },
    {
      nctId: 'NCT04482309',
      title: '德曲妥珠单抗（Trastuzumab Deruxtecan, T-DXd，抗 HER2 ADC）用于 HER2 过表达晚期胆道恶性肿瘤（肝门部/肝内胆管癌及胆囊癌）等实体瘤的多中心 II 期研究（DESTINY-PanTumor02）',
      fullTitle: 'A Phase II, Multicenter, Open-Label Study to Evaluate the Efficacy and Safety of Trastuzumab Deruxtecan (T-DXd, DS-8201a) for the Treatment of Selected HER2-Expressing Tumors Including Biliary Tract Cancer (DESTINY-PanTumor02)',
      conditions: ['HER2-Expressing Biliary Tract Cancer (IHC 3+ or IHC 2+)', 'Perihilar and Intrahepatic Cholangiocarcinoma', 'Gallbladder Cancer'],
      interventions: ['Trastuzumab Deruxtecan (T-DXd 5.4 mg/kg IV Q3W)'],
      phase: 'PHASE2',
      rawStudyType: 'INTERVENTIONAL',
      overallStatus: 'ACTIVE_NOT_RECRUITING',
      hasChinaSite: true,
      healthyVolunteers: false,
      isHepbiliSpecific: true,
      summary: '入组：≥18岁经治局晚期或转移性胆道恶性肿瘤，免疫组化 HER2 IHC 3+ 或 IHC 2+，左室射血分数 LVEF ≥50%；排除：既往存在需要激素治疗的非感染性间质性肺病（ILD）/肺炎病史。'
    }
  ],
  profiles: [
    {
      id: 'profile-a',
      name: '周振海（模拟档案 A）',
      ageYears: 56,
      tag: 'cHCC-CCA 双表型伴 Vp2 癌栓 · 靶免+HAIC 转化 + PVE 增肝 → 右半肝 R0 切除',
      headline: '56 岁男性，混合型肝细胞-胆管细胞癌（cHCC-CCA，HepPar-1+/Arginase-1+ 与 CK7+/CK19+ 双阳性）伴门脉右前支癌栓（Vp2）及慢性乙肝肝硬化（Child-Pugh A 级，初诊 sFLR 32.0%）。全程恩替卡韦压制 HBV-DNA <20 IU/mL，经 3 周期仑伐替尼+度伐利尤单抗+FOLFOX-HAIC 转化达 mRECIST PR（86→24 mm），联合右门脉栓塞（PVE）促左残肝增生至 46.5%，顺利完成解剖性右半肝切除+肝门淋巴结清扫（R0，MPR），术后双轨标志物归零，KPS 95 分。',
      anchorDate: '2026-04-10',
      anchorLabel: '抗病毒+靶免HAIC转化启治',
      actionPlan: '【病历原话照录】解剖性右半肝切除+肝十二指肠韧带淋巴结清扫术后病理示混合型肝细胞-胆管细胞癌伴 >85% 广泛坏死（MPR），切缘阴性（R0），清扫淋巴结 0/8 枚阳性。继续终身规律空腹口服恩替卡韦 0.5 mg qd（严禁漏服或停药），术后按多学科意见行卡培他滨辅助巩固并维持优甲乐 25 μg qd；每 2–3 个月复查普美显增强 MRI、AFP+PIVKA-II+CA19-9+CEA 双轨标志物、高敏 HBV-DNA、肝功凝血及血常规。',
      dashKeys: ['SERUM_AFP', 'CA19_9', 'MRECIST_VIABLE_SLD', 'SFLR_PCT'],
      isDemo: true,
      trialPrefs: { type: 'interventional', region: 'china', subtype: 'hepbili_chcc_cca_conversion' },
      pathology: {
        specimenDate: '2026-04-08',
        anatomicalSite: '右肝前叶 S5/S8 段跨谱系肿块（86 mm）伴门静脉右前叶二级分支癌栓（Vp2）',
        whoSubtypeText: '混合型肝细胞-胆管细胞癌（Combined Hepatocellular-Cholangiocarcinoma, cHCC-CCA · WHO 5th）',
        subtypeLabel: 'cHCC-CCA 双表型（伴乙肝肝硬化 & Vp2）',
        ihcBiphenotypicText: '肝细胞分化区：HepPar-1 (+)、Arginase-1 (+)、GPC3 (+)、pCEA 毛细胆管型 (+)；胆管分化移行区：CK7 (+)、CK19 (+)、EpCAM (+)、MUC1 部分 (+)',
        molecularNgsText: 'DNA+RNA NGS：TP53 R249S、TERT 启动子 C228T、ARID1A 移码突变；FGFR2 融合 (-)、IDH1 R132 野生型、BRAF V600E (-)、HER2 IHC 1+、pMMR/MSS',
        stagingVerbatimText: 'AJCC 第 8 版 iCCA/cHCC-CCA 分期原话：cT2N0M0 II 期（伴肝内血管侵犯）；CNLC IIIa 期（伴门静脉右前支癌栓 Vp2）；Child-Pugh A 级（5 分）',
        hbvHcvBaselineText: 'HBsAg (+) >250 IU/mL，HBV-DNA 4.47×10⁴ IU/mL（4.65 log10）；胃镜示轻度食管静脉曲张（无红色征）；当日启动恩替卡韦 0.5 mg qd',
        pathologyOrg: '本市肝胆肿瘤中心病理科',
        reportRef: 'HP-2026-0408-CHCC'
      },
      imagingFlrAssessments: [
        { assessedOn: '2026-04-10', timepointLabel: '首诊基线', modalityText: '普美显增强 MRI + 三维 CT 肝体积重建', viableSldMm: 86.0, pvttBdttGrade: 2, sflrPct: 32.0, biliaryStentGrade: 0, childPughVerbatim: 'Child-Pugh A 级（5 分）', reportNoteVerbatim: '右肝 S5/S8 肿块强化径线 86.0 mm，门脉右前支二级分支癌栓 Vp2，左半肝 sFLR 32.0%（低于肝硬化 40% 安全线）。', imagingOrg: '肝胆影像中心' },
        { assessedOn: '2026-06-18', timepointLabel: '转化 C3 评估', modalityText: '普美显增强 MRI', viableSldMm: 28.0, pvttBdttGrade: 1, sflrPct: 34.5, biliaryStentGrade: 0, childPughVerbatim: 'Child-Pugh A 级（5 分）', reportNoteVerbatim: '肿瘤内部大面积无强化坏死，活性强化径线缩至 28.0 mm（mRECIST PR，缩小 67%），癌栓回缩至三级细分支机化（Vp1）。', imagingOrg: '肝胆影像中心' },
        { assessedOn: '2026-08-05', timepointLabel: 'PVE 术后 3 周', modalityText: '三维 CT 肝体积重建 + 增强 MRI + ICG R15', viableSldMm: 24.0, pvttBdttGrade: 1, sflrPct: 46.5, biliaryStentGrade: 0, childPughVerbatim: 'Child-Pugh A 级（5 分），ICG R15 6.8%', reportNoteVerbatim: '右门静脉栓塞术 PVE 第 21 天，左半肝标准残肝体积比 sFLR 增生至 46.5%（跨过 ≥40% 肝硬化切肝红线），左门脉主干洁净。', imagingOrg: '肝胆外科 MDT' },
        { assessedOn: '2026-09-20', timepointLabel: '右半肝切除术后 1 月', modalityText: '普美显增强 MRI', viableSldMm: 0.0, pvttBdttGrade: 0, sflrPct: 68.0, biliaryStentGrade: 0, childPughVerbatim: 'Child-Pugh A 级（5 分）', reportNoteVerbatim: '右半肝切除术后改变，残余左肝再生良好（68.0%），未见活性肿瘤及癌栓（Vp0），无胸腹水。', imagingOrg: '肝胆影像中心' },
        { assessedOn: '2026-11-22', timepointLabel: '术后 3 月辅助随访', modalityText: '普美显增强 MRI + 胸部 CT', viableSldMm: 0.0, pvttBdttGrade: 0, sflrPct: 76.5, biliaryStentGrade: 0, childPughVerbatim: 'Child-Pugh A 级（5 分）', reportNoteVerbatim: '持续无瘤状态（NED），残肝再生至 76.5%，肺部未见转移灶。', imagingOrg: '肝胆影像中心' }
      ],
      treatments: [
        { courseKind: 'locoregional_tace_haic_y90', title: '靶免 + FOLFOX-HAIC 转化（3周期）', regimenText: '恩替卡韦 0.5mg qd + 仑伐替尼 12mg qd + 度伐利尤单抗 1500mg q3w + FOLFOX-HAIC（奥沙利铂 85mg/m² + 5-FU 2400mg/m² 动脉灌注 46h）× 3 周期', startDate: '2026-04-12', endDate: '2026-06-25', cycleCount: 3, cumulativeNote: '活性病灶 86→28 mm 达 mRECIST PR，门脉癌栓退至 Vp1', statusText: '已完成', org: '肝胆介入与肿瘤内科' },
        { courseKind: 'surgery_hepatectomy_pve_alpps', title: '右门静脉栓塞术（PVE）促残肝增生', regimenText: '经皮经肝右门静脉栓塞术（PVE）阻断右支门脉血流，停用仑伐替尼洗脱待手术', startDate: '2026-07-15', endDate: '2026-08-05', cycleCount: 1, cumulativeNote: 'PVE 后 21 天 sFLR 由 34.5% 跃升至 46.5%', statusText: '已完成', org: '肝胆外科' },
        { courseKind: 'surgery_hepatectomy_pve_alpps', title: '解剖性右半肝切除 + 肝门淋巴结清扫', regimenText: '解剖性右半肝切除 + 第 8/12 组肝十二指肠韧带淋巴结清扫（0/8 枚阳性，R0 切缘，广泛坏死 >85% MPR），术后未发生 PHLF', startDate: '2026-08-18', endDate: '2026-08-29', cycleCount: 1, cumulativeNote: 'R0 根治切除，术后第 5 天 TBIL/INR 正常', statusText: '已完成', org: '肝胆外科' },
        { courseKind: 'surgery_hepatectomy_pve_alpps', title: '术后卡培他滨辅助巩固（BILCAP 模式）', regimenText: '卡培他滨 1250 mg/m² po bid d1–14, q21d 辅助巩固 + 恩替卡韦 0.5mg qd 终身维持 + 优甲乐 25μg qd', startDate: '2026-09-25', endDate: null, cycleCount: 3, cumulativeNote: '双轨标志物持续正常，耐受良好', statusText: '进行中', org: '肝胆肿瘤内科' }
      ],
      biliaryStentLogs: [
        { loggedOn: '2026-04-10', biliaryStentGrade: 0, stentTypeText: '无支架（自然通畅）', alpUl: 168, ggtUl: 142, tbilUmol: 18.6, managementNote: '外周右肝肿块未压迫肝门汇合部，胆道自然通畅。', org: '肝胆外科' },
        { loggedOn: '2026-09-20', biliaryStentGrade: 0, stentTypeText: '无支架（左肝管自然通畅）', alpUl: 112, ggtUl: 68, tbilUmol: 22.8, managementNote: '右半肝切除术后左肝管及胆总管自然通畅，无胆漏及胆管狭窄。', org: '肝胆外科' },
        { loggedOn: '2026-11-22', biliaryStentGrade: 0, stentTypeText: '无支架（自然通畅）', alpUl: 92, ggtUl: 46, tbilUmol: 15.4, managementNote: '胆酶完全恢复正常。', org: '肝胆内科' }
      ],
      hbvAntiviralLogs: [
        { loggedOn: '2026-04-10', hbvDnaLog: 4.65, altUl: 58, astUl: 64, antiviralDrugText: '恩替卡韦（ETV）0.5 mg po qd 空腹', interventionNote: '初诊 HBsAg+ 且 HBV-DNA 4.47×10⁴ IU/mL，抗肿瘤治疗当日同步启动一线强效低耐药恩替卡韦。', org: '感染肝病科' },
        { loggedOn: '2026-06-18', hbvDnaLog: 1.45, altUl: 42, astUl: 46, antiviralDrugText: '恩替卡韦 0.5 mg po qd', interventionNote: 'HAIC+靶免 C3 后 HBV-DNA 迅速下降 >3.2-log（28 IU/mL），未发生再激活。', org: '感染肝病科' },
        { loggedOn: '2026-08-05', hbvDnaLog: 1.00, altUl: 29, astUl: 31, antiviralDrugText: '恩替卡韦 0.5 mg po qd', interventionNote: '超高敏 PCR 转阴（<20 IU/mL，记 1.00 log10），具备安全切肝病毒学条件。', org: '感染肝病科' },
        { loggedOn: '2026-11-22', hbvDnaLog: 1.00, altUl: 24, astUl: 26, antiviralDrugText: '恩替卡韦 0.5 mg po qd（终身不断药）', interventionNote: '术后持续阴性，转氨酶完全正常。', org: '感染肝病科' }
      ],
      tkIciSafetyLogs: [
        { assessedOn: '2026-04-10', regimenCycleText: '基线', sbpMmhg: 124, tshMiuL: 2.15, managementNote: '基线血压与甲状腺功能正常。', org: '肝胆肿瘤内科' },
        { assessedOn: '2026-06-18', regimenCycleText: '仑伐替尼+度伐利尤单抗 C3', sbpMmhg: 152, tshMiuL: 9.80, managementNote: '出现抗血管 2 级高血压（152 mmHg）加氨氯地平 5 mg qd；免疫相关亚临床甲减（TSH 9.80）启动优甲乐 25 μg qd，不停免疫药。', org: '肝胆肿瘤内科' },
        { assessedOn: '2026-11-22', regimenCycleText: '术后随访期', sbpMmhg: 120, tshMiuL: 2.80, managementNote: '停仑伐替尼后血压稳于 120 mmHg，优甲乐维持下 TSH 2.80 mIU/L。', org: '肝胆肿瘤内科' }
      ],
      fgfrPhosQolLogs: [
        { loggedOn: '2026-04-10', serumPhosphorusMmol: 1.12, bodyWeightKg: 69.5, kpsScore: 80, sevelamerOctNote: '未用 FGFR2 抑制剂，血磷正常。', nutritionRehabNote: '睡前支链氨基酸 BCAA 夜间加餐防肌少症。', note: '基线营养评估' },
        { loggedOn: '2026-09-20', serumPhosphorusMmol: 1.08, bodyWeightKg: 66.4, kpsScore: 85, sevelamerOctNote: '血磷正常。', nutritionRehabNote: '切肝术后 1 月轻度降重，加强高蛋白与睡前加餐。', note: '术后康复' },
        { loggedOn: '2026-11-22', serumPhosphorusMmol: 1.16, bodyWeightKg: 68.8, kpsScore: 95, sevelamerOctNote: '血磷正常。', nutritionRehabNote: '干体重回升至 68.8 kg，每日步行 5000 步，KPS 95 分。', note: '术后 3 月' }
      ],
      labs: [
        { metricKey: 'SERUM_AFP', date: '2026-04-10', carePhase: '首诊基线', value: 685.0, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'SERUM_AFP', date: '2026-06-18', carePhase: '转化 C3', value: 64.5, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'SERUM_AFP', date: '2026-08-05', carePhase: 'PVE 后术前', value: 22.8, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'SERUM_AFP', date: '2026-09-20', carePhase: '术后 1 月', value: 5.8, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'SERUM_AFP', date: '2026-11-22', carePhase: '术后 3 月', value: 4.6, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆肿瘤中心' },

        { metricKey: 'PIVKA_II', date: '2026-04-10', carePhase: '首诊基线', value: 1420, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'PIVKA_II', date: '2026-06-18', carePhase: '转化 C3', value: 135, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'PIVKA_II', date: '2026-08-05', carePhase: 'PVE 后术前', value: 48, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'PIVKA_II', date: '2026-09-20', carePhase: '术后 1 月', value: 26, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'PIVKA_II', date: '2026-11-22', carePhase: '术后 3 月', value: 24, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆肿瘤中心' },

        { metricKey: 'CA19_9', date: '2026-04-10', carePhase: '首诊基线', value: 468.0, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'CA19_9', date: '2026-06-18', carePhase: '转化 C3', value: 78.0, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'CA19_9', date: '2026-08-05', carePhase: 'PVE 后术前', value: 41.5, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'CA19_9', date: '2026-09-20', carePhase: '术后 1 月', value: 24.0, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'CA19_9', date: '2026-11-22', carePhase: '术后 3 月', value: 21.5, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆肿瘤中心' },

        { metricKey: 'CEA_LEVEL', date: '2026-04-10', carePhase: '首诊基线', value: 11.8, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'CEA_LEVEL', date: '2026-06-18', carePhase: '转化 C3', value: 4.2, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'CEA_LEVEL', date: '2026-08-05', carePhase: 'PVE 后术前', value: 3.1, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'CEA_LEVEL', date: '2026-09-20', carePhase: '术后 1 月', value: 2.3, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆肿瘤中心' },
        { metricKey: 'CEA_LEVEL', date: '2026-11-22', carePhase: '术后 3 月', value: 2.1, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆肿瘤中心' },

        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-04-10', carePhase: '首诊基线', value: 86.0, unit: 'mm', method: '普美显 MRI', org: '肝胆影像中心' },
        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-06-18', carePhase: '转化 C3', value: 28.0, unit: 'mm', method: '普美显 MRI', org: '肝胆影像中心' },
        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-08-05', carePhase: 'PVE 后术前', value: 24.0, unit: 'mm', method: '普美显 MRI', org: '肝胆影像中心' },
        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-09-20', carePhase: '术后 1 月', value: 0.0, unit: 'mm', method: '普美显 MRI', org: '肝胆影像中心' },
        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-11-22', carePhase: '术后 3 月', value: 0.0, unit: 'mm', method: '普美显 MRI', org: '肝胆影像中心' },

        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-04-10', carePhase: '首诊基线', value: 2, unit: '级', method: '普美显 MRI', org: '肝胆影像中心', note: 'Vp2 右前支二级癌栓' },
        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-06-18', carePhase: '转化 C3', value: 1, unit: '级', method: '普美显 MRI', org: '肝胆影像中心', note: '回缩至 Vp1 细分支机化' },
        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-08-05', carePhase: 'PVE 后术前', value: 1, unit: '级', method: '普美显 MRI', org: '肝胆影像中心' },
        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-09-20', carePhase: '术后 1 月', value: 0, unit: '级', method: '普美显 MRI', org: '肝胆影像中心', note: 'Vp0 无癌栓' },
        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-11-22', carePhase: '术后 3 月', value: 0, unit: '级', method: '普美显 MRI', org: '肝胆影像中心' },

        { metricKey: 'TBIL', date: '2026-04-10', carePhase: '首诊基线', value: 18.6, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'TBIL', date: '2026-06-18', carePhase: '转化 C3', value: 21.4, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'TBIL', date: '2026-08-05', carePhase: 'PVE 后术前', value: 17.2, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'TBIL', date: '2026-09-20', carePhase: '术后 1 月', value: 22.8, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'TBIL', date: '2026-11-22', carePhase: '术后 3 月', value: 15.4, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆肿瘤中心' },

        { metricKey: 'DBIL', date: '2026-04-10', carePhase: '首诊基线', value: 6.2, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'DBIL', date: '2026-06-18', carePhase: '转化 C3', value: 7.5, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'DBIL', date: '2026-08-05', carePhase: 'PVE 后术前', value: 5.8, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'DBIL', date: '2026-09-20', carePhase: '术后 1 月', value: 8.1, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'DBIL', date: '2026-11-22', carePhase: '术后 3 月', value: 5.1, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆肿瘤中心' },

        { metricKey: 'ALB', date: '2026-04-10', carePhase: '首诊基线', value: 39.5, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALB', date: '2026-06-18', carePhase: '转化 C3', value: 38.2, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALB', date: '2026-08-05', carePhase: 'PVE 后术前', value: 40.6, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALB', date: '2026-09-20', carePhase: '术后 1 月', value: 37.8, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALB', date: '2026-11-22', carePhase: '术后 3 月', value: 42.5, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆肿瘤中心' },

        { metricKey: 'INR_VALUE', date: '2026-04-10', carePhase: '首诊基线', value: 1.08, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'INR_VALUE', date: '2026-06-18', carePhase: '转化 C3', value: 1.12, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'INR_VALUE', date: '2026-08-05', carePhase: 'PVE 后术前', value: 1.06, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'INR_VALUE', date: '2026-09-20', carePhase: '术后 1 月', value: 1.14, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'INR_VALUE', date: '2026-11-22', carePhase: '术后 3 月', value: 1.04, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆肿瘤中心' },

        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-04-10', carePhase: '首诊基线', value: 1, unit: '级', method: '临床评估', org: '肝胆肿瘤中心', note: 'Child-Pugh A级 5分' },
        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-06-18', carePhase: '转化 C3', value: 1, unit: '级', method: '临床评估', org: '肝胆肿瘤中心' },
        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-08-05', carePhase: 'PVE 后术前', value: 1, unit: '级', method: '临床评估', org: '肝胆肿瘤中心' },
        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-09-20', carePhase: '术后 1 月', value: 1, unit: '级', method: '临床评估', org: '肝胆肿瘤中心' },
        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-11-22', carePhase: '术后 3 月', value: 1, unit: '级', method: '临床评估', org: '肝胆肿瘤中心' },

        { metricKey: 'ALP_LEVEL', date: '2026-04-10', carePhase: '首诊基线', value: 168, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALP_LEVEL', date: '2026-06-18', carePhase: '转化 C3', value: 124, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALP_LEVEL', date: '2026-08-05', carePhase: 'PVE 后术前', value: 118, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALP_LEVEL', date: '2026-09-20', carePhase: '术后 1 月', value: 112, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALP_LEVEL', date: '2026-11-22', carePhase: '术后 3 月', value: 92, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆肿瘤中心' },

        { metricKey: 'GGT_LEVEL', date: '2026-04-10', carePhase: '首诊基线', value: 142, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'GGT_LEVEL', date: '2026-06-18', carePhase: '转化 C3', value: 96, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'GGT_LEVEL', date: '2026-08-05', carePhase: 'PVE 后术前', value: 85, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'GGT_LEVEL', date: '2026-09-20', carePhase: '术后 1 月', value: 68, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'GGT_LEVEL', date: '2026-11-22', carePhase: '术后 3 月', value: 46, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆肿瘤中心' },

        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-04-10', carePhase: '首诊基线', value: 0, unit: '级', method: '胆道评估', org: '肝胆外科' },
        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-06-18', carePhase: '转化 C3', value: 0, unit: '级', method: '胆道评估', org: '肝胆外科' },
        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-08-05', carePhase: 'PVE 后术前', value: 0, unit: '级', method: '胆道评估', org: '肝胆外科' },
        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-09-20', carePhase: '术后 1 月', value: 0, unit: '级', method: '胆道评估', org: '肝胆外科' },
        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-11-22', carePhase: '术后 3 月', value: 0, unit: '级', method: '胆道评估', org: '肝胆外科' },

        { metricKey: 'HBV_DNA_LOG', date: '2026-04-10', carePhase: '首诊基线', value: 4.65, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },
        { metricKey: 'HBV_DNA_LOG', date: '2026-06-18', carePhase: '转化 C3', value: 1.45, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },
        { metricKey: 'HBV_DNA_LOG', date: '2026-08-05', carePhase: 'PVE 后术前', value: 1.00, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科', note: '<20 IU/mL 完全转阴' },
        { metricKey: 'HBV_DNA_LOG', date: '2026-09-20', carePhase: '术后 1 月', value: 1.00, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },
        { metricKey: 'HBV_DNA_LOG', date: '2026-11-22', carePhase: '术后 3 月', value: 1.00, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },

        { metricKey: 'ALT', date: '2026-04-10', carePhase: '首诊基线', value: 58, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALT', date: '2026-06-18', carePhase: '转化 C3', value: 42, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALT', date: '2026-08-05', carePhase: 'PVE 后术前', value: 29, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALT', date: '2026-09-20', carePhase: '术后 1 月', value: 36, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'ALT', date: '2026-11-22', carePhase: '术后 3 月', value: 24, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆肿瘤中心' },

        { metricKey: 'AST', date: '2026-04-10', carePhase: '首诊基线', value: 64, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'AST', date: '2026-06-18', carePhase: '转化 C3', value: 46, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'AST', date: '2026-08-05', carePhase: 'PVE 后术前', value: 31, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'AST', date: '2026-09-20', carePhase: '术后 1 月', value: 34, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆肿瘤中心' },
        { metricKey: 'AST', date: '2026-11-22', carePhase: '术后 3 月', value: 26, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆肿瘤中心' },

        { metricKey: 'SFLR_PCT', date: '2026-04-10', carePhase: '首诊基线', value: 32.0, unit: '%', refLow: 40, refHigh: 100, method: '三维 CT 肝体积', org: '肝胆外科', note: '不足肝硬化 40% 安全线' },
        { metricKey: 'SFLR_PCT', date: '2026-06-18', carePhase: '转化 C3', value: 34.5, unit: '%', refLow: 40, refHigh: 100, method: '三维 CT 肝体积', org: '肝胆外科' },
        { metricKey: 'SFLR_PCT', date: '2026-08-05', carePhase: 'PVE 后术前', value: 46.5, unit: '%', refLow: 40, refHigh: 100, method: '三维 CT 肝体积', org: '肝胆外科', note: 'PVE 促增生跨过 40% 红线' },
        { metricKey: 'SFLR_PCT', date: '2026-09-20', carePhase: '术后 1 月', value: 68.0, unit: '%', refLow: 40, refHigh: 100, method: '三维 CT 肝体积', org: '肝胆外科' },
        { metricKey: 'SFLR_PCT', date: '2026-11-22', carePhase: '术后 3 月', value: 76.5, unit: '%', refLow: 40, refHigh: 100, method: '三维 CT 肝体积', org: '肝胆外科' },

        { metricKey: 'PLT', date: '2026-04-10', carePhase: '首诊基线', value: 96, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'PLT', date: '2026-06-18', carePhase: '转化 C3', value: 88, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'PLT', date: '2026-08-05', carePhase: 'PVE 后术前', value: 104, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'PLT', date: '2026-09-20', carePhase: '术后 1 月', value: 118, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'PLT', date: '2026-11-22', carePhase: '术后 3 月', value: 126, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆肿瘤中心' },

        { metricKey: 'ANC', date: '2026-04-10', carePhase: '首诊基线', value: 2.85, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'ANC', date: '2026-06-18', carePhase: '转化 C3', value: 2.10, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'ANC', date: '2026-08-05', carePhase: 'PVE 后术前', value: 2.95, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'ANC', date: '2026-09-20', carePhase: '术后 1 月', value: 3.20, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'ANC', date: '2026-11-22', carePhase: '术后 3 月', value: 3.45, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆肿瘤中心' },

        { metricKey: 'HB', date: '2026-04-10', carePhase: '首诊基线', value: 134, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'HB', date: '2026-06-18', carePhase: '转化 C3', value: 126, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'HB', date: '2026-08-05', carePhase: 'PVE 后术前', value: 130, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'HB', date: '2026-09-20', carePhase: '术后 1 月', value: 122, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆肿瘤中心' },
        { metricKey: 'HB', date: '2026-11-22', carePhase: '术后 3 月', value: 138, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆肿瘤中心' },

        { metricKey: 'SBP_MMHG', date: '2026-04-10', carePhase: '首诊基线', value: 124, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },
        { metricKey: 'SBP_MMHG', date: '2026-06-18', carePhase: '转化 C3', value: 152, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录', note: '加用氨氯地平 5mg qd' },
        { metricKey: 'SBP_MMHG', date: '2026-08-05', carePhase: 'PVE 后术前', value: 128, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },
        { metricKey: 'SBP_MMHG', date: '2026-09-20', carePhase: '术后 1 月', value: 122, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },
        { metricKey: 'SBP_MMHG', date: '2026-11-22', carePhase: '术后 3 月', value: 120, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },

        { metricKey: 'TSH_LEVEL', date: '2026-04-10', carePhase: '首诊基线', value: 2.15, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆肿瘤中心' },
        { metricKey: 'TSH_LEVEL', date: '2026-06-18', carePhase: '转化 C3', value: 9.80, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆肿瘤中心', note: '启动优甲乐 25μg qd' },
        { metricKey: 'TSH_LEVEL', date: '2026-08-05', carePhase: 'PVE 后术前', value: 4.10, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆肿瘤中心' },
        { metricKey: 'TSH_LEVEL', date: '2026-09-20', carePhase: '术后 1 月', value: 3.25, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆肿瘤中心' },
        { metricKey: 'TSH_LEVEL', date: '2026-11-22', carePhase: '术后 3 月', value: 2.80, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆肿瘤中心' },

        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-04-10', carePhase: '首诊基线', value: 1.12, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆肿瘤中心' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-06-18', carePhase: '转化 C3', value: 1.18, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆肿瘤中心' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-08-05', carePhase: 'PVE 后术前', value: 1.15, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆肿瘤中心' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-09-20', carePhase: '术后 1 月', value: 1.08, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆肿瘤中心' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-11-22', carePhase: '术后 3 月', value: 1.16, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆肿瘤中心' },

        { metricKey: 'BODY_WEIGHT_KG', date: '2026-04-10', carePhase: '首诊基线', value: 69.5, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },
        { metricKey: 'BODY_WEIGHT_KG', date: '2026-06-18', carePhase: '转化 C3', value: 68.2, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },
        { metricKey: 'BODY_WEIGHT_KG', date: '2026-08-05', carePhase: 'PVE 后术前', value: 69.0, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },
        { metricKey: 'BODY_WEIGHT_KG', date: '2026-09-20', carePhase: '术后 1 月', value: 66.4, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },
        { metricKey: 'BODY_WEIGHT_KG', date: '2026-11-22', carePhase: '术后 3 月', value: 68.8, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },

        { metricKey: 'KPS_SCORE', date: '2026-04-10', carePhase: '首诊基线', value: 80, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆肿瘤内科' },
        { metricKey: 'KPS_SCORE', date: '2026-06-18', carePhase: '转化 C3', value: 85, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆肿瘤内科' },
        { metricKey: 'KPS_SCORE', date: '2026-08-05', carePhase: 'PVE 后术前', value: 90, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆外科' },
        { metricKey: 'KPS_SCORE', date: '2026-09-20', carePhase: '术后 1 月', value: 85, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆外科' },
        { metricKey: 'KPS_SCORE', date: '2026-11-22', carePhase: '术后 3 月', value: 95, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆肿瘤内科' }
      ],
      meds: [
        { name: '恩替卡韦分散片（Entecavir）', schedule: '0.5 mg po qd 空腹（餐前/餐后 2 小时）', since: '2026-04-10', note: 'HBsAg+ 终身强效抗病毒，严禁漏服或擅自停药' },
        { name: '卡培他滨片（Capecitabine）', schedule: '1250 mg/m² po bid d1–14, q21d（BILCAP 辅助巩固）', since: '2026-09-25', note: '注意手足皮肤保湿防裂及血常规复查' },
        { name: '左甲状腺素钠片（优甲乐）', schedule: '25 μg po qd 晨起空腹', since: '2026-06-18', note: '免疫相关亚临床甲减替代，当前 TSH 2.80 mIU/L' }
      ],
      visitPrep: [
        { kind: 'question', content: '卡培他滨术后辅助已完成 3 周期，是否按 BILCAP 满 8 周期继续巩固还是 6 周期评估？', sourceRef: '术后辅助巩固计划', selectedForExport: true, addedOn: '2026-11-24' },
        { kind: 'checklist', content: '携带 11-22 普美显增强 MRI 光盘、AFP+PIVKA-II+CA19-9+CEA 双轨化验单及高敏 HBV-DNA（<20 IU/mL）报告', sourceRef: '术后 3 月复查资料', selectedForExport: true, addedOn: '2026-11-24' },
        { kind: 'reminder', content: '恩替卡韦终身空腹服用，任何时候不得擅自停药防乙肝再激活', sourceRef: 'HBV 防再激活红线', selectedForExport: true, addedOn: '2026-11-24' }
      ],
      feelings: [
        { kind: 'feel', notedOn: '2026-08-04', topic: 'PVE 术前等待残肝长大的焦虑', body: '等待 3 周三维 CT 复测 sFLR 时每天都担心长不够 40%，看到 46.5% 获准手术那一刻终于踏实。', author: '患者本人', private: true },
        { kind: 'family', notedOn: '2026-11-22', topic: '术后 3 月复查全绿的欣慰', body: '双轨四项标志物全部回到正常参考值，夜里坚持喝支链氨基酸加餐，体重也稳步长回来了。', author: '家属', private: true }
      ],
      reports: [
        { reportKey: 'RPT-A-01', title: '右肝穿刺双表型病理与 DNA+RNA NGS 报告', kind: '肝胆病理与NGS', reportedOn: '2026-04-08', sourceState: '原件已登记', keyFinding: 'cHCC-CCA（HepPar-1+/Arginase-1+ 与 CK7+/CK19+ 共表达）；TP53/TERT/ARID1A；HBsAg+ HBV-DNA 4.65 log10' },
        { reportKey: 'RPT-A-02', title: 'PVE 术后第 21 天三维 CT 肝体积与普美显 MRI', kind: '普美显MRI与sFLR', reportedOn: '2026-08-05', sourceState: '原件已登记', keyFinding: 'sFLR 由 32.0% 增生至 46.5%，mRECIST 活性径线 24.0 mm（PR），癌栓回缩至 Vp1' },
        { reportKey: 'RPT-A-03', title: '解剖性右半肝切除术后大病理与术后 3 月复查', kind: '手术病理与双轨标志物', reportedOn: '2026-11-22', sourceState: '原件已登记', keyFinding: 'R0 切除（>85% 坏死 MPR），淋巴结 0/8；AFP 4.6 / PIVKA-II 24 / CA19-9 21.5 / HBV-DNA <20 IU/mL' }
      ],
      docs: [
        { name: '2026-04-08_cHCC-CCA双表型病理与NGS报告.pdf', docType: '病理/NGS原件', docDate: '2026-04-08', state: '已核对' },
        { name: '2026-08-05_PVE后三维CT残肝体积46.5%报告.pdf', docType: '影像评估', docDate: '2026-08-05', state: '已核对' },
        { name: '2026-11-22_术后3月普美显MRI与双轨标志物.pdf', docType: '复查总汇', docDate: '2026-11-22', state: '已核对' }
      ],
      hospitals: [
        { name: '本市肝胆肿瘤中心', dept: '肝胆外科 / 肝胆肿瘤内科 MDT', contact: '肝胆随访专病门诊' }
      ],
      savedTrials: [
        { nctId: 'NCT06033118', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: '登记状态，未核实' }
      ]
    },
    {
      id: 'profile-b',
      name: '沈秋月（模拟档案 B）',
      ageYears: 49,
      tag: 'Klatskin IIIb/iCCA 伴 FGFR2::BICC1 融合 · 金属支架畅通 + 佩米替尼深度缓解',
      headline: '49 岁女性，肝门部延伸左叶浸润型胆管癌（Bismuth-Corlette IIIb 型，cT3N1M1 IV 期，NGS 检出 FGFR2::BICC1 融合，HBcAb+ 隐匿性乙肝背景）。初诊重度梗阻性黄疸（TBIL 168.5 μmol/L）经 ERCP 双支架精准减黄逆转回 Child-Pugh A 级后行一线 TOPAZ-1 方案；8 月塑料支架堵塞并发急性胆管炎且病灶进展，急诊更换全覆膜金属支架（SEMS）解压后二线切入佩米替尼（13.5 mg d1–14, q21d），靶病灶缩退 72%（68→19 mm），配合司维拉姆闭环管理在靶高磷血症（2.04→1.42 mmol/L），KPS 90 分。',
      anchorDate: '2026-04-12',
      anchorLabel: 'ERCP 减黄与系统治疗起点',
      actionPlan: '【病历原话照录】二线佩米替尼 13.5 mg qd（服 14 天停 7 天）第 4 周期复查增强 MRI 靶病灶持续深度部分缓解（19.0 mm），双侧胆道金属支架（SEMS）在位引流通畅。注意：1) 服药周（d1–14）严格执行低磷饮食并随餐嚼服碳酸司维拉姆 800 mg tid，第 3 周停药间歇期（d15–21）必须同步停服司维拉姆防反跳性低磷，每周期 d14 复查空腹血磷；2) 每 2 周期眼科复查眼底 OCT 排查浆液性视网膜脱离；3) 继续每日随餐富马酸丙酚替诺福韦（TAF）25 mg 防 HBV 再激活；4) 如出现寒战高热（>38.5℃）、右上腹痛或尿色深黄，立即急诊排查金属支架再狭窄/急性胆管炎。',
      dashKeys: ['CA19_9', 'TBIL', 'BILIARY_STENT_GRADE', 'SERUM_PHOSPHORUS'],
      isDemo: true,
      trialPrefs: { type: 'interventional', region: 'china', subtype: 'hepbili_fgfr2_idh1_her2' },
      pathology: {
        specimenDate: '2026-04-11',
        anatomicalSite: '左右肝管汇合部延伸至左侧二级胆管（Bismuth-Corlette IIIb 型）伴左叶浸润及双肺微转移',
        whoSubtypeText: '肝门部/肝内浸润型中分化胆管细胞癌（pCCA / iCCA · WHO 5th）',
        subtypeLabel: 'Klatskin IIIb/iCCA（FGFR2::BICC1 融合）',
        ihcBiphenotypicText: 'CK7 (+)、CK19 (+)、MUC1 (+)、S100P (+)、CA19-9 (+)；HepPar-1 (-)、Arginase-1 (-)、GPC3 (-)',
        molecularNgsText: 'DNA+RNA NGS：检出 FGFR2::BICC1 框内融合（10号染色体融合断点清晰）+ BAP1 失活突变；IDH1/2 野生型、BRAF V600E (-)、HER2 IHC 1+、pMMR/MSS',
        stagingVerbatimText: 'AJCC 第 8 版肝门部胆管癌分期原话：cT3N1M1 IV 期（Bismuth-Corlette IIIb 型，伴肝门淋巴结转移及双肺微小结节转移）',
        hbvHcvBaselineText: 'HBsAg (-)、HBcAb (+)、HBsAb (+)，高敏 HBV-DNA <20 IU/mL（隐匿性既往感染）；启治 GemCis+免疫前启动 TAF 25 mg qd 预防性抗病毒',
        pathologyOrg: '区域肝胆胰中心病理科',
        reportRef: 'HP-2026-0411-BTC'
      },
      imagingFlrAssessments: [
        { assessedOn: '2026-04-12', timepointLabel: '首诊重度黄疸基线', modalityText: '增强 MRI + MRCP', viableSldMm: 58.0, pvttBdttGrade: 2, sflrPct: 54.0, biliaryStentGrade: 3, childPughVerbatim: 'Child-Pugh B 级（8 分，重度梗阻性黄疸）', reportNoteVerbatim: '左右肝管汇合部至左侧二级胆管狭窄梗阻（B2 管腔癌栓），肝内胆管显著扩张，拟先行 ERCP 减黄后启治。', imagingOrg: '肝胆胰影像科' },
        { assessedOn: '2026-05-04', timepointLabel: 'ERCP 减黄达标', modalityText: '增强 MRI + 胆道造影', viableSldMm: 58.0, pvttBdttGrade: 2, sflrPct: 54.0, biliaryStentGrade: 1, childPughVerbatim: 'Child-Pugh A 级（5 分，减黄逆转达标）', reportNoteVerbatim: '双侧塑料支架在位引流通畅，TBIL 降至 26.4 μmol/L，获准启动 TOPAZ-1 方案。', imagingOrg: '肝胆胰影像科' },
        { assessedOn: '2026-08-10', timepointLabel: '支架堵塞伴一线进展', modalityText: '急诊腹部 CT + MRCP', viableSldMm: 68.0, pvttBdttGrade: 2, sflrPct: 52.5, biliaryStentGrade: 3, childPughVerbatim: 'Child-Pugh B 级（7 分，急性胆管炎）', reportNoteVerbatim: '塑料支架胆泥堵塞伴寒战高热 38.9℃，肝内病灶增大至 68.0 mm（PD）；急诊更换双侧自膨式金属支架（SEMS）。', imagingOrg: '急诊内镜中心' },
        { assessedOn: '2026-09-25', timepointLabel: '佩米替尼 C1–C2 评估', modalityText: '增强 MRI', viableSldMm: 28.5, pvttBdttGrade: 1, sflrPct: 55.0, biliaryStentGrade: 1, childPughVerbatim: 'Child-Pugh A 级（5 分）', reportNoteVerbatim: '靶病灶由 68.0 mm 骤缩至 28.5 mm（迅速达 PR！），金属支架 SEMS 在位畅通。', imagingOrg: '肝胆胰影像科' },
        { assessedOn: '2026-11-24', timepointLabel: '佩米替尼 C4 复查', modalityText: '增强 MRI + 眼科 OCT', viableSldMm: 19.0, pvttBdttGrade: 1, sflrPct: 56.5, biliaryStentGrade: 1, childPughVerbatim: 'Child-Pugh A 级（5 分）', reportNoteVerbatim: '靶病灶继续缩小至 19.0 mm（较二线基线缩小 72%，深度 PR），眼科 OCT 阴性未见 RPED。', imagingOrg: '肝胆胰影像科' }
      ],
      treatments: [
        { courseKind: 'biliary_drainage', title: 'ERCP 双侧塑料支架精准减黄', regimenText: 'ERCP 置入左右肝管双侧塑料支架 + 肌注维生素 K1 + 熊去氧胆酸利胆；TBIL 168.5→26.4 μmol/L 逆转 Child-Pugh A 级', startDate: '2026-04-14', endDate: '2026-05-04', cycleCount: 1, cumulativeNote: '减黄达标，CA19-9 校正真实基线 620 U/mL', statusText: '已完成', org: '消化内镜中心' },
        { courseKind: 'btc_firstline_topaz1_kn966', title: '一线 TOPAZ-1（度伐利尤单抗+GemCis）', regimenText: '度伐利尤单抗 1500mg d1 + 吉西他滨 1000mg/m² + 顺铂 25mg/m² d1,d8 q21d + TAF 25mg qd 预防性抗 HBV', startDate: '2026-05-06', endDate: '2026-08-10', cycleCount: 4, cumulativeNote: '第 5 月因塑料支架堵塞胆管炎伴病灶进展停药', statusText: '已完成', org: '肝胆肿瘤内科' },
        { courseKind: 'biliary_drainage', title: '急诊抗感染 + 更换全覆膜金属支架 SEMS', regimenText: '头孢哌酮舒巴坦静脉抗感染 + ERCP 拔除堵塞塑料支架，更换双侧自膨式金属支架（SEMS）', startDate: '2026-08-10', endDate: '2026-08-18', cycleCount: 1, cumulativeNote: '热退黄疸消，SEMS 通畅度持久稳定', statusText: '已完成', org: '消化内镜中心' },
        { courseKind: 'precision_fgfr2_idh1_targeted', title: '二线佩米替尼（Pemigatinib）精准靶向', regimenText: '佩米替尼 13.5mg po qd（服 14 天停 7 天，21 天/周期）+ 服药周随餐碳酸司维拉姆 800mg tid（d15–21 停药周同步停司维拉姆）', startDate: '2026-08-22', endDate: null, cycleCount: 4, cumulativeNote: '靶病灶 68→19 mm（深度 PR），血磷 2.04→1.42 mmol/L 闭环达标', statusText: '进行中', org: '肝胆肿瘤内科' }
      ],
      biliaryStentLogs: [
        { loggedOn: '2026-04-12', biliaryStentGrade: 3, stentTypeText: '未置支架（重度胆道梗阻）', alpUl: 645, ggtUl: 820, tbilUmol: 168.5, managementNote: '左右肝管汇合部重度梗阻，当周行 ERCP 双侧塑料支架置入。', org: '消化内镜中心' },
        { loggedOn: '2026-05-04', biliaryStentGrade: 1, stentTypeText: 'ERCP 双侧塑料支架在位通畅', alpUl: 185, ggtUl: 210, tbilUmol: 26.4, managementNote: '黄疸消退，获准启动 TOPAZ-1 方案。', org: '肝胆肿瘤内科' },
        { loggedOn: '2026-08-10', biliaryStentGrade: 3, stentTypeText: '塑料支架胆泥堵塞（急性胆管炎）', alpUl: 410, ggtUl: 530, tbilUmol: 64.0, managementNote: '寒战高热 38.9℃，急诊抗感染并更换双侧金属支架 SEMS。', org: '急诊内镜中心' },
        { loggedOn: '2026-11-24', biliaryStentGrade: 1, stentTypeText: '双侧金属支架 SEMS 持久通畅', alpUl: 108, ggtUl: 76, tbilUmol: 13.6, managementNote: 'SEMS 持续通畅，无发热黄疸。', org: '肝胆肿瘤内科' }
      ],
      hbvAntiviralLogs: [
        { loggedOn: '2026-04-12', hbvDnaLog: 1.00, altUl: 146, astUl: 128, antiviralDrugText: '待启动（HBsAg- / HBcAb+）', interventionNote: '淤胆性肝酶升高，HBV-DNA <20 IU/mL。', org: '肝胆肿瘤内科' },
        { loggedOn: '2026-05-04', hbvDnaLog: 1.00, altUl: 38, astUl: 34, antiviralDrugText: '丙酚替诺福韦（TAF）25 mg po qd 随餐', interventionNote: '启动 TOPAZ-1 前同步口服 TAF 预防 HBV 再激活。', org: '感染肝病科' },
        { loggedOn: '2026-11-24', hbvDnaLog: 1.00, altUl: 26, astUl: 25, antiviralDrugText: 'TAF 25 mg po qd 随餐', interventionNote: '全程 HBV-DNA <20 IU/mL 阴性，肝酶正常。', org: '肝胆肿瘤内科' }
      ],
      tkIciSafetyLogs: [
        { assessedOn: '2026-04-12', regimenCycleText: '基线', sbpMmhg: 116, tshMiuL: 1.85, managementNote: '基线血压与甲功正常。', org: '肝胆肿瘤内科' },
        { assessedOn: '2026-08-10', regimenCycleText: 'TOPAZ-1 C4 后', sbpMmhg: 120, tshMiuL: 4.65, managementNote: 'TSH 轻度升高 4.65（FT4 正常），未超干预线，无症状随访。', org: '肝胆肿瘤内科' },
        { assessedOn: '2026-11-24', regimenCycleText: '佩米替尼 C4', sbpMmhg: 116, tshMiuL: 2.60, managementNote: '血压及 TSH 均正常。', org: '肝胆肿瘤内科' }
      ],
      fgfrPhosQolLogs: [
        { loggedOn: '2026-04-12', serumPhosphorusMmol: 1.14, bodyWeightKg: 51.0, kpsScore: 70, sevelamerOctNote: '基线血磷正常。', nutritionRehabNote: '重度黄疸厌食，减黄后逐步加餐。', note: '基线评估' },
        { loggedOn: '2026-09-25', serumPhosphorusMmol: 2.04, bodyWeightKg: 53.2, kpsScore: 85, sevelamerOctNote: '佩米替尼 C1 d14 在靶高磷 2.04 mmol/L（>1.78），启动限磷饮食 + 司维拉姆 800mg tid，d15–21 停药周同步停司维拉姆；眼科 OCT 阴性。', nutritionRehabNote: '食欲明显恢复，体重回升。', note: '高磷闭环启动' },
        { loggedOn: '2026-11-24', serumPhosphorusMmol: 1.42, bodyWeightKg: 54.6, kpsScore: 90, sevelamerOctNote: '佩米替尼 C4 d14 空腹血磷稳于 1.42 mmol/L 正常安全带，无低磷反跳。', nutritionRehabNote: '干体重 54.6 kg，KPS 90 分，居家口服生活质量良好。', note: 'C4 稳态' }
      ],
      labs: [
        { metricKey: 'SERUM_AFP', date: '2026-04-12', carePhase: '首诊基线', value: 3.8, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'SERUM_AFP', date: '2026-05-04', carePhase: '减黄达标', value: 3.5, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'SERUM_AFP', date: '2026-08-10', carePhase: '支架堵塞期', value: 4.1, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'SERUM_AFP', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 3.6, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'SERUM_AFP', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 3.4, unit: 'ng/mL', refLow: 0, refHigh: 20, method: '化学发光', org: '肝胆胰中心' },

        { metricKey: 'PIVKA_II', date: '2026-04-12', carePhase: '首诊基线', value: 86, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆胰中心', note: '淤胆缺VitK假性轻升' },
        { metricKey: 'PIVKA_II', date: '2026-05-04', carePhase: '减黄达标', value: 28, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'PIVKA_II', date: '2026-08-10', carePhase: '支架堵塞期', value: 32, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'PIVKA_II', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 25, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'PIVKA_II', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 23, unit: 'mAU/mL', refLow: 0, refHigh: 40, method: '化学发光', org: '肝胆胰中心' },

        { metricKey: 'CA19_9', date: '2026-04-12', carePhase: '首诊基线', value: 1280.0, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆胰中心', note: '含重度淤胆假性放大' },
        { metricKey: 'CA19_9', date: '2026-05-04', carePhase: '减黄达标', value: 620.0, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆胰中心', note: '减黄后真实肿瘤基线' },
        { metricKey: 'CA19_9', date: '2026-08-10', carePhase: '支架堵塞期', value: 895.0, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'CA19_9', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 148.0, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'CA19_9', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 54.0, unit: 'U/mL', refLow: 0, refHigh: 37, method: '化学发光', org: '肝胆胰中心' },

        { metricKey: 'CEA_LEVEL', date: '2026-04-12', carePhase: '首诊基线', value: 18.6, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'CEA_LEVEL', date: '2026-05-04', carePhase: '减黄达标', value: 16.4, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'CEA_LEVEL', date: '2026-08-10', carePhase: '支架堵塞期', value: 24.2, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'CEA_LEVEL', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 6.8, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆胰中心' },
        { metricKey: 'CEA_LEVEL', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 3.6, unit: 'ng/mL', refLow: 0, refHigh: 5, method: '化学发光', org: '肝胆胰中心' },

        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-04-12', carePhase: '首诊基线', value: 58.0, unit: 'mm', method: '增强 MRI', org: '肝胆胰影像科' },
        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-05-04', carePhase: '减黄达标', value: 58.0, unit: 'mm', method: '增强 MRI', org: '肝胆胰影像科' },
        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-08-10', carePhase: '支架堵塞期', value: 68.0, unit: 'mm', method: '增强 CT', org: '肝胆胰影像科' },
        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 28.5, unit: 'mm', method: '增强 MRI', org: '肝胆胰影像科' },
        { metricKey: 'MRECIST_VIABLE_SLD', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 19.0, unit: 'mm', method: '增强 MRI', org: '肝胆胰影像科' },

        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-04-12', carePhase: '首诊基线', value: 2, unit: '级', method: 'MRCP/MRI', org: '肝胆胰影像科' },
        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-05-04', carePhase: '减黄达标', value: 2, unit: '级', method: 'MRCP/MRI', org: '肝胆胰影像科' },
        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-08-10', carePhase: '支架堵塞期', value: 2, unit: '级', method: 'MRCP/MRI', org: '肝胆胰影像科' },
        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 1, unit: '级', method: 'MRCP/MRI', org: '肝胆胰影像科' },
        { metricKey: 'PVTT_BDTT_GRADE', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 1, unit: '级', method: 'MRCP/MRI', org: '肝胆胰影像科' },

        { metricKey: 'TBIL', date: '2026-04-12', carePhase: '首诊基线', value: 168.5, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'TBIL', date: '2026-05-04', carePhase: '减黄达标', value: 26.4, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'TBIL', date: '2026-08-10', carePhase: '支架堵塞期', value: 64.0, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '急诊检验科' },
        { metricKey: 'TBIL', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 15.8, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'TBIL', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 13.6, unit: 'μmol/L', refLow: 3.4, refHigh: 20.5, method: '肝功能生化', org: '肝胆胰中心' },

        { metricKey: 'DBIL', date: '2026-04-12', carePhase: '首诊基线', value: 136.2, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'DBIL', date: '2026-05-04', carePhase: '减黄达标', value: 14.8, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'DBIL', date: '2026-08-10', carePhase: '支架堵塞期', value: 49.5, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '急诊检验科' },
        { metricKey: 'DBIL', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 6.4, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'DBIL', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 5.2, unit: 'μmol/L', refLow: 0, refHigh: 6.8, method: '肝功能生化', org: '肝胆胰中心' },

        { metricKey: 'ALB', date: '2026-04-12', carePhase: '首诊基线', value: 34.2, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALB', date: '2026-05-04', carePhase: '减黄达标', value: 38.6, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALB', date: '2026-08-10', carePhase: '支架堵塞期', value: 35.4, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '急诊检验科' },
        { metricKey: 'ALB', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 40.2, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALB', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 41.8, unit: 'g/L', refLow: 35, refHigh: 50, method: '肝功能生化', org: '肝胆胰中心' },

        { metricKey: 'INR_VALUE', date: '2026-04-12', carePhase: '首诊基线', value: 1.38, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆胰中心' },
        { metricKey: 'INR_VALUE', date: '2026-05-04', carePhase: '减黄达标', value: 1.05, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆胰中心' },
        { metricKey: 'INR_VALUE', date: '2026-08-10', carePhase: '支架堵塞期', value: 1.16, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '急诊检验科' },
        { metricKey: 'INR_VALUE', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 1.02, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆胰中心' },
        { metricKey: 'INR_VALUE', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 1.01, unit: '比值', refLow: 0.85, refHigh: 1.15, method: '凝血常规', org: '肝胆胰中心' },

        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-04-12', carePhase: '首诊基线', value: 2, unit: '级', method: '临床评估', org: '肝胆胰中心', note: 'B级 8分（梗阻性黄疸）' },
        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-05-04', carePhase: '减黄达标', value: 1, unit: '级', method: '临床评估', org: '肝胆胰中心', note: '逆转回 A级 5分' },
        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-08-10', carePhase: '支架堵塞期', value: 2, unit: '级', method: '临床评估', org: '肝胆胰中心', note: 'B级 7分（胆管炎）' },
        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 1, unit: '级', method: '临床评估', org: '肝胆胰中心' },
        { metricKey: 'CHILD_PUGH_GRADE', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 1, unit: '级', method: '临床评估', org: '肝胆胰中心' },

        { metricKey: 'ALP_LEVEL', date: '2026-04-12', carePhase: '首诊基线', value: 645, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALP_LEVEL', date: '2026-05-04', carePhase: '减黄达标', value: 185, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALP_LEVEL', date: '2026-08-10', carePhase: '支架堵塞期', value: 410, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '急诊检验科' },
        { metricKey: 'ALP_LEVEL', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 132, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALP_LEVEL', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 108, unit: 'U/L', refLow: 45, refHigh: 125, method: '肝功能生化', org: '肝胆胰中心' },

        { metricKey: 'GGT_LEVEL', date: '2026-04-12', carePhase: '首诊基线', value: 820, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'GGT_LEVEL', date: '2026-05-04', carePhase: '减黄达标', value: 210, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'GGT_LEVEL', date: '2026-08-10', carePhase: '支架堵塞期', value: 530, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '急诊检验科' },
        { metricKey: 'GGT_LEVEL', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 118, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'GGT_LEVEL', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 76, unit: 'U/L', refLow: 10, refHigh: 60, method: '肝功能生化', org: '肝胆胰中心' },

        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-04-12', carePhase: '首诊基线', value: 3, unit: '级', method: '胆道评估', org: '消化内镜中心', note: '重度梗阻' },
        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-05-04', carePhase: '减黄达标', value: 1, unit: '级', method: '胆道评估', org: '消化内镜中心', note: '塑料支架通畅' },
        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-08-10', carePhase: '支架堵塞期', value: 3, unit: '级', method: '胆道评估', org: '急诊内镜中心', note: '堵管胆管炎换 SEMS' },
        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 1, unit: '级', method: '胆道评估', org: '消化内镜中心', note: 'SEMS 金属支架通畅' },
        { metricKey: 'BILIARY_STENT_GRADE', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 1, unit: '级', method: '胆道评估', org: '消化内镜中心' },

        { metricKey: 'HBV_DNA_LOG', date: '2026-04-12', carePhase: '首诊基线', value: 1.00, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },
        { metricKey: 'HBV_DNA_LOG', date: '2026-05-04', carePhase: '减黄达标', value: 1.00, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },
        { metricKey: 'HBV_DNA_LOG', date: '2026-08-10', carePhase: '支架堵塞期', value: 1.00, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },
        { metricKey: 'HBV_DNA_LOG', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 1.00, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },
        { metricKey: 'HBV_DNA_LOG', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 1.00, unit: 'log10 IU/mL', refLow: 0, refHigh: 1.3, method: '高敏 PCR', org: '感染肝病科' },

        { metricKey: 'ALT', date: '2026-04-12', carePhase: '首诊基线', value: 146, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALT', date: '2026-05-04', carePhase: '减黄达标', value: 38, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALT', date: '2026-08-10', carePhase: '支架堵塞期', value: 92, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '急诊检验科' },
        { metricKey: 'ALT', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 31, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'ALT', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 26, unit: 'U/L', refLow: 7, refHigh: 40, method: '肝功能生化', org: '肝胆胰中心' },

        { metricKey: 'AST', date: '2026-04-12', carePhase: '首诊基线', value: 128, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'AST', date: '2026-05-04', carePhase: '减黄达标', value: 34, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'AST', date: '2026-08-10', carePhase: '支架堵塞期', value: 84, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '急诊检验科' },
        { metricKey: 'AST', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 29, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆胰中心' },
        { metricKey: 'AST', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 25, unit: 'U/L', refLow: 13, refHigh: 35, method: '肝功能生化', org: '肝胆胰中心' },

        { metricKey: 'SFLR_PCT', date: '2026-04-12', carePhase: '首诊基线', value: 54.0, unit: '%', method: '三维 CT 肝体积', org: '肝胆胰中心' },
        { metricKey: 'SFLR_PCT', date: '2026-05-04', carePhase: '减黄达标', value: 54.0, unit: '%', method: '三维 CT 肝体积', org: '肝胆胰中心' },
        { metricKey: 'SFLR_PCT', date: '2026-08-10', carePhase: '支架堵塞期', value: 52.5, unit: '%', method: '三维 CT 肝体积', org: '肝胆胰中心' },
        { metricKey: 'SFLR_PCT', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 55.0, unit: '%', method: '三维 CT 肝体积', org: '肝胆胰中心' },
        { metricKey: 'SFLR_PCT', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 56.5, unit: '%', method: '三维 CT 肝体积', org: '肝胆胰中心' },

        { metricKey: 'PLT', date: '2026-04-12', carePhase: '首诊基线', value: 218, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'PLT', date: '2026-05-04', carePhase: '减黄达标', value: 205, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'PLT', date: '2026-08-10', carePhase: '支架堵塞期', value: 92, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'PLT', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 176, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'PLT', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 198, unit: '×10⁹/L', refLow: 100, refHigh: 300, method: '血常规', org: '肝胆胰中心' },

        { metricKey: 'ANC', date: '2026-04-12', carePhase: '首诊基线', value: 4.60, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'ANC', date: '2026-05-04', carePhase: '减黄达标', value: 3.85, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'ANC', date: '2026-08-10', carePhase: '支架堵塞期', value: 1.65, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'ANC', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 3.10, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'ANC', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 3.40, unit: '×10⁹/L', refLow: 1.8, refHigh: 6.3, method: '血常规', org: '肝胆胰中心' },

        { metricKey: 'HB', date: '2026-04-12', carePhase: '首诊基线', value: 124, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'HB', date: '2026-05-04', carePhase: '减黄达标', value: 122, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'HB', date: '2026-08-10', carePhase: '支架堵塞期', value: 104, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'HB', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 116, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆胰中心' },
        { metricKey: 'HB', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 126, unit: 'g/L', refLow: 120, refHigh: 160, method: '血常规', org: '肝胆胰中心' },

        { metricKey: 'SBP_MMHG', date: '2026-04-12', carePhase: '首诊基线', value: 116, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },
        { metricKey: 'SBP_MMHG', date: '2026-05-04', carePhase: '减黄达标', value: 118, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },
        { metricKey: 'SBP_MMHG', date: '2026-08-10', carePhase: '支架堵塞期', value: 120, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },
        { metricKey: 'SBP_MMHG', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 118, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },
        { metricKey: 'SBP_MMHG', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 116, unit: 'mmHg', refLow: 90, refHigh: 139, method: '居家晨测', org: '患者自录' },

        { metricKey: 'TSH_LEVEL', date: '2026-04-12', carePhase: '首诊基线', value: 1.85, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆胰中心' },
        { metricKey: 'TSH_LEVEL', date: '2026-05-04', carePhase: '减黄达标', value: 1.92, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆胰中心' },
        { metricKey: 'TSH_LEVEL', date: '2026-08-10', carePhase: '支架堵塞期', value: 4.65, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆胰中心' },
        { metricKey: 'TSH_LEVEL', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 3.40, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆胰中心' },
        { metricKey: 'TSH_LEVEL', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 2.60, unit: 'mIU/L', refLow: 0.27, refHigh: 4.2, method: '甲功五项', org: '肝胆胰中心' },

        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-04-12', carePhase: '首诊基线', value: 1.14, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆胰中心' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-05-04', carePhase: '减黄达标', value: 1.10, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆胰中心' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-08-10', carePhase: '支架堵塞期', value: 1.16, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆胰中心' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-09-25', carePhase: '佩米替尼 C1 d14', value: 2.04, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆胰中心', note: '启动司维拉姆 800mg tid' },
        { metricKey: 'SERUM_PHOSPHORUS', date: '2026-11-24', carePhase: '佩米替尼 C4 d14', value: 1.42, unit: 'mmol/L', refLow: 0.85, refHigh: 1.51, method: '电解质生化', org: '肝胆胰中心' },

        { metricKey: 'BODY_WEIGHT_KG', date: '2026-04-12', carePhase: '首诊基线', value: 51.0, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },
        { metricKey: 'BODY_WEIGHT_KG', date: '2026-05-04', carePhase: '减黄达标', value: 52.4, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },
        { metricKey: 'BODY_WEIGHT_KG', date: '2026-08-10', carePhase: '支架堵塞期', value: 50.8, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },
        { metricKey: 'BODY_WEIGHT_KG', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 53.2, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },
        { metricKey: 'BODY_WEIGHT_KG', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 54.6, unit: 'kg', method: '晨起空腹自测', org: '患者自录' },

        { metricKey: 'KPS_SCORE', date: '2026-04-12', carePhase: '首诊基线', value: 70, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆胰中心' },
        { metricKey: 'KPS_SCORE', date: '2026-05-04', carePhase: '减黄达标', value: 80, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆胰中心' },
        { metricKey: 'KPS_SCORE', date: '2026-08-10', carePhase: '支架堵塞期', value: 70, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆胰中心' },
        { metricKey: 'KPS_SCORE', date: '2026-09-25', carePhase: '佩米替尼 C1', value: 85, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆胰中心' },
        { metricKey: 'KPS_SCORE', date: '2026-11-24', carePhase: '佩米替尼 C4', value: 90, unit: '分', refLow: 70, refHigh: 100, method: '体能评估', org: '肝胆胰中心' }
      ],
      meds: [
        { name: '佩米替尼片（Pemigatinib）', schedule: '13.5 mg po qd（连续服 14 天停 7 天，21 天/周期）', since: '2026-08-22', note: 'FGFR2::BICC1 融合精准靶向，已至 C4 深度 PR' },
        { name: '碳酸司维拉姆片（Sevelamer）', schedule: '800 mg po tid 随餐嚼服（仅 d1–14 服药周用，d15–21 停药周同步停服！）', since: '2026-09-25', note: '防低磷反跳，每周期 d14 复查空腹血磷' },
        { name: '富马酸丙酚替诺福韦片（TAF）', schedule: '25 mg po qd 随餐', since: '2026-05-04', note: 'HBcAb+ 隐匿性乙肝防再激活，HBV-DNA <20 IU/mL' }
      ],
      visitPrep: [
        { kind: 'question', content: '佩米替尼第 4 周期血磷已稳在 1.42 mmol/L，第 5 周期司维拉姆是否维持 800 mg tid 随餐？', sourceRef: 'FGFR2 高磷闭环', selectedForExport: true, addedOn: '2026-11-25' },
        { kind: 'checklist', content: '携带 11-24 增强 MRI（19.0 mm 深度 PR）、眼科 OCT 阴性报告及血磷/CA19-9 化验单', sourceRef: 'C4 复诊资料', selectedForExport: true, addedOn: '2026-11-25' },
        { kind: 'reminder', content: '第 15–21 天佩米替尼停药休息周务必同步停服司维拉姆；如突发寒战高热立即急诊查金属支架 SEMS', sourceRef: '支架与低磷安全红线', selectedForExport: true, addedOn: '2026-11-25' }
      ],
      feelings: [
        { kind: 'stent_care', notedOn: '2026-08-11', topic: '塑料支架堵塞发烧那一晚的惊险', body: '突然寒战发烧到 38.9℃，幸好记得医嘱直接去急诊换了金属支架，没有拖延。', author: '患者本人', private: true },
        { kind: 'feel', notedOn: '2026-11-24', topic: '佩米替尼缩瘤 72% 后的信心', body: '眼底 OCT 正常、血磷也降回安全范围，现在每天能自己买菜散步，精神比刚确诊时好太多。', author: '患者本人', private: true }
      ],
      reports: [
        { reportKey: 'RPT-B-01', title: '肝门部胆管癌病理与 DNA+RNA NGS（FGFR2::BICC1）', kind: '肝胆病理与NGS', reportedOn: '2026-04-11', sourceState: '原件已登记', keyFinding: 'Bismuth IIIb/iCCA；CK7+/CK19+；FGFR2::BICC1 融合阳性' },
        { reportKey: 'RPT-B-02', title: '急诊 ERCP 更换全覆膜金属支架（SEMS）记录', kind: 'ERCP胆道支架', reportedOn: '2026-08-10', sourceState: '原件已登记', keyFinding: '拔除堵塞塑料支架并置入双侧 SEMS，胆汁引流通畅' },
        { reportKey: 'RPT-B-03', title: '佩米替尼 C4 增强 MRI 与眼科 OCT 复查', kind: '双轨标志物与血磷', reportedOn: '2026-11-24', sourceState: '原件已登记', keyFinding: '靶病灶 19.0 mm（深度 PR）；血磷 1.42 mmol/L；眼科 OCT 阴性' }
      ],
      docs: [
        { name: '2026-04-11_KlatskinIIIb病理与FGFR2_BICC1报告.pdf', docType: '病理/NGS原件', docDate: '2026-04-11', state: '已核对' },
        { name: '2026-08-10_急诊ERCP金属支架SEMS置换记录.pdf', docType: '内镜记录', docDate: '2026-08-10', state: '已核对' },
        { name: '2026-11-24_佩米替尼C4增强MRI与血磷OCT.pdf', docType: '复查总汇', docDate: '2026-11-24', state: '已核对' }
      ],
      hospitals: [
        { name: '区域肝胆胰中心', dept: '肝胆肿瘤内科 / 消化内镜中心', contact: '胆道肿瘤与精准靶向门诊' }
      ],
      savedTrials: [
        { nctId: 'NCT03656536', tierLabel: '字段都对得上', matchedCount: 3, checkedCount: 3, unknownCount: 1, statusNote: '登记状态，未核实' }
      ]
    }
  ]
}
