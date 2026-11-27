# 小肝胆宝 HepbiliPal · 肝胆癌与混合型肝胆恶性肿瘤专业医学架构简报（HEPBILI-DOMAIN-SPEC）

> **工作台定位**：NCCN #16 肝胆癌（Hepatobiliary Cancers，`hepatobiliary-workbench`，**小肝胆宝 HepbiliPal**，关联 Issue `#182`）
> **诚实声明**：**0 患者/家属访谈 · 0 临床审核**。本工作台所含 WHO 第 5 版消化系统肿瘤分类、NCCN Hepatobiliary Cancers（Biliary Tract Cancers & Hepatocellular Carcinoma, v2024–v2025）、BCLC（巴塞罗那临床肝癌分期 2022）/ CNLC（中国原发性肝癌诊疗指南 2024 分期）与 AJCC 第 8 版分期、混合型肝细胞-胆管细胞癌（cHCC-CCA）双表型病理、肝门部胆管癌（Klatskin 瘤）Bismuth-Corlette 分型与标准残肝体积（sFLR / PVE / ALPPS）、分子靶点谱（`FGFR2` 融合、`IDH1` R132、`BRAF V600E`、`HER2`、`MSI-H`、`DNAJB1::PRKACA`）、乙肝病毒（HBV-DNA）防再激活生命红线及临床试验快照，仅用于患者与家属复诊资料整理、双轨指标趋势展示与医患沟通准备；**工作台严守「0 判读列」契约，所有病理分型、分期、Child-Pugh/mRECIST 结论均原话照录自医院报告，绝不自动推算分期或疗效；所有临床试验登记状态一律标注「未核实」，不代表入组资格或疗效预测，请以官方登记页及肝胆外科/肿瘤内科专科医生评估为准**。

---

## 1. 硬性工程与命名空间契约（供 `@hepbili-builder` 与 `@hepbili-auditor` 对齐）

- `API_PREFIX = 'hepatobiliary'`
- `PLUGIN_ID = 'hepatobiliary-main'`
- `DB_FILE = 'hepatobiliary_workbench.sqlite'`
- 前端全局命名空间：`window.HEPBILI_APP`
- 临床试验粗筛全局导出：`globalThis.TRIAL_MATCH`（同时兼容 `globalThis.HepbiliTrialMatch`，并支持 `TRIAL_MATCH.score(facts, prefs)` 与 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))` 双签名）
- 路由入口：`dsh/index.js` 注册 `'/hepatobiliary'` 与 `'/api/hepatobiliary'`，`src/client.js` 中 `UI_ENTRY = '/hepatobiliary/'`（并同步编译 `lib/client.js`）
- 门禁首两项：`package.json` 的 `check` 首两项必为 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .`（未定义 CSS 类 `<= 2`）
- 视觉红线：
  1. `public/style.css` 必须保留 `UI-COMPAT-BEGIN...END` 并显式声明 `.flip-front { transform: rotateY(0deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; }` 与 `.flip-back { transform: rotateY(180deg); backface-visibility: hidden; -webkit-backface-visibility: hidden; background: var(--accent-soft); }`；
  2. 一图秀 SVG 必须保留 `padR >= 168` 且禁止过短截断右侧末端标签，离散分级指标（`PVTT_BDTT_GRADE`、`CHILD_PUGH_GRADE`、`BILIARY_STENT_GRADE`）必须使用 `chartMode: 'dots'`（只绘圆点，不连折线）；
  3. 严禁残留任何前任模板疾病（急淋 / 小急淋宝 / 小童白宝 / `BCR::ABL1` / `ETV6` / `west-syndrome` 等）词条。

---

## 2. 肝胆癌（Hepatobiliary Cancers）核心疾病谱、分期原话体系与分子/抗病毒红线

NCCN #16 肝胆癌（Hepatobiliary Cancers）横跨**肝实质上皮来源肿瘤**与**肝内外胆管树上皮来源肿瘤**的交汇地带。临床真实世界中，**混合型肝细胞-胆管细胞癌（cHCC-CCA）**、**肝门部胆管癌（Klatskin 瘤）伴肝实质浸润**、**慢性肝硬化背景下的肝内胆管癌（iCCA）** 以及青少年/青年罕见的 **纤维板层型肝细胞癌（FLHCC）** 构成了最具多学科诊疗（MDT）挑战的核心谱系：患者既面临**肿瘤负荷与血管/胆道侵犯**，又受制于**残余肝实质储备（Child-Pugh / ALBI / sFLR）、梗阻性黄疸/支架胆管炎及乙肝病毒（HBV）再激活**的底层生命边界。

### 2.1 四大核心病理与解剖亚型（WHO 5th 消化系统肿瘤分类 + NCCN）

| 核心疾病亚型 | 解剖部位、大体病理与免疫组化（IHC）金标准 | 分子遗传学特征谱 | 核心外科/局部介入与全身治疗范式 |
|---|---|---|---|
| **混合型肝细胞-胆管细胞癌**<br>（**Combined Hepatocellular-Cholangiocarcinoma, cHCC-CCA**，占原发性肝癌 2%–5%） | • **WHO 5th 定义**：同一单一肿块内同时存在明确的**肝细胞性分化成分**与**胆管上皮性分化成分**，两者紧密混杂或移行过渡（严禁将肝内独立发生的 HCC 与 iCCA「碰撞瘤 Collision Tumor」归入此类）；<br>• **双表型免疫组化（Biphenotypic IHC）**：<br>  - **肝细胞谱系阳性**：**`HepPar-1+`、`Arginase-1+`（精氨酸酶-1，高特异）、`GPC3+`（磷脂酰肌醇蛋白聚糖-3）、`CD10` / 多克隆 `pCEA` 毛细胆管型阳性**；<br>  - **胆管/肝干祖细胞谱系阳性**：**`CK7+`、`CK19+`、黏蛋白染色阳性、`EpCAM+`、`CD56`（NCAM）+** | 兼具双谱系分子烙印：常合并 **`TP53`（45%–60%）、`TERT` 启动子突变、`CTNNB1`**（肝细胞癌特征），以及 **`KRAS`、`ARID1A`、`IDH1/2`、`FGFR2` 重排、`BAP1`、`PBRM1`**（胆管癌特征）；血清学常呈 **`AFP / PIVKA-II` 与 `CA19-9 / CEA` 双轨同步升高**，生物学行为兼具**门静脉癌栓（PVTT）侵犯（似 HCC）**与**肝门/腹膜后淋巴结转移（似 iCCA）** | • **可切除（Child-Pugh A 且 sFLR 达标）**：**解剖性肝切除术 + 常规肝门部（第 8、12、13a 组）淋巴结清扫**（单纯按 HCC 不清扫淋巴结极易早期复发！）；<br>• **不可切除/门脉癌栓期转化与一线全身治疗**：兼顾双成分敏感性——可采用 **靶免联合（如度伐利尤单抗 + 吉西他滨/顺铂 TOPAZ-1 模式，或阿替利珠单抗+贝伐珠单抗 / 仑伐替尼+PD-1 抑制剂）联合肝动脉灌注化疗（FOLFOX-HAIC / GEMOX-HAIC）** 实施高强度转化降期，并必须行全外显子/靶向 NGS 寻找 `FGFR2`/`IDH1`/`BRAF`/`HER2`/`MSI-H` 机会 |
| **肝门部胆管癌（Klatskin 瘤）伴肝实质浸润**<br>（**Perihilar Cholangiocarcinoma, pCCA**，占胆管癌 50%–60%） | • 解剖定位于**左右肝管汇合部至胆囊管汇入肝总管开口以上**，呈硬化浸润型生长，极易沿胆管壁纵向潜行、侵犯神经束膜，并直接浸润邻近**尾状叶（Couinaud S1 段）及右前叶（S4b/S5）肝实质**，包绕门静脉分叉或肝右/左动脉；<br>• **Bismuth-Corlette 解剖分型（I–IV 型）**：<br>  - **`I 型`**：肿瘤限于肝总管，未累及左右肝管汇合部；<br>  - **`II 型`**：肿瘤累及左右肝管汇合部，未超越一级肝管；<br>  - **`IIIa / IIIb 型`**：累及汇合部并延伸至**右侧（`IIIa`）或左侧（`IIIb`）二级胆管分支**；<br>  - **`IV 型`**：同时累及**双侧二级胆管分支**或多灶性受累；<br>• IHC：`CK7+`、`CK19+`、`MUC1+`、`MUC5AC+`、`S100P+`，`HepPar-1-`、`Arginase-1-` | 属大胆管型分子谱：高频率检出 **`KRAS`（20%–35%）、`TP53`（35%–45%）、`SMAD4`、`CDKN2A`**，以及可靶向的 **`HER2`（`ERBB2`）扩增/过表达（10%–15%）、`BRAF V600E`（3%）、`MSI-H/dMMR`（2%–3%）**（`FGFR2` 与 `IDH1` 比例低于小胆管型 iCCA） | • **术前精准区域减黄与残肝增生铁律**：初诊多伴重度梗阻性黄疸（`TBIL >150–300 μmol/L`），大范围切肝前须经 **PTCD 或 ERCP/ENBD 精准引流「拟保留侧」肝脏**，待 `TBIL <50 μmol/L`（合并胆管炎须完全控制）且 **三维 CT 标准残肝体积 `sFLR ≥40%`**（不足时先行拟切除侧**门静脉栓塞术 PVE** 等待 3–4 周或行 **ALPPS**）；<br>• **根治术式**：**半肝/扩大半肝/肝三叶切除 + 全尾状叶（S1）联合切除 + 区域淋巴结廓清 + 肝管空肠 Roux-en-Y 吻合术**（术后卡培他滨 BILCAP 辅助治疗 8 周期）；<br>• **不可切除/晚期**：畅通胆道支架（SEMS）基础上行 **TOPAZ-1（度伐利尤单抗+GC）或 KEYNOTE-966（帕博利珠单抗+GC）** |
| **肝内胆管癌伴肝硬化背景**<br>（**Intrahepatic Cholangiocarcinoma, iCCA**，占原发性肝癌 10%–15%） | • 起源于**二级胆管分支以远的肝内小胆管上皮**，WHO 5th 明确细分为两大组织学亚型：<br>  1) **小胆管型（Small-duct type）**：外周肿块型，**高比例合并慢性乙肝（HBV）/丙肝（HCV）肝硬化或代谢相关脂肪性肝病背景**，腺管细小，无黏液分泌，IHC 呈 `CK7+`/`CK19+`、`CRP+`、`N-cadherin+`、`MUC5AC-`；<br>  2) **大胆管型（Large-duct type）**：近肝门管周浸润型，常伴肝内胆管结石或华支睾吸虫背景，富黏液，`MUC5AC+`/`S100P+` | **小胆管型 iCCA 是实体瘤精准靶向治疗的「富矿」**（高达 40%–50% 携带可成药靶点）：<br>• **`IDH1` R132（R132C/G/H/L/S）热点突变（15%–20%）**；<br>• **`FGFR2` 融合或重排（10%–15%，如 `FGFR2::BICC1`、`FGFR2::AHCYL1`）**；<br>• **`BRAF V600E`（3%–5%）**、**`HER2` 扩增/过表达（3%–5%）**、`BAP1`、`ARID1A`、`MSI-H`、`NTRK`/`RET` 融合 | • **合并肝硬化背景的外科防线**：虽为胆管细胞癌，但因底层乙肝肝硬化存在，必须同 HCC 一样严格评估 **Child-Pugh A 级、ICG R15 `<15%`、门脉高压程度及 `sFLR ≥40%–50%`**，行解剖性/非解剖性 R0 肝切除（切缘 `≥1 cm`）+ **第 8、12 组门腔淋巴结至少清扫 ≥6 枚**（AJCC 第 8 版准确 N 分期刚需）；<br>• **局部+系统整合**：局晚期可行 **钇-90 选择性内放射治疗（Y-90 SIRT）或 HAIC**；晚期一线 **度伐利尤单抗/帕博利珠单抗 + GemCis**，二线按分子靶点精准切入 **佩米替尼/福巴替尼（`FGFR2`）**、**艾伏尼布（`IDH1`）**、**达拉非尼+曲美替尼（`BRAF V600E`）**、**德曲妥珠单抗 T-DXd / 泽尼达妥单抗（`HER2`）** |
| **纤维板层型肝细胞癌**<br>（**Fibrolamellar Hepatocellular Carcinoma, FLHCC**，罕见独特亚型） | • 好发于**15–35 岁无乙肝、无酒精性肝病、无肝硬化的青少年与年轻成人（AYA）**；大体常为单发边界清楚的分叶状大肿块伴中央星状瘢痕（需与局灶性结节性增生 FNH 鉴别）；<br>• 镜下见胞质深嗜酸性颗粒状的大多边形肿瘤细胞，被平行排列的致密板层状透明变胶原纤维束分隔；<br>• **特征性共表达 IHC**：同时表达肝细胞标志 **`HepPar-1+`、`Arginase-1+`** 与胆管/溶酶体标志 **`CK7+`、`CD68+`（KP-1 颗粒状点彩阳性）** | **>95% 的纯型 FLHCC 携带高度特异的第 19 号染色体短臂（19p13.1）约 400 kb 杂合性微缺失，形成 `DNAJB1::PRKACA` 嵌合融合基因**（组成型激活蛋白激酶 A 催化亚基 α）；缺少普通 HCC 的 `TP53`、`CTNNB1` 或 `TERT` 突变；**>85% 患者血清 `AFP` 完全正常（`<20 ng/mL`）**，而 **`PIVKA-II`（异常凝血酶原）或血清维生素 B12 结合蛋白（Transcobalamin I）显著升高** | • 因肝脏背景完全正常（无硬化），对大范围肝实质切除耐受性极佳（`sFLR ≥25%–30%` 即可耐受半肝或扩大半肝切除），**积极根治性外科切除 + 区域淋巴结清扫（FLHCC 淋巴结转移率高达 40%–60%，远高于普通 HCC！）** 是唯一治愈手段，寡复发转移灶仍推荐积极再切除；<br>• 不可切除/复发期对传统 TACE 敏感性一般，探索靶免联合（如阿替利珠单抗+贝伐珠单抗或帕博利珠单抗+仑伐替尼）及针对 **`DNAJB1::PRKACA` 新抗原肽治疗性疫苗联合双免疫检查点抑制剂** 的临床试验 |

---

### 2.2 分期原话体系（BCLC 2022 / CNLC 2024 / AJCC 第 8 版 —— 工作台 0 推算红线）

> **工作台「0 判读列」铁律**：肝胆癌涉及多套并行分期（cHCC-CCA 与 iCCA 采用 AJCC 第 8 版肝内胆管癌 TNM 分期，临床兼参 CNLC/BCLC 血管侵犯与肝功能维度；pCCA 采用 AJCC 第 8 版肝门部胆管癌 TNM + Bismuth-Corlette 解剖分型；HCC/FLHCC 采用 BCLC 2022 / CNLC 2024 + AJCC 第 8 版 HCC TNM）。工作台数据库与前端**绝不根据肿瘤大小、个数或胆红素数值自动计算分期**，全部以字符串字段**原话照录**出院小结/MDT 会诊单结论。

1. **AJCC 第 8 版 TNM 核心分期区分要点（供科普 Primer 与原话录入提示）**：
   - **肝内胆管癌（iCCA）与混合型肝胆癌（cHCC-CCA）（AJCC 8th iCCA 表）**：
     - `T1a`（孤立肿瘤 `≤5 cm`，无血管侵犯） vs `T1b`（孤立肿瘤 `>5 cm`，无血管侵犯）；
     - `T2`（孤立肿瘤伴肝内血管侵犯，或多发肿瘤无论是否伴血管侵犯）；
     - `T3`（肿瘤穿透脏层腹膜）；`T4`（肿瘤直接侵犯肝外邻近器官结构）；
     - **`N1`（区域淋巴结转移：肝门、十二指肠、胰周、腹腔干或腔静脉旁淋巴结转移，直接归入 IIIB 期；指南要求淋巴结清扫检出 `≥6 枚` 以确保准确分期）**；`M1`（远处转移，IV 期）。
   - **肝门部胆管癌（pCCA / Klatskin 瘤）（AJCC 8th Perihilar Bile Ducts 表）**：
     - `T1`（局限于胆管壁内）；`T2a`（浸润超出胆管壁达周围脂肪组织）；**`T2b`（浸润邻近肝实质）**；
     - `T3`（侵犯**单侧**门静脉分支或单侧肝动脉分支）；
     - `T4`（侵犯**门静脉主干或其双侧分支**，或**肝固有动脉**，或单侧二级胆管受累合并**对侧**门静脉/肝动脉侵犯）；
     - `N1`（1–3 枚区域淋巴结阳性） vs `N2`（`≥4 枚` 区域淋巴结阳性）。
   - **肝细胞癌（HCC / FLHCC）BCLC 2022 与中国肝癌分期（CNLC 2024）**：
     - **BCLC 0 / A 期（CNLC Ia / Ib / IIa 期）**：早期可根治（PS 0，Child-Pugh A）；
     - **BCLC B 期（CNLC IIb 期）**：中期多结节、无大血管侵犯（Vp0）及肝外转移（PS 0，可评估 TACE/HAIC/Y90 或转化切肝）；
     - **BCLC C 期（CNLC IIIa 伴门静脉/肝静脉癌栓 Vp1–Vp4，或 CNLC IIIb 伴肝外转移）**：晚期，系统抗肿瘤治疗（靶免一线）± 局部 HAIC/放疗为主；
     - **BCLC D 期（CNLC IV 期）**：终末期（PS 3–4 或 Child-Pugh C 级非移植候选者），对症最佳支持治疗。

---

### 2.3 五大分子靶点检测规范与乙肝病毒（HBV-DNA）防再激活生命红线

#### （1）不可切除/晚期胆道癌与 cHCC-CCA 必查分子生物标志物矩阵（NCCN Category 1 / 2A）
所有不可切除、复发转移性 iCCA、pCCA、cHCC-CCA 及 FLHCC 患者，在初诊活检/手术标本充足时应同步完成 **基于 DNA+RNA 的二代测序（NGS，RNA 面板对捕捉复杂未知伴侣的 `FGFR2` 内含子重排及 `DNAJB1::PRKACA`、`NTRK` 融合至关重要）+ HER2 IHC/FISH + MMR/MSI**：

| 分子靶点 | 优势富集人群与检出率 | 代表性获批/指南推荐精准药物 | 专属标志性不良反应与随访必查指标 |
|---|---|---|---|
| **`FGFR2` 融合或重排**（如 `FGFR2::BICC1`） | 小胆管型 iCCA（**10%–15%**）及部分 cHCC-CCA | • **佩米替尼（Pemigatinib）** `13.5 mg qd`（服 14 天停 7 天，21 天/周期，FIGHT-202）；<br>• **福巴替尼（Futibatinib）** `20 mg qd` 连续口服（共价不可逆 FGFR1–4 抑制剂，FOENIX-CCA2） | **高磷血症（`SERUM_PHOSPHORUS >1.78 mmol/L`，发生率 60%–85%，需低磷饮食+司维拉姆 Sevelamer）**、甲床剥离、口干眼干及**浆液性视网膜色素上皮脱离（RPED，基线及每 2 个月必查眼科 OCT）** |
| **`IDH1` R132 突变**（`R132C/G/H/L/S`） | 小胆管型 iCCA（**15%–20%**）及部分 cHCC-CCA | • **艾伏尼布（Ivosidenib）** `500 mg qd` 连续空腹或避开高脂餐口服（ClarIDHy III 期研究，显著改善 PFS 与校正交叉后 OS） | **心电图 QTc 间期延长**（避免联用强 CYP3A4 抑制剂及延长 QT 药物）、轻中度腹泻、恶心、肝酶与胆红素波动 |
| **`BRAF V600E` 点突变** | iCCA 及胆囊癌（**3%–5%**） | • **达拉非尼（Dabrafenib `150 mg bid`）+ 曲美替尼（Trametinib `2 mg qd`）** 双靶联合（ROAR 篮子研究 ORR 达 47%–51%） | **非感染性药物热（Pyrexia，发生率 >50%，发热时需暂停双靶退热后重启）**、皮疹、左室射血分数（LVEF）下降与眼底视网膜静脉阻塞 |
| **`HER2`（`ERBB2`）扩增或 IHC `3+` / `2+ FISH+`** | 肝门部/远端胆管癌及胆囊癌（**10%–15%**），iCCA（3%–5%） | • **德曲妥珠单抗（Trastuzumab Deruxtecan, T-DXd `5.4 mg/kg` q3w）**（DESTINY-PanTumor02 / HERB）；<br>• **泽尼达妥单抗（Zanidatamab，HER2 双表位双抗，HERIZON-BTC-01）**；或 **帕妥珠单抗+曲妥珠单抗** | **T-DXd 药物相关性间质性肺病 / 非感染性肺炎（ILD，任何新发干咳、活动后气促或指脉氧下降必须立即胸部 HRCT 排查，1 级无症状 ILD 即必须暂停用药并予激素！）** + LVEF 监测 |
| **`MSI-H / dMMR` 或 `TMB-H（≥10 mut/Mb）`** | 全谱系肝胆恶性肿瘤（**2%–3%**） | • **帕博利珠单抗（Pembrolizumab）**、**度伐利尤单抗（Durvalumab）** 或 **纳武利尤单抗 ± 伊匹木单抗** | 免疫相关性肝炎（需与胆道支架堵塞及肿瘤进展严格鉴别）、免疫相关性甲状腺功能异常（`TSH`）、免疫性肺炎/结肠炎/垂体炎 |

#### （2）乙肝病毒（HBV-DNA）防再激活硬性生命红线（NCCN / CSCO / APASL 铁律）
在中国及东亚人群中，超过 **70%–80% 的 HCC、cHCC-CCA 及 30%–45% 的小胆管型 iCCA** 合并慢性乙型肝炎病毒（HBV）感染背景。外科切肝应激、TACE/HAIC 动脉化疗栓塞、外照射/Y90 放疗、吉西他滨+顺铂全身化疗及 PD-1/PD-L1 免疫治疗均可诱发 **HBV 爆发性再激活（HBV Reactivation）**，进而导致不可逆的慢加急性肝衰竭（ACLF）甚至死亡：
1. **启治前强制三项筛查**：任何抗肿瘤治疗前必须查 **乙肝血清学五项定量（`HBsAg`、`HBsAb`、`HBeAg`、`HBeAb`、`HBcAb`）+ 超高敏 `HBV-DNA` 定量（检测下限 `10–20 IU/mL`）+ `HCV-RNA`**。
2. **一线强效低耐药抗病毒铁律**：
   - 凡 **`HBsAg` 阳性** 患者（**无论基线 `HBV-DNA` 定量高低，哪怕 `<20 IU/mL` 阴性！**），必须在手术、介入、化疗或靶免**启动前或同步立即口服一线高耐药屏障强效核苷（酸）类似物**：**恩替卡韦（Entecavir, ETV `0.5 mg qd` 空腹）**、**富马酸替诺福韦二吡呋酯（TDF `300 mg qd`）** 或 **富马酸丙酚替诺福韦（TAF `25 mg qd` 随餐，肾功能不全或骨质疏松优选）**，**终身/长期不停药**（严禁擅自停药，严禁使用拉米夫定/阿德福韦等低耐药屏障老药！）；
   - 凡 **`HBsAg` 阴性但 `HBcAb`（核心抗体）阳性**（既往/隐匿性感染）患者：若 `HBV-DNA` 可检出，按现症感染立即启动 ETV/TDF/TAF；若 `HBV-DNA` 阴性但接受高强度化疗（GemCis/HAIC）或免疫/靶向联合治疗，须**预防性口服 ETV/TDF/TAF（持续至末次抗肿瘤治疗结束后至少 6–12 个月）** 或每 1–3 个月严密监测高敏 `HBV-DNA` 与 `ALT/AST`，一旦 `HBV-DNA` 阳转或较基线上升 `≥1–2 log10 IU/mL` 立即抢先抗病毒。

---

## 3. 九大随访指标分组架构（含 26 项核心指标、5 点趋势示例数据与 3 项离散散点）

为完整刻画肝胆癌与 cHCC-CCA 患者的「**双轨肿瘤标志物 + 活性病灶/癌栓退缩 + 肝功能 Child-Pugh 底盘 + 胆道支架通畅度 + 乙肝病毒压制 + 残肝体积 sFLR/门脉高压 + 靶免与 FGFR2 高磷血症安全管理 + 干体重/体能**」全闭环，本架构定义 **9 大随访指标分组（共 26 项明细指标）**。

> **工程映射说明（供 `@hepbili-builder` 实现 `METRIC_GROUPS` 与 `METRIC_DEFS`）**：
> - Builder 在 `prototypes/v0.1/demo-data.js`、`public/app.js` 与 `lib/db.mjs` 中直接采用下方 **9 大分组** 与 **26 个标准 `metricKey`**。
> - 其中 3 项临床等级指标严格使用离散散点模式（**`chartMode: 'dots'`**，设 `discrete: true`，在一图秀与趋势图中只画圆点不连折线）：
>   1. **分组 2：`PVTT_BDTT_GRADE`**（门静脉癌栓 Vp0–Vp4 / 胆管癌栓 B0–B4 分级，`0–4 级`，`chartMode: 'dots'`）
>   2. **分组 3：`CHILD_PUGH_GRADE`**（Child-Pugh 肝功能储备 A/B/C 分级，对应 `1–3 级`，`chartMode: 'dots'`）
>   3. **分组 4：`BILIARY_STENT_GRADE`**（胆道引流与支架通畅/胆管炎分级，`0–3 级`，`chartMode: 'dots'`）
> - 其余 23 项连续定量指标均使用连续曲线模式（**`chartMode: 'curve'`**）。

### 3.1 九大随访指标分组与 26 项指标总览表

| 分组序号 | 分组 Key (`category`) | 分组中文名称 (`catTitle`) | 核心指标键 (`key`) | 指标中文名 (`title`) | 英文缩写 | 单位 | 参考范围 / 临床判读阈值 | 图表模式 (`chartMode`) |
|---:|---|---|---|---|---|---|---|---|
| **组 1** | `dual_tumor_markers` | 1. 双轨肿瘤血清标志物 | `SERUM_AFP`<br>`PIVKA_II`<br>`CA19_9`<br>`CEA_LEVEL` | 血清甲胎蛋白<br>异常凝血酶原（维生素K缺乏诱导蛋白-II）<br>糖类抗原 19-9<br>血清癌胚抗原 | AFP<br>PIVKA-II<br>CA19-9<br>CEA | `ng/mL`<br>`mAU/mL`<br>`U/mL`<br>`ng/mL` | **AFP**：正常 `<20.0 ng/mL`（`≥400` 高度提示肝细胞分化成分；活动性肝炎/妊娠亦可轻度升高）；**PIVKA-II（DCP）**：正常 `<40 mAU/mL`（AFP 阴性 HCC、FLHCC 及门脉癌栓敏感指标；注意华法林或重度梗阻性黄疸缺维生素 K 可假性升高）；**CA19-9**：正常 `<37.0 U/mL`（胆管癌及 cHCC-CCA 胆管成分主力指标；**梗阻性黄疸未减黄时可假性飙升至数千，须在胆道引流 `TBIL` 回落后重新标定真实基线**；Lewis `Le(a-b-)` 人群不分泌 CA19-9）；**CEA**：正常 `<5.0 ng/mL` | `curve` |
| **组 2** | `hepatic_lesion_burden` | 2. 肝脏靶病灶影像负荷 | `MRECIST_VIABLE_SLD`<br>`PVTT_BDTT_GRADE` | 增强影像活性靶病灶径线之和（mRECIST）<br>门静脉/胆管癌栓侵犯分级（0–4级） | Viable SLD<br>PVTT/BDTT | `mm`<br>`级` (0–4) | **`MRECIST_VIABLE_SLD`**：普美显（Gd-EOB-DTPA）增强 MRI 或三期动态增强 CT 测量**动脉期强化活性肿瘤部分**最长径之和（TACE/HAIC/Y90 后碘油沉积或凝固坏死无强化区不计入活性负荷！较基线缩小 `≥30%` 为 mRECIST PR，活性完全消失 `0.0 mm` 为 mRECIST CR）；<br>**`PVTT_BDTT_GRADE`（离散 0–4 级）**：`0 级`=Vp0/B0 无癌栓 · `1 级`=Vp1/B1 三级亚段微小分支癌栓 · `2 级`=Vp2/B2 二级分支（如右前/右后支或一级肝管）癌栓 · `3 级`=Vp3/B3 门脉左/右主干或左右肝管汇合部癌栓 · `4 级`=Vp4/B4 门脉主干/肠系膜上静脉或胆总管主干癌栓 | `curve`（`MRECIST_VIABLE_SLD`）<br>**`dots`（`PVTT_BDTT_GRADE` 离散散点）** |
| **组 3** | `liver_functional_reserve` | 3. 肝脏储备功能 | `TBIL`<br>`DBIL`<br>`ALB`<br>`INR_VALUE`<br>`CHILD_PUGH_GRADE` | 血清总胆红素<br>血清直接胆红素<br>血清白蛋白<br>凝血酶原国际标准化比值<br>Child-Pugh 肝功能储备分级（A/B/C 1–3级） | TBIL<br>DBIL<br>ALB<br>INR<br>Child-Pugh | `μmol/L`<br>`μmol/L`<br>`g/L`<br>`比值`<br>`级` (1–3) | **TBIL**：正常 `3.4–20.5 μmol/L`（`<34.2` 为 Child-Pugh 1分，`34.2–51.3` 为 2分，`>51.3` 为 3分；大范围肝切除术前减黄要求 `TBIL <50 μmol/L`）；**DBIL**：正常 `0.0–6.8 μmol/L`（`DBIL/TBIL >60%` 提示胆汁淤积/胆道梗阻）；**ALB**：正常 `35.0–50.0 g/L`（`>35` 为 1分，`28–35` 为 2分，`<28` 为 3分；联合 TBIL 可算客观 ALBI 评分）；**INR**：正常 `0.85–1.15`（`<1.7` 为 1分）；<br>**`CHILD_PUGH_GRADE`（离散 1–3 级）**：`1 级` = **A 级（5–6 分，代偿良好，手术/介入/靶免绿灯）** · `2 级` = **B 级（7–9 分，轻中度失代偿，须先保肝/减黄/消腹水纠偏）** · `3 级` = **C 级（10–15 分，重度失代偿，抗肿瘤系统治疗禁忌）** | `curve`（`TBIL` / `DBIL` / `ALB` / `INR_VALUE`）<br>**`dots`（`CHILD_PUGH_GRADE` 离散散点）** |
| **组 4** | `biliary_drainage_stent` | 4. 胆汁淤积与胆道引流/支架通畅 | `ALP_LEVEL`<br>`GGT_LEVEL`<br>`BILIARY_STENT_GRADE` | 血清碱性磷酸酶<br>血清 γ-谷氨酰转移酶<br>胆道引流与支架通畅分级（0–3级） | ALP<br>GGT<br>Stent Grade | `U/L`<br>`U/L`<br>`级` (0–3) | **ALP**：正常 `45–125 U/L`；**GGT**：正常 `10–60 U/L`（ALP 与 GGT 同步飙升是胆道机械性梗阻、支架胆泥淤积或肝内胆管浸润的敏感前哨）；<br>**`BILIARY_STENT_GRADE`（离散 0–3 级）**：`0 级` = 胆道自然通畅或根治术后胆肠吻合口通畅（无支架/引流管） · `1 级` = ERCP 塑料/金属支架（SEMS）或 PTCD 管在位且引流通畅，黄疸消退无发热 · `2 级` = 支架胆泥轻度淤积/引流减慢伴 ALP/GGT 抬升（需利胆冲洗并择期换管） · `3 级` = **支架完全堵塞 / 急性梗阻性胆管炎（寒战高热 + 黄疸骤升 + 右上腹痛 Charcot 三联征，须急诊停抗肿瘤药 + 静脉抗感染 + 急诊 ERCP/PTCD 解压！）** | `curve`（`ALP_LEVEL` / `GGT_LEVEL`）<br>**`dots`（`BILIARY_STENT_GRADE` 离散散点）** |
| **组 5** | `hbv_hcv_antiviral` | 5. 乙肝/丙肝病毒复制与抗病毒防线 | `HBV_DNA_LOG`<br>`ALT`<br>`AST` | 高敏乙肝病毒 DNA 对数定量<br>丙氨酸氨基转移酶<br>天门冬氨酸氨基转移酶 | HBV-DNA<br>ALT<br>AST | `log10 IU/mL`<br>`U/L`<br>`U/L` | **`HBV_DNA_LOG`**：超高敏 PCR 下限 `<20 IU/mL`（对应 `≤1.30 log10 IU/mL`，未检出/阴性统一记为 **`1.00 log10 IU/mL`**）；所有 `HBsAg+` 患者须全程口服 ETV/TDF/TAF 压制在 `<1.30`；若治疗中反弹 `≥2.00 log10 IU/mL`（`≥100 IU/mL`）或上升 `≥1 log` 提示漏服或耐药再激活危象！**ALT / AST**：正常 `7–40 / 13–35 U/L`（TACE/HAIC 后一过性缺血性转氨酶升高通常 5–7 天回落；持续 `>3–5×ULN` 须鉴别免疫性肝炎、药物性肝损与 HBV 再激活） | `curve` |
| **组 6** | `flr_portal_hematology` | 6. 残肝体积 FLR 与门脉高压血液学 | `SFLR_PCT`<br>`PLT`<br>`ANC`<br>`HB` | 标准残余肝体积比（三维 CT 重建）<br>血小板计数<br>中性粒细胞绝对值<br>血红蛋白浓度 | sFLR<br>PLT<br>ANC<br>Hb | `%`<br>`×10⁹/L`<br>`×10⁹/L`<br>`g/L` | **`SFLR_PCT`（防术后肝衰竭 PHLF 金标准）**：正常无病肝底盘要求 `sFLR ≥25%–30%`；化疗/淤胆受损肝要求 `≥35%–40%`；**乙肝肝硬化背景要求 `sFLR ≥40%–50%`**（未达标者严禁强行大范围切肝，须先行 PVE / Y90 放射性肝叶切除或 ALPPS 促增生）；<br>**PLT**：正常 `100–300 ×10⁹/L`（肝硬化门脉高压脾亢常致基线 `50–90 ×10⁹/L`；吉西他滨化疗或阿帕替尼易叠加血小板减少，`<50 ×10⁹/L` 需阿伐曲泊帕/海曲泊帕或减量）；**ANC**：正常 `1.80–6.30 ×10⁹/L`（GemCis 化疗给药前要求 `≥1.5`）；**Hb**：正常 `120–160 g/L`（骤降伴黑便须警惕食管胃底静脉曲张破裂出血！） | `curve` |
| **组 7** | `tk_ici_ir_adverse` | 7. 靶免联合不良反应 | `SBP_MMHG`<br>`TSH_LEVEL` | 清晨静息收缩压（抗血管生成监测）<br>血清促甲状腺激素（免疫毒性监测） | SBP<br>TSH | `mmHg`<br>`mIU/L` | **SBP**：理想控制目标 `<140 mmHg`（仑伐替尼、阿帕替尼、瑞戈非尼、贝伐珠单抗常在用药 1–4 周诱发血管内皮生长因子抑制性高血压：`140–159 mmHg` 启动氨氯地平/ARB，`≥160 mmHg` 需双联降压或暂停抗血管药防高血压危象与蛋白尿）；**TSH**：正常 `0.27–4.20 mIU/L`（度伐利尤单抗/帕博利珠单抗/卡瑞利珠单抗常致免疫性甲状腺炎：`TSH >10 mIU/L` 或伴乏力怕冷游离 T4 降低时启动左甲状腺素钠替代，无需停用免疫药） | `curve` |
| **组 8** | `fgfr_idh_hyperphos` | 8. FGFR2/IDH1 靶向高磷血症监测 | `SERUM_PHOSPHORUS` | 空腹血清无机磷浓度 | Phos (PO₄) | `mmol/L` | **血清无机磷**：成人正常范围 **`0.85–1.51 mmol/L`**（约 `2.6–4.7 mg/dL`）。**佩米替尼（Pemigatinib）/ 福巴替尼（Futibatinib）抑制肾近曲小管 FGFR1–Klotho 排磷通路**：<br>• **`>1.78 mmol/L`（`>5.5 mg/dL`）**：启动限磷饮食（忌奶制品/动物内脏/坚果/碳酸饮料）+ 随餐口服非钙磷结合剂**碳酸司维拉姆（Sevelamer `800 mg tid`）**；<br>• **`>2.26 mmol/L`（`>7.0 mg/dL`）**：若降磷治疗 1–2 周仍高于此线，须暂停 FGFR2 抑制剂待降至 `<1.78` 后减量重启（**切记：佩米替尼 d15–21 停药休息周必须同步停用司维拉姆，严防反跳性低磷血症 `<0.80 mmol/L`！**） | `curve` |
| **组 9** | `nutrition_sarcopenia_kps` | 9. 营养肌少症与体能评分 | `BODY_WEIGHT_KG`<br>`KPS_SCORE` | 清晨空腹干体重（排除腹水波动）<br>Karnofsky 体能状态评分 | Weight<br>KPS | `kg`<br>`分` (0–100) | **干体重（`BODY_WEIGHT_KG`）**：肝胆肿瘤合并胆汁淤积与肝硬化极易发生**骨骼肌减少症（Sarcopenia，L3 骨骼肌指数下降）**与蛋白质-能量营养不良（鼓励睡前加餐支链氨基酸 BCAA 夜间点心防肝糖原耗竭肌分解）；若数日内体重骤增 `>2–3 kg` 伴腹围增大，须排查门脉高压腹水而非营养好转；**KPS**：`90–100 分` 正常活动，`70–80 分` 生活自理，`<60 分` 需协助照护 | `curve` |

---

### 3.2 九大分组核心指标临床意义与双档案 5 点纵向趋势 / 离散散点完整示例数据

以下提供每组全部 26 项指标在 **5 个标准纵向随访时间点** 上的完整真实质感示例数据，供 `@hepbili-builder` 直接写入 SQLite 种子（`lib/db.mjs`）与 `prototypes/v0.1/demo-data.js`：
- **档案 A（`profile-a` · 周振海 · 56 岁男性）**：**混合型肝细胞-胆管细胞癌（cHCC-CCA，双表型 `HepPar-1+/Arginase-1+` & `CK7+/CK19+`）伴右门脉右前支癌栓（Vp2，`2 级`）与慢性乙肝肝硬化背景（初诊 `sFLR = 32.0%` 不足切肝安全线）** —— 经历 `2026-04` 首诊基线 + 恩替卡韦抗病毒 → `2026-06` 靶免+FOLFOX-HAIC 转化 C3 后活性病灶大缩 → `2026-08` 右门静脉栓塞术（PVE）3 周后 `sFLR` 跃升至 `46.5%` → `2026-09` 解剖性右半肝切除 + 肝门淋巴结清扫术后 1 个月 R0 无瘤 → `2026-11` 术后 3 个月辅助随访全面正常。
- **档案 B（`profile-b` · 沈秋月 · 49 岁女性）**：**肝门部/肝内浸润型胆管癌（Bismuth-Corlette IIIb 型伴左叶浸润及肺/淋巴结转移，NGS 检出 `FGFR2::BICC1` 融合，初诊重度梗阻性黄疸 `TBIL 168.5 μmol/L`）** —— 经历 `2026-04` 首诊重度黄疸基线 → `2026-05` ERCP 双侧塑料支架精准减黄达标启治 TOPAZ-1（度伐利尤单抗+GC） → `2026-08` 塑料支架胆泥堵塞诱发急性胆管炎（`3 级`）伴一线疾病进展，急诊更换金属支架（SEMS）解压 → `2026-09` 二线切入 `FGFR2` 靶向药佩米替尼（Pemigatinib）第 1 周期病灶骤缩但出现典型高磷血症 `2.04 mmol/L` → `2026-11` 司维拉姆+间歇周停降磷药精准控磷下佩米替尼第 4 周期持续深度 PR（`KPS 90 分`）。

#### 分组 1：双轨肿瘤血清标志物（`dual_tumor_markers`）
- **核心指标**：`SERUM_AFP`（`ng/mL`）、`PIVKA_II`（`mAU/mL`）、`CA19_9`（`U/mL`）、`CEA_LEVEL`（`ng/mL`），全部为 `chartMode: 'curve'`。
- **临床意义**：cHCC-CCA 因肿瘤内并存肝细胞癌克隆与胆管细胞癌克隆，单一监测 AFP 会漏检胆管克隆进展，单一监测 CA19-9 则会漏检肝细胞克隆复发；**「`AFP + PIVKA-II`（肝细胞轨）+ `CA19-9 + CEA`（胆管上皮轨）」四联双轨同屏追踪**是鉴别主导亚克隆演变的核心武器。对于肝门部/肝内胆管癌（档案 B），初诊重度梗阻性黄疸时胆管上皮受压炎症可使 `CA19_9` 虚高（`1280 U/mL`），必须在 ERCP/PTCD 减黄后复测才代表真实肿瘤基线（`620 U/mL`），且重度黄疸致脂溶性维生素 K 吸收障碍会使 `PIVKA_II` 非肿瘤性轻度升高，补充维生素 K1 减黄后即恢复正常。
- **5 点趋势示例数据**：
  - **档案 A（周振海 · cHCC-CCA 双表型 · 四项标志物初诊双轨齐升 → 转化退缩 → 切肝后全面归零正常）**：
    - `2026-04-10`（首诊基线）：`SERUM_AFP = 685.0 ng/mL` · `PIVKA_II = 1420 mAU/mL` · `CA19_9 = 468.0 U/mL` · `CEA_LEVEL = 11.8 ng/mL`
    - `2026-06-18`（靶免+FOLFOX-HAIC C3 转化评估）：`SERUM_AFP = 64.5 ng/mL` · `PIVKA_II = 135 mAU/mL` · `CA19_9 = 78.0 U/mL` · `CEA_LEVEL = 4.2 ng/mL`
    - `2026-08-05`（PVE 术后 3 周切肝前复核）：`SERUM_AFP = 22.8 ng/mL` · `PIVKA_II = 48 mAU/mL` · `CA19_9 = 41.5 U/mL` · `CEA_LEVEL = 3.1 ng/mL`
    - `2026-09-20`（解剖性右半肝切除术后 1 个月）：`SERUM_AFP = 5.8 ng/mL` · `PIVKA_II = 26 mAU/mL` · `CA19_9 = 24.0 U/mL` · `CEA_LEVEL = 2.3 ng/mL`
    - `2026-11-22`（术后 3 个月辅助随访）：`SERUM_AFP = 4.6 ng/mL` · `PIVKA_II = 24 mAU/mL` · `CA19_9 = 21.5 U/mL` · `CEA_LEVEL = 2.1 ng/mL`
  - **档案 B（沈秋月 · Klatskin IIIb / iCCA `FGFR2::BICC1` 融合 · 胆管轨 CA19-9/CEA 高表达而 AFP 正常，减黄后一线波动进展，二线佩米替尼靶向深度下降）**：
    - `2026-04-12`（首诊重度梗阻性黄疸基线）：`SERUM_AFP = 3.8 ng/mL` · `PIVKA_II = 86 mAU/mL`（淤胆缺维生素 K 轻度升高） · `CA19_9 = 1280.0 U/mL`（含淤胆假性放大） · `CEA_LEVEL = 18.6 ng/mL`
    - `2026-05-04`（ERCP 支架减黄达标 + 维生素 K1 纠正后真实基线）：`SERUM_AFP = 3.5 ng/mL` · `PIVKA_II = 28 mAU/mL` · `CA19_9 = 620.0 U/mL` · `CEA_LEVEL = 16.4 ng/mL`
    - `2026-08-10`（一线 TOPAZ-1 第 5 个月支架堵塞伴肝内病灶进展）：`SERUM_AFP = 4.1 ng/mL` · `PIVKA_II = 32 mAU/mL` · `CA19_9 = 895.0 U/mL` · `CEA_LEVEL = 24.2 ng/mL`
    - `2026-09-25`（换金属支架 SEMS + 二线佩米替尼 C1 结束）：`SERUM_AFP = 3.6 ng/mL` · `PIVKA_II = 25 mAU/mL` · `CA19_9 = 148.0 U/mL` · `CEA_LEVEL = 6.8 ng/mL`
    - `2026-11-24`（佩米替尼 C4 深度靶向缓解随访）：`SERUM_AFP = 3.4 ng/mL` · `PIVKA_II = 23 mAU/mL` · `CA19_9 = 54.0 U/mL` · `CEA_LEVEL = 3.6 ng/mL`

#### 分组 2：肝脏靶病灶影像负荷（`hepatic_lesion_burden`）—— **含离散散点 `PVTT_BDTT_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：
  1. `MRECIST_VIABLE_SLD`（增强 MRI/CT 动脉期强化活性靶病灶径线之和，`mm`，`chartMode: 'curve'`）；
  2. `PVTT_BDTT_GRADE`（门静脉癌栓 Vp0–Vp4 / 胆管癌栓 B0–B4 侵犯等级，`级`，0–4 级，**`chartMode: 'dots'` 离散散点**）。
- **临床意义**：肝癌与富血供 cHCC-CCA 接受 HAIC/TACE/Y90 及抗血管靶免后，病灶总体积初期可能缩小不明显，但肿瘤内部已发生广泛液化凝固性坏死（无动脉期强化），采用 **改良实体瘤疗效评价标准（mRECIST）测量「存活强化区径线之和」** 才能精准识别转化手术时机；同时门脉癌栓（PVTT）从二级分支（`2 级` Vp2）退缩回亚段（`1 级` Vp1）乃至完全机化无强化，是安全实施半肝切除的核心标志。
- **5 点趋势与离散散点示例数据**：
  - **档案 A（周振海 · cHCC-CCA 右肝巨块伴门脉右前支癌栓 Vp2 `2 级` → 转化后缩退至 `24.0 mm` 癌栓 `1 级` → 切肝后 `0.0 mm` 且无癌栓 `0 级`）**：
    - `2026-04-10`（首诊普美显 MRI 基线）：`MRECIST_VIABLE_SLD = 86.0 mm` · `PVTT_BDTT_GRADE = 2 级`（门静脉右前叶二级分支癌栓 Vp2）
    - `2026-06-18`（转化 C3 后 MRI 评估）：`MRECIST_VIABLE_SLD = 28.0 mm`（mRECIST 缩小 67% 达显著 PR） · `PVTT_BDTT_GRADE = 1 级`（右前支主干癌栓坏死回缩至三级细小分支内机化）
    - `2026-08-05`（PVE 后术前 MRI 复核）：`MRECIST_VIABLE_SLD = 24.0 mm` · `PVTT_BDTT_GRADE = 1 级`（残余机化栓无进展，左门脉主干完全洁净）
    - `2026-09-20`（右半肝 R0 切除术后 1 个月复查）：`MRECIST_VIABLE_SLD = 0.0 mm`（残肝无活性病灶） · `PVTT_BDTT_GRADE = 0 级`（Vp0 无癌栓）
    - `2026-11-22`（术后 3 个月普美显 MRI 随访）：`MRECIST_VIABLE_SLD = 0.0 mm`（持续无瘤 NED） · `PVTT_BDTT_GRADE = 0 级`（Vp0）
  - **档案 B（沈秋月 · Bismuth IIIb 肝门部-左叶浸润型胆管癌 `FGFR2::BICC1` 融合 · 左肝管腔内癌栓浸润 `2 级`，二线佩米替尼后靶病灶由 `61.0 mm` 骤缩至 `19.0 mm`）**：
    - `2026-04-12`（首诊增强 MRI+MRCP 基线）：`MRECIST_VIABLE_SLD = 58.0 mm` · `PVTT_BDTT_GRADE = 2 级`（左侧一级至二级肝管受累伴管腔内肿瘤栓子 B2，门脉主干未受侵）
    - `2026-05-04`（减黄后一线 TOPAZ-1 启治前）：`MRECIST_VIABLE_SLD = 58.0 mm` · `PVTT_BDTT_GRADE = 2 级`
    - `2026-08-10`（一线 TOPAZ-1 第 5 个月进展评估）：`MRECIST_VIABLE_SLD = 68.0 mm`（肝内病灶增大 PD） · `PVTT_BDTT_GRADE = 2 级`
    - `2026-09-25`（二线佩米替尼 C1–C2 靶向首次评估）：`MRECIST_VIABLE_SLD = 28.5 mm`（迅速达 PR！） · `PVTT_BDTT_GRADE = 1 级`（胆管壁浸润明显变薄）
    - `2026-11-24`（佩米替尼 C4 复查）：`MRECIST_VIABLE_SLD = 19.0 mm`（较二线基线缩小 72% 深度 PR） · `PVTT_BDTT_GRADE = 1 级`

#### 分组 3：肝脏储备功能（`liver_functional_reserve`）—— **含离散散点 `CHILD_PUGH_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：`TBIL`（`μmol/L`）、`DBIL`（`μmol/L`）、`ALB`（`g/L`）、`INR_VALUE`（`比值`）为 `chartMode: 'curve'`；**`CHILD_PUGH_GRADE`**（`1 级`=Child-Pugh A 5–6分，`2 级`=Child-Pugh B 7–9分，`3 级`=Child-Pugh C 10–15分）为 **`chartMode: 'dots'` 离散散点**。
- **临床意义**：肝胆癌一切局部与系统治疗均建立在「保肝底盘」之上——有时肿瘤缩小了但肝功能跌入 Child-Pugh C 级，患者反而丧失生存获益；反之，像档案 B 这类因胆管机械性梗阻导致的「假性 Child-Pugh B 级（8 分）」，只要通过 ERCP/PTCD 精准减黄 + 补充维生素 K1，2 周内即可逆转回 **Child-Pugh A 级（`1 级`）** 从而安全接受标准免疫联合化疗与靶向治疗！
- **5 点趋势与离散散点示例数据**：
  - **档案 A（周振海 · 代偿期乙肝肝硬化全程稳守 Child-Pugh A 级 `1 级`，右半肝切除后经充足 sFLR 保障无术后肝衰）**：
    - `2026-04-10`（首诊基线）：`TBIL = 18.6 μmol/L` · `DBIL = 6.2 μmol/L` · `ALB = 39.5 g/L` · `INR_VALUE = 1.08` · `CHILD_PUGH_GRADE = 1 级`（A级 5分）
    - `2026-06-18`（HAIC+靶免 C3 后）：`TBIL = 21.4 μmol/L` · `DBIL = 7.5 μmol/L` · `ALB = 38.2 g/L` · `INR_VALUE = 1.12` · `CHILD_PUGH_GRADE = 1 级`（A级 5分）
    - `2026-08-05`（PVE 后切肝前评估，ICG R15 `6.8%`）：`TBIL = 17.2 μmol/L` · `DBIL = 5.8 μmol/L` · `ALB = 40.6 g/L` · `INR_VALUE = 1.06` · `CHILD_PUGH_GRADE = 1 级`（A级 5分）
    - `2026-09-20`（右半肝切除术后 1 个月）：`TBIL = 22.8 μmol/L` · `DBIL = 8.1 μmol/L` · `ALB = 37.8 g/L` · `INR_VALUE = 1.14` · `CHILD_PUGH_GRADE = 1 级`（A级 5分，未发生术后肝衰竭 PHLF）
    - `2026-11-22`（术后 3 个月随访）：`TBIL = 15.4 μmol/L` · `DBIL = 5.1 μmol/L` · `ALB = 42.5 g/L` · `INR_VALUE = 1.04` · `CHILD_PUGH_GRADE = 1 级`（A级 5分）
  - **档案 B（沈秋月 · 初诊重度梗阻性黄疸致 Child-Pugh B 级 `2 级` → ERCP 减黄逆转回 A 级 `1 级` → 8 月塑料支架堵塞胆管炎短暂升至 B 级 `2 级` → 换金属支架+佩米替尼后稳居 A 级 `1 级`）**：
    - `2026-04-12`（首诊重度梗阻性黄疸）：`TBIL = 168.5 μmol/L` · `DBIL = 136.2 μmol/L` · `ALB = 34.2 g/L` · `INR_VALUE = 1.38`（脂溶性维生素 K 吸收障碍） · `CHILD_PUGH_GRADE = 2 级`（B级 8分，暂缓全身化疗先行减黄）
    - `2026-05-04`（ERCP 双侧支架引流 3 周 + 肌注维生素 K1 后）：`TBIL = 26.4 μmol/L` · `DBIL = 14.8 μmol/L` · `ALB = 38.6 g/L` · `INR_VALUE = 1.05` · `CHILD_PUGH_GRADE = 1 级`（逆转为 Child-Pugh A级 5分，顺利启动 TOPAZ-1！）
    - `2026-08-10`（塑料支架胆泥堵塞伴急性胆管炎发作日）：`TBIL = 64.0 μmol/L` · `DBIL = 49.5 μmol/L` · `ALB = 35.4 g/L` · `INR_VALUE = 1.16` · `CHILD_PUGH_GRADE = 2 级`（B级 7分，急诊更换全覆膜金属支架 SEMS）
    - `2026-09-25`（金属支架通畅 + 佩米替尼 C1 结束）：`TBIL = 15.8 μmol/L` · `DBIL = 6.4 μmol/L` · `ALB = 40.2 g/L` · `INR_VALUE = 1.02` · `CHILD_PUGH_GRADE = 1 级`（A级 5分）
    - `2026-11-24`（佩米替尼 C4 随访）：`TBIL = 13.6 μmol/L` · `DBIL = 5.2 μmol/L` · `ALB = 41.8 g/L` · `INR_VALUE = 1.01` · `CHILD_PUGH_GRADE = 1 级`（A级 5分）

#### 分组 4：胆汁淤积与胆道引流/支架通畅（`biliary_drainage_stent`）—— **含离散散点 `BILIARY_STENT_GRADE` (`chartMode: 'dots'`)**
- **核心指标**：`ALP_LEVEL`（`U/L`，`curve`）、`GGT_LEVEL`（`U/L`，`curve`）、**`BILIARY_STENT_GRADE`**（`0–3 级`，**`chartMode: 'dots'` 离散散点**）。
- **临床意义**：肝门部与肝内大胆管癌患者常长期携带 ERCP 内支架（塑料支架平均通畅期仅 3 个月，自膨式金属支架 SEMS 约 6–9 个月）或外置 PTCD 引流管。**一旦 `ALP`、`GGT` 伴直接胆红素突发性回升，且患者出现寒战高热（`>38.5℃`）、墨菲征/肝区叩痛或 PTCD 引流液变混浊墨绿色减少（`BILIARY_STENT_GRADE = 3 级`），属于危及生命的急性梗阻性胆管炎危象**——此时严禁误判为普通肿瘤热或盲目继续打化疗/免疫药，必须第一时间急诊抗感染并疏通/更换胆道支架！
- **5 点趋势与离散散点示例数据**：
  - **档案 A（周振海 · 外周右肝实质肿块未压迫肝门汇合部，全程无需置入胆道支架 `0 级`，切肝后胆酶完全正常）**：
    - `2026-04-10`（首诊基线）：`ALP_LEVEL = 168 U/L` · `GGT_LEVEL = 142 U/L` · `BILIARY_STENT_GRADE = 0 级`（肝门胆管自然通畅，未置支架）
    - `2026-06-18`（转化 C3 后）：`ALP_LEVEL = 124 U/L` · `GGT_LEVEL = 96 U/L` · `BILIARY_STENT_GRADE = 0 级`
    - `2026-08-05`（PVE 后）：`ALP_LEVEL = 118 U/L` · `GGT_LEVEL = 85 U/L` · `BILIARY_STENT_GRADE = 0 级`
    - `2026-09-20`（右半肝切除术后 1 个月，左肝管自然通畅无狭窄）：`ALP_LEVEL = 112 U/L` · `GGT_LEVEL = 68 U/L` · `BILIARY_STENT_GRADE = 0 级`
    - `2026-11-22`（术后 3 个月）：`ALP_LEVEL = 92 U/L` · `GGT_LEVEL = 46 U/L` · `BILIARY_STENT_GRADE = 0 级`
  - **档案 B（沈秋月 · 完整呈现「重度梗阻 `3 级` → 塑料支架通畅 `1 级` → 3 个月胆泥堵管急性胆管炎 `3 级` → 换金属支架 SEMS 持久通畅 `1 级`」的教科书级胆道闭环）**：
    - `2026-04-12`（首诊 Bismuth IIIb 重度胆道梗阻）：`ALP_LEVEL = 645 U/L` · `GGT_LEVEL = 820 U/L` · `BILIARY_STENT_GRADE = 3 级`（左右肝管汇合部重度狭窄梗阻，当周行 ERCP 双侧塑料支架置入）
    - `2026-05-04`（ERCP 双侧塑料支架引流通畅 + 熊去氧胆酸口服）：`ALP_LEVEL = 185 U/L` · `GGT_LEVEL = 210 U/L` · `BILIARY_STENT_GRADE = 1 级`（支架在位引流通畅）
    - `2026-08-10`（塑料支架满 3.5 个月发生胆泥堵塞伴寒战发热 `38.9℃` 急性胆管炎）：`ALP_LEVEL = 410 U/L` · `GGT_LEVEL = 530 U/L` · `BILIARY_STENT_GRADE = 3 级`（**支架堵塞胆管炎预警**！急诊头孢哌酮舒巴坦抗感染 + ERCP 拔除堵塞塑料管并更换双侧金属支架 SEMS）
    - `2026-09-25`（金属支架 SEMS 畅通 + 佩米替尼肿瘤退缩解除外压）：`ALP_LEVEL = 132 U/L` · `GGT_LEVEL = 118 U/L` · `BILIARY_STENT_GRADE = 1 级`（金属支架在位通畅）
    - `2026-11-24`（佩米替尼 C4 随访）：`ALP_LEVEL = 108 U/L` · `GGT_LEVEL = 76 U/L` · `BILIARY_STENT_GRADE = 1 级`（SEMS 持续通畅，无发热黄疸）

#### 分组 5：乙肝/丙肝病毒复制与抗病毒防线（`hbv_hcv_antiviral`）
- **核心指标**：`HBV_DNA_LOG`（`log10 IU/mL`）、`ALT`（`U/L`）、`AST`（`U/L`），全部为 `chartMode: 'curve'`。
- **临床意义**：档案 A 为典型 `HBsAg(+)` 慢性乙肝肝硬化合并 cHCC-CCA，初诊高病毒载量（`4.65 log10 IU/mL`），在首次 FOLFOX-HAIC 与度伐利尤单抗+仑伐替尼给药前即启动 **恩替卡韦（ETV `0.5 mg qd`）终身不断药**，迅速实现病毒学完全应答（`<20 IU/mL`，记为 `1.00 log10 IU/mL`），从而保障了后续 PVE 与右半肝切除全程零乙肝再激活；档案 B 为 `HBsAg(-) / HBcAb(+)` 既往隐匿性乙肝感染，在接受 GemCis 化疗联合免疫治疗前同步口服 **富马酸丙酚替诺福韦（TAF `25 mg qd`）** 预防性抗病毒，`HBV-DNA` 始终锁定 `<20 IU/mL`（`1.00 log10 IU/mL`）。
- **5 点趋势示例数据**：
  - **档案 A（周振海 · `HBsAg+` 恩替卡韦强效压制 HBV-DNA 由 `4.65` 直降至 `1.00 log10 IU/mL` 持续阴性）**：
    - `2026-04-10`（首诊抗病毒前基线）：`HBV_DNA_LOG = 4.65 log10 IU/mL`（`4.47×10⁴ IU/mL`，当日启动恩替卡韦 `0.5 mg qd`） · `ALT = 58 U/L` · `AST = 64 U/L`
    - `2026-06-18`（HAIC+靶免 C3 后）：`HBV_DNA_LOG = 1.45 log10 IU/mL`（`28 IU/mL`，下降 >3.2-log） · `ALT = 42 U/L` · `AST = 46 U/L`
    - `2026-08-05`（PVE 后切肝前）：`HBV_DNA_LOG = 1.00 log10 IU/mL`（`<20 IU/mL` 超高敏 PCR 完全转阴！） · `ALT = 29 U/L` · `AST = 31 U/L`
    - `2026-09-20`（右半肝切除术后 1 个月）：`HBV_DNA_LOG = 1.00 log10 IU/mL`（`<20 IU/mL`） · `ALT = 36 U/L` · `AST = 34 U/L`
    - `2026-11-22`（术后 3 个月随访）：`HBV_DNA_LOG = 1.00 log10 IU/mL`（`<20 IU/mL` 持续阴性，终身不擅自停药） · `ALT = 24 U/L` · `AST = 26 U/L`
  - **档案 B（沈秋月 · `HBsAg- / HBcAb+` 隐匿性既往感染，TAF 预防下 HBV-DNA 全程 `1.00 log10 IU/mL` 阴性，ALT/AST 随淤胆解除恢复正常）**：
    - `2026-04-12`（首诊重度淤胆性肝酶升高）：`HBV_DNA_LOG = 1.00 log10 IU/mL`（`<20 IU/mL`） · `ALT = 146 U/L` · `AST = 128 U/L`
    - `2026-05-04`（ERCP 减黄后 + TAF `25 mg qd` 预防启动）：`HBV_DNA_LOG = 1.00 log10 IU/mL` · `ALT = 38 U/L` · `AST = 34 U/L`
    - `2026-08-10`（支架堵塞胆管炎期一过性肝酶波动）：`HBV_DNA_LOG = 1.00 log10 IU/mL` · `ALT = 92 U/L` · `AST = 84 U/L`
    - `2026-09-25`（换金属支架 + 佩米替尼 C1）：`HBV_DNA_LOG = 1.00 log10 IU/mL` · `ALT = 31 U/L` · `AST = 29 U/L`
    - `2026-11-24`（佩米替尼 C4）：`HBV_DNA_LOG = 1.00 log10 IU/mL` · `ALT = 26 U/L` · `AST = 25 U/L`

#### 分组 6：残肝体积 FLR 与门脉高压血液学（`flr_portal_hematology`）
- **核心指标**：`SFLR_PCT`（`%`）、`PLT`（`×10⁹/L`）、`ANC`（`×10⁹/L`）、`HB`（`g/L`），全部为 `chartMode: 'curve'`。
- **临床意义**：**术后肝衰竭（PHLF）是肝胆外科围手术期头号死因**。档案 A 合并乙肝肝硬化，拟行解剖性右半肝切除时初诊三维 CT 测算左半肝标准残余肝体积比 `SFLR_PCT` 仅 **`32.0%`**（低于乙肝肝硬化安全红线 `≥40%`！），且伴轻度脾亢 `PLT 96×10⁹/L`。经 3 周期转化缩瘤后实施 **经皮右门静脉栓塞术（PVE）**，阻断右侧门脉血流促使左侧残肝代偿性肥大，3 周后复查 `SFLR_PCT` 跃升至 **`46.5%`**，切肝术后残肝继续再生至 `68.0% → 76.5%`，完美跨越肝衰雷区！
- **5 点趋势示例数据**：
  - **档案 A（周振海 · PVE 促残肝体积从 `32.0%` 增生至 `46.5%` 安全切肝，术后再生至 `76.5%`）**：
    - `2026-04-10`（首诊三维 CT 肝体积重建基线）：`SFLR_PCT = 32.0 %`（左半肝拟保留体积不足肝硬化 `40%` 安全线，暂不可直接右半肝切除） · `PLT = 96 ×10⁹/L` · `ANC = 2.85 ×10⁹/L` · `HB = 134 g/L`
    - `2026-06-18`（转化 C3 后，拟行右门脉栓塞 PVE 前）：`SFLR_PCT = 34.5 %` · `PLT = 88 ×10⁹/L` · `ANC = 2.10 ×10⁹/L` · `HB = 126 g/L`
    - `2026-08-05`（**右门静脉栓塞术 PVE 后第 21 天三维 CT 复测**）：`SFLR_PCT = 46.5 %`（左肝体积显著代偿增生跨过 `≥40%` 肝硬化红线，获准手术！） · `PLT = 104 ×10⁹/L` · `ANC = 2.95 ×10⁹/L` · `HB = 130 g/L`
    - `2026-09-20`（解剖性右半肝切除术后 1 个月左残肝再生复查）：`SFLR_PCT = 68.0 %` · `PLT = 118 ×10⁹/L` · `ANC = 3.20 ×10⁹/L` · `HB = 122 g/L`
    - `2026-11-22`（术后 3 个月残肝充分再生）：`SFLR_PCT = 76.5 %` · `PLT = 126 ×10⁹/L` · `ANC = 3.45 ×10⁹/L` · `HB = 138 g/L`
  - **档案 B（沈秋月 · 伴双肺微转移属系统治疗人群，模拟扩大左半肝评估基线 `SFLR_PCT 54.0%`；一线 GemCis 化疗期出现轻中度骨髓抑制，换二线口服佩米替尼后三系完全恢复）**：
    - `2026-04-12`（首诊基线）：`SFLR_PCT = 54.0 %`（右肝未受侵体积充足，因 M1 远处微结节定为系统治疗） · `PLT = 218 ×10⁹/L` · `ANC = 4.60 ×10⁹/L` · `HB = 124 g/L`
    - `2026-05-04`（一线 TOPAZ-1 GemCis 启治前）：`SFLR_PCT = 54.0 %` · `PLT = 205 ×10⁹/L` · `ANC = 3.85 ×10⁹/L` · `HB = 122 g/L`
    - `2026-08-10`（GemCis 4 周期化疗后骨髓抑制期）：`SFLR_PCT = 52.5 %` · `PLT = 92 ×10⁹/L`（吉西他滨相关性血小板减少 1 级） · `ANC = 1.65 ×10⁹/L` · `HB = 104 g/L`
    - `2026-09-25`（停化疗转入无细胞毒口服佩米替尼 C1）：`SFLR_PCT = 55.0 %` · `PLT = 176 ×10⁹/L` · `ANC = 3.10 ×10⁹/L` · `HB = 116 g/L`
    - `2026-11-24`（佩米替尼 C4 随访）：`SFLR_PCT = 56.5 %` · `PLT = 198 ×10⁹/L` · `ANC = 3.40 ×10⁹/L` · `HB = 126 g/L`

#### 分组 7：靶免联合不良反应（`tk_ici_ir_adverse`）
- **核心指标**：`SBP_MMHG`（清晨静息收缩压，`mmHg`，`chartMode: 'curve'`）、`TSH_LEVEL`（促甲状腺激素，`mIU/L`，`chartMode: 'curve'`）。
- **临床意义**：仑伐替尼、阿帕替尼、贝伐珠单抗等抗血管药物通过抑制一氧化氮合成常在启治 2 周内升高收缩压（`SBP ≥140–160 mmHg`），需家庭晨起血压打卡并早用氨氯地平/缬沙坦干预（血压达标者的抗血管疗效往往更佳，切忌擅自停抗癌药）；而 PD-1/PD-L1 抑制剂（度伐利尤单抗/帕博利珠单抗/卡瑞利珠单抗）在 15%–20% 患者中诱发免疫相关性甲状腺功能减退（`TSH` 升高），仅需每日晨起空腹补充左甲状腺素钠（优甲乐）即可平稳继续免疫治疗。
- **5 点趋势示例数据**：
  - **档案 A（周振海 · 转化期仑伐替尼致血压升至 `152 mmHg`、度伐利尤单抗致 `TSH` 升至 `9.80 mIU/L`，经氨氯地平 `5 mg qd` 与优甲乐 `25 μg qd` 精准控制）**：
    - `2026-04-10`（首诊基线）：`SBP_MMHG = 124 mmHg` · `TSH_LEVEL = 2.15 mIU/L`
    - `2026-06-18`（仑伐替尼+度伐利尤单抗转化期）：`SBP_MMHG = 152 mmHg`（CTCAE 2级高血压，加用苯磺酸氨氯地平 `5 mg qd`） · `TSH_LEVEL = 9.80 mIU/L`（免疫相关亚临床甲减，启动优甲乐 `25 μg qd`）
    - `2026-08-05`（术前停仑伐替尼洗脱期 + 优甲乐维持）：`SBP_MMHG = 128 mmHg` · `TSH_LEVEL = 4.10 mIU/L`
    - `2026-09-20`（右半肝切除术后 1 个月）：`SBP_MMHG = 122 mmHg` · `TSH_LEVEL = 3.25 mIU/L`
    - `2026-11-22`（术后 3 个月随访）：`SBP_MMHG = 120 mmHg` · `TSH_LEVEL = 2.80 mIU/L`
  - **档案 B（沈秋月 · 一线度伐利尤单抗未联用抗血管 TKI 血压全程平稳，仅轻度 TSH 波动未超干预线）**：
    - `2026-04-12`（首诊基线）：`SBP_MMHG = 116 mmHg` · `TSH_LEVEL = 1.85 mIU/L`
    - `2026-05-04`（一线启治前）：`SBP_MMHG = 118 mmHg` · `TSH_LEVEL = 1.92 mIU/L`
    - `2026-08-10`（度伐利尤单抗 4 周期后）：`SBP_MMHG = 120 mmHg` · `TSH_LEVEL = 4.65 mIU/L`（FT4 正常，无症状随访）
    - `2026-09-25`（二线佩米替尼 C1）：`SBP_MMHG = 118 mmHg` · `TSH_LEVEL = 3.40 mIU/L`
    - `2026-11-24`（佩米替尼 C4）：`SBP_MMHG = 116 mmHg` · `TSH_LEVEL = 2.60 mIU/L`

#### 分组 8：FGFR2/IDH1 靶向高磷血症监测（`fgfr_idh_hyperphos`）
- **核心指标**：`SERUM_PHOSPHORUS`（空腹血清无机磷，`mmol/L`，`chartMode: 'curve'`）。
- **临床意义**：**高磷血症是 `FGFR2` 选择性抑制剂（佩米替尼 Pemigatinib / 福巴替尼 Futibatinib）最具辨识度的药效动力学在靶效应（On-target Pharmacodynamic Marker）**！因为肾脏近曲小管依赖 FGFR1–Klotho 信号排泄无机磷，服药后第 7–14 天约 70%–80% 的胆管癌患者血磷会跨过 `1.51 mmol/L` 上限：当 `>1.78 mmol/L`（`5.5 mg/dL`）时启动低磷食谱 + 随餐嚼服**碳酸司维拉姆（Sevelamer）**，并且在佩米替尼「服 2 周停 1 周」的第 15–21 天停药窗口期**必须同步停服司维拉姆**以防低磷性肌无力；同时每 2 周期配合眼科光学相干断层扫描（OCT）筛查浆液性视网膜脱离（RPED）。
- **5 点趋势示例数据**：
  - **档案 A（周振海 · 未使用 FGFR2 抑制剂，空腹血磷全程处于 `1.08–1.22 mmol/L` 正常生理区间）**：
    - `2026-04-10` → `2026-06-18` → `2026-08-05` → `2026-09-20` → `2026-11-22`：`SERUM_PHOSPHORUS` 依次为 `1.12` → `1.18` → `1.15` → `1.08` → `1.16 mmol/L`
  - **档案 B（沈秋月 · `FGFR2::BICC1` 融合阳性 · 二线口服佩米替尼 `13.5 mg qd` 第 14 天血磷升至 `2.04 mmol/L` 触发司维拉姆降磷闭环，C4 精准稳定于 `1.42 mmol/L`）**：
    - `2026-04-12`（首诊基线）：`SERUM_PHOSPHORUS = 1.14 mmol/L`
    - `2026-05-04`（一线 TOPAZ-1 期）：`SERUM_PHOSPHORUS = 1.10 mmol/L`
    - `2026-08-10`（二线换药前基线）：`SERUM_PHOSPHORUS = 1.16 mmol/L`
    - `2026-09-25`（**佩米替尼 `13.5 mg qd` C1 第 14 天峰值复查**）：`SERUM_PHOSPHORUS = 2.04 mmol/L`（`>1.78 mmol/L` 达在靶高磷干预线，无异位钙化，眼科 OCT 阴性；启动限磷饮食 + 服药周随餐碳酸司维拉姆 `800 mg tid`、第 3 周停药期同步停司维拉姆，无需减停佩米替尼！）
    - `2026-11-24`（佩米替尼 C4 第 14 天复查）：`SERUM_PHOSPHORUS = 1.42 mmol/L`（完美回归 `0.85–1.51 mmol/L` 正常安全带！）

#### 分组 9：营养肌少症与体能评分（`nutrition_sarcopenia_kps`）
- **核心指标**：`BODY_WEIGHT_KG`（清晨空腹干体重，`kg`，`chartMode: 'curve'`）、`KPS_SCORE`（Karnofsky 体能评分，`分`，`chartMode: 'curve'`）。
- **临床意义**：肝硬化与胆汁淤积患者夜间肝糖原储备仅够维持 4–6 小时，极易动用骨骼肌分解供能诱发**肌少症（Sarcopenia，显著增加切肝并发症与化疗/TKI 剂量限制性毒性）**。临床营养规范倡导**「睡前加餐（Late Evening Snack, LES，含 50g 复合碳水 + 支链氨基酸 BCAA 乳清蛋白）」**，并监测排除腹水干扰的清晨干体重与 KPS 体能恢复。
- **5 点趋势示例数据**：
  - **档案 A（周振海 · 身高 173 cm，切肝术后一过性轻度降重后通过睡前 BCAA 加餐与步行康复回升至 `68.8 kg`、`KPS 95 分`）**：
    - `2026-04-10`（首诊基线）：`BODY_WEIGHT_KG = 69.5 kg` · `KPS_SCORE = 80 分`
    - `2026-06-18`（转化 C3 后）：`BODY_WEIGHT_KG = 68.2 kg` · `KPS_SCORE = 85 分`
    - `2026-08-05`（PVE 后术前营养预康复）：`BODY_WEIGHT_KG = 69.0 kg` · `KPS_SCORE = 90 分`
    - `2026-09-20`（右半肝切除术后 1 个月）：`BODY_WEIGHT_KG = 66.4 kg` · `KPS_SCORE = 85 分`
    - `2026-11-22`（术后 3 个月康复随访）：`BODY_WEIGHT_KG = 68.8 kg`（无腹水，握力与肌肉量饱满） · `KPS_SCORE = 95 分`
  - **档案 B（沈秋月 · 身高 161 cm，初诊重度黄疸厌食 `51.0 kg / KPS 70 分`，减黄及二线佩米替尼精准控瘤后稳步增重至 `54.6 kg / KPS 90 分`）**：
    - `2026-04-12`（首诊重度梗阻性黄疸厌油纳差）：`BODY_WEIGHT_KG = 51.0 kg` · `KPS_SCORE = 70 分`
    - `2026-05-04`（ERCP 减黄后食欲恢复）：`BODY_WEIGHT_KG = 52.4 kg` · `KPS_SCORE = 80 分`
    - `2026-08-10`（急性胆管炎发作期）：`BODY_WEIGHT_KG = 50.8 kg` · `KPS_SCORE = 70 分`
    - `2026-09-25`（换金属支架 + 佩米替尼 C1 症状缓解）：`BODY_WEIGHT_KG = 53.2 kg` · `KPS_SCORE = 85 分`
    - `2026-11-24`（佩米替尼 C4 居家口服随访）：`BODY_WEIGHT_KG = 54.6 kg` · `KPS_SCORE = 90 分`

---

## 4. 真实肝胆癌与 cHCC-CCA 代表性治疗方案库

供 `treatment_courses` 表、治疗泳道及前端新增治疗 `<dialog>` 弹窗预设下拉与演示数据使用：

| 方案类别 (`courseKind`) | 代表性方案名称 | 适用人群与分期定位 | 核心手术/介入操作或药物标准给药方案 | 关键围术期与毒性随访防线 |
|---|---|---|---|---|
| `surgery_hepatectomy_pve_alpps` | **解剖性肝切除 ± 全尾状叶切除 + 肝门淋巴结清扫 + Roux-en-Y 胆肠吻合术（含术前 PVE / ALPPS 促残肝增生与卡培他滨 BILCAP 辅助）** | 可切除或转化成功后达标的 **cHCC-CCA、iCCA、Bismuth I–IV 型 pCCA（Klatskin 瘤）、HCC 及 FLHCC** | • **术前准备**：梗阻性黄疸先行 PTCD/ENBD 精准引流拟保留侧肝脏至 `TBIL <50 μmol/L`；若乙肝肝硬化 `sFLR <40%`（或正常肝 `<30%`），先行拟切侧**门静脉栓塞术（PVE）**等待 3–4 周（或行 **ALPPS** 两步切肝）；<br>• **根治切除**：解剖性半肝/扩大半肝切除（pCCA 必含 **S1 全尾状叶切除** + 肝管空肠吻合；iCCA/cHCC-CCA/FLHCC 必含 **第 8、12 组门腔淋巴结清扫 ≥6 枚**）；<br>• **术后辅助（BILCAP 标准）**：胆道癌/cHCC-CCA R0/R1 术后口服 **卡培他滨（Capecitabine `1250 mg/m²` bid d1–14, q21d × 8 周期）** 或替吉奥（ASCOT） | • 严密监测围术期 **国际肝脏外科研究组（ISGLS）术后肝衰竭（PHLF：术后第 5 天 `INR` 与 `TBIL`）** 及胆漏/吻合口狭窄；<br>• `HBsAg+` 患者围术期 **ETV/TDF/TAF 一天不可中断**；卡培他滨期间关注手足综合征与 `DPYD` 缺乏 |
| `locoregional_tace_haic_y90` | **局部经动脉介入治疗：FOLFOX-HAIC（肝动脉持续灌注化疗）/ 精细 cTACE/DEB-TACE / 钇-90 树脂或玻璃微球选择性内放射治疗（Y-90 SIRT）** | 局晚期不可切除、巨块型或合并门静脉癌栓（Vp1–Vp3）的 **HCC、cHCC-CCA 及局晚期 iCCA**（单用或联合靶免转化降期） | • **FOLFOX-HAIC（每 3 周 1 周期）**：微导管超选择留置肿瘤供血肝动脉，持续泵入奥沙利铂 `85–130 mg/m²`（2h）+ 亚叶酸钙 + 5-FU `400 mg/m²` 推注及 `2400 mg/m²` 持续动脉泵入 46h（对合并门脉主干/分支癌栓及双表型 cHCC-CCA 无需栓塞颗粒即可强效缩瘤，保护残肝）；<br>• **Y-90 SIRT（放射性栓塞）**：先行 `99mTc-MAA` 肺分流率评估（要求肺分流 `<20%`），既能高剂量杀灭同侧肿瘤，又能诱发对侧非照射叶代偿增生（Radiation Lobectomy） | • 介入后第 3–7 天监测栓塞后综合征（发热、肝区胀痛、一过性 `ALT/AST` 升高）；<br>• 奥沙利铂累计剂量注意外周神经遇冷麻木及脾大血小板下降；通过增强 MRI 按 **mRECIST 活性强化径线** 评估疗效 |
| `btc_firstline_topaz1_kn966` | **胆道癌与胆管主导型 cHCC-CCA 一线标准免疫联合化疗：TOPAZ-1（度伐利尤单抗 + GemCis）或 KEYNOTE-966（帕博利珠单抗 + GemCis）** | 不可切除局晚期或转移性 **肝内胆管癌（iCCA）、肝门部胆管癌（pCCA）、胆囊癌及胆管分化主导型 cHCC-CCA** 一线首选（NCCN Category 1） | • **TOPAZ-1 方案**：**度伐利尤单抗（Durvalumab `1500 mg` IV d1）+ 吉西他滨（Gemcitabine `1000 mg/m²` d1, d8）+ 顺铂（Cisplatin `25 mg/m²` d1, d8）**，每 21 天 1 周期 × 最多 8 周期；随后进入 **度伐利尤单抗 `1500 mg` q4w 单药维持**；<br>• **KEYNOTE-966 方案**：**帕博利珠单抗（Pembrolizumab `200 mg` q3w）+ GemCis**（顺铂最多 8 周期，吉西他滨可伴随帕博利珠单抗继续维持） | • **启治前两大红线**：1) 梗阻性黄疸必须先支架/PTCD 减黄通畅（`BILIARY_STENT_GRADE <= 1`）；2) 排查并启动抗 HBV 治疗；<br>• 化疗 d8 必查 **`PLT` 与 `ANC`**（吉西他滨易致 d8 血小板低谷）及顺铂肾功能/听力；发热伴黄疸先查**支架堵塞急性胆管炎**，再鉴免疫性肝炎 |
| `hcc_firstline_imbrave150_cares310` | **肝细胞癌与肝细胞主导型 cHCC-CCA 一线靶免/双免方案：IMbrave150（阿替利珠单抗+贝伐珠单抗）/ CARES-310（卡瑞利珠单抗+阿帕替尼）/ HIMALAYA（STRIDE 双免）或 仑伐替尼+PD-1** | 不可切除或晚期 **HCC、FLHCC 及富血供肝细胞分化主导型 cHCC-CCA**（Child-Pugh A 级）一线标准治疗 | • **IMbrave150（「T+A」方案）**：**阿替利珠单抗 `1200 mg` IV + 贝伐珠单抗 `15 mg/kg` IV**，每 3 周 1 次；<br>• **CARES-310（「双艾」方案，中位 OS 达 23.8 个月）**：**卡瑞利珠单抗 `200 mg` IV q2w + 甲磺酸阿帕替尼 `250 mg` po qd**；<br>• **仑伐替尼（Lenvatinib，体重 `<60 kg` `8 mg qd`；`≥60 kg` `12 mg qd`）± PD-1 抑制剂** 或 **HIMALAYA（替西木单抗单次激发 + 度伐利尤单抗 q4w，适合高出血风险无抗血管禁忌替代）** | • **IMbrave150 / 贝伐珠单抗硬性铁律**：**用药前 6 个月内必须完成胃镜检查！若存在中重度食管胃底静脉曲张或红色征，必须先行内镜下套扎（EVL）/硬化治疗充分控制，否则严禁使用贝伐珠单抗以防致命性上消化道大出血！**<br>• 每日监测清晨血压 **`SBP_MMHG`**、尿蛋白及免疫相关 **`TSH_LEVEL`** |
| `precision_fgfr2_idh1_targeted` | **`FGFR2` 融合靶向（佩米替尼 Pemigatinib / 福巴替尼 Futibatinib）与 `IDH1` R132 突变靶向（艾伏尼布 Ivosidenib）二线精准治疗** | 既往经 ≥1 线系统治疗进展且 NGS 确认携带 **`FGFR2` 融合/重排** 或 **`IDH1` R132 突变** 的不可切除/转移性 **iCCA 与 cHCC-CCA** | • **佩米替尼（Pemigatinib，FIGHT-202）**：**`13.5 mg` po qd，连续服药 14 天、停药休息 7 天（21 天/周期）**；或 **福巴替尼（Futibatinib，FOENIX-CCA2）`20 mg` po qd 连续口服**；<br>• **艾伏尼布（Ivosidenib，ClarIDHy）**：针对 `IDH1` R132 突变，**`500 mg` po qd 连续口服**（避免与高脂餐同服以免血药浓度激增） | • **FGFR2 抑制剂必管三联征**：1) 第 7、14 天必查空腹血磷 **`SERUM_PHOSPHORUS`**（`>1.78 mmol/L` 限磷+司维拉姆，佩米替尼 d15–21 停药周同步停司维拉姆防低磷）；2) 基线及每 2 周期查**眼科 OCT** 排查浆液性视网膜脱离（RPED）；3) 润眼液与护甲护理；<br>• **艾伏尼布**：定期监测 12 导联心电图 QTc 间期与胆红素 |
| `precision_her2_braf_adc_dual` | **`HER2` 阳性 ADC/双抗（德曲妥珠单抗 T-DXd / 泽尼达妥单抗）与 `BRAF V600E` 双靶（达拉非尼+曲美替尼）精准挽救方案** | 携带 **`HER2`（`ERBB2`）IHC `3+` 或 `2+ FISH+`**（多见于 pCCA/GBC/iCCA）或 **`BRAF V600E` 突变** 的经治晚期肝胆恶性肿瘤 | • **德曲妥珠单抗（T-DXd，DESTINY-PanTumor02）**：`5.4 mg/kg` IV q3w；或 **泽尼达妥单抗（Zanidatamab，HERIZON-BTC-01）** `20 mg/kg` IV q2w；<br>• **达拉非尼 `150 mg` po bid + 曲美替尼 `2 mg` po qd**（ROAR 方案） | • **T-DXd 间质性肺病（ILD）零容忍防线**：每 6–9 周胸部 CT 并关注咳嗽气促，一旦出现 **1 级无症状磨玻璃影（ILD）亦必须立即暂停 T-DXd 并给糖皮质激素**，≥2 级症状性 ILD 永久停药；每 3–4 个月复查心脏超声 LVEF |

---

## 5. 精准临床试验快照与粗筛入排匹配规则（6 项真实注册临床试验 + 硬性排除规则）

### 5.1 六项真实肝胆癌与 cHCC-CCA 临床试验快照（供 `TRIAL_SAMPLES` 与 `research/trials-snapshot.json` 同源对齐）

| 序号 | NCT 编号 | 中文标题与英文原题 | 适应症 (`conditions`) | 干预方案 (`interventions`) | 分期与类型 | 中国中心 | 核心入排与分子/肝功关注点 |
|---:|---|---|---|---|---|---|---|
| **1** | `NCT03875235` | **度伐利尤单抗（Durvalumab）联合吉西他滨+顺铂（GemCis）对比安慰剂+GemCis 一线治疗晚期胆道癌（肝内/肝门部/远端胆管癌及胆囊癌）的随机双盲全球 III 期研究（TOPAZ-1）**<br>*A Phase III Randomized, Double-Blind Placebo-Controlled Study of Durvalumab in Combination With Gemcitabine Plus Cisplatin in Patients With First-Line Advanced Biliary Tract Cancer (TOPAZ-1)* | `Advanced Biliary Tract Cancer`、`Intrahepatic Cholangiocarcinoma (iCCA)`、`Perihilar Cholangiocarcinoma (Klatskin Tumor)` | `Durvalumab (1500 mg) + Gemcitabine + Cisplatin` vs `Placebo + Gemcitabine + Cisplatin` | `PHASE3` · `INTERVENTIONAL` | **含中国及亚太中心** (`hasChinaSite: true`) | **入组**：≥18 岁未经系统治疗的不可切除局晚期或转移性肝内/肝门部/远端胆管癌或胆囊癌，ECOG 0–1，胆道梗阻已充分引流（`TBIL ≤2.0×ULN`），合并慢性 HBV 者须接受稳定抗病毒治疗；**排除**：壶腹癌、活动性胆管炎未控制；`healthyVolunteers: false` |
| **2** | `NCT06033118` | **GEMOX 化疗联合安罗替尼（Anlotinib）与信迪利单抗（Sintilimab）一线治疗晚期混合型肝细胞-胆管细胞癌（cHCC-CCA / cHCC-ICC）的中国多中心 II 期临床研究**<br>*Phase II Study of Gemcitabine/Oxaliplatin (GEMOX) Combined With Anlotinib and Sintilimab in Advanced Combined Hepatocellular-Cholangiocarcinoma (cHCC-ICC)* | `Combined Hepatocellular-Cholangiocarcinoma (cHCC-CCA)`、`Mixed Hepatocellular and Intrahepatic Cholangiocarcinoma` | `GEMOX (Gemcitabine + Oxaliplatin) + Anlotinib + Sintilimab` | `PHASE2` · `INTERVENTIONAL` | **中国多中心** (`hasChinaSite: true`) | **入组**：18–75 岁经组织病理学与双表型免疫组化（`HepPar-1/Arginase-1` 与 `CK7/CK19`）确诊的不可切除或转移性 **混合型肝细胞-胆管细胞癌（cHCC-CCA）**，Child-Pugh A 级或良好 B 级（≤7 分），`HBsAg+` 患者同步口服恩替卡韦/替诺福韦控制 `HBV-DNA`；`healthyVolunteers: false` |
| **3** | `NCT03656536` | **佩米替尼（Pemigatinib，选择性 FGFR1–3 抑制剂）对比吉西他滨+顺铂治疗携带 `FGFR2` 基因重排/融合的不可切除或转移性胆管癌的开放标签随机 III 期临床研究（FIGHT-302）**<br>*A Phase 3, Open-Label, Randomized, Active-Controlled, Multicenter Study to Evaluate the Efficacy and Safety of Pemigatinib Versus Gemcitabine Plus Cisplatin Chemotherapy in First-Line Treatment of Patients With Unresectable or Metastatic Cholangiocarcinoma With FGFR2 Rearrangement (FIGHT-302)* | `Cholangiocarcinoma With FGFR2 Fusion or Rearrangement`、`Intrahepatic Cholangiocarcinoma` | `Pemigatinib (13.5 mg QD) Continuous/Intermittent` vs `Gemcitabine + Cisplatin` | `PHASE3` · `INTERVENTIONAL` | **含中国及全球中心** (`hasChinaSite: true`) | **入组**：≥18 岁不可切除或转移性胆管癌，经中心或本地 NGS/FISH 确认携带 **`FGFR2` 融合或重排**，基线血清无机磷 `≤ULN`（`≤1.51 mmol/L`），眼科检查排除角膜病变或视网膜色素上皮脱离（RPED）；`healthyVolunteers: false` |
| **4** | `NCT02989857` | **艾伏尼布（Ivosidenib / AG-120，口服 IDH1 抑制剂）对比安慰剂治疗既往经治携带 `IDH1` R132 突变的不可切除或转移性胆管癌的全球 III 期随机对照研究（ClarIDHy）**<br>*A Phase 3, Multicenter, Randomized, Double-Blind, Placebo-Controlled Study of AG-120 in Previously-Treated Subjects With Nonresectable or Metastatic Cholangiocarcinoma With an IDH1 Mutation (ClarIDHy)* | `IDH1-Mutant Cholangiocarcinoma`、`Unresectable or Metastatic Intrahepatic Cholangiocarcinoma` | `Ivosidenib (500 mg QD orally)` vs `Placebo (with crossover permitted upon progression)` | `PHASE3` · `INTERVENTIONAL` | 国际多中心 (`hasChinaSite: false`) | **入组**：≥18 岁组织学确诊胆管癌且携带 **`IDH1` R132C/R132G/R132H/R132L/R132S 突变**，既往接受 1–2 线含吉西他滨或氟尿嘧啶方案进展，Child-Pugh A 级，QTcF `<450 ms`；`healthyVolunteers: false` |
| **5** | `NCT03764293` | **卡瑞利珠单抗（Camrelizumab）联合阿帕替尼（Rivoceranib / Apatinib）对比索拉非尼一线治疗不可切除或转移性肝细胞癌（含伴门脉癌栓与 HBV 相关肝癌）的国际多中心随机 III 期研究（CARES-310）**<br>*A Randomized, Open-Label, International, Multicenter Phase 3 Study of Camrelizumab Plus Rivoceranib (Apatinib) Versus Sorafenib as First-Line Therapy in Patients With Unresectable Hepatocellular Carcinoma (CARES-310)* | `Unresectable Hepatocellular Carcinoma (HCC)`、`BCLC Stage B/C with Portal Vein Tumor Thrombus (PVTT)`、`HBV-Related Liver Cancer` | `Camrelizumab (200 mg Q2W) + Rivoceranib/Apatinib (250 mg QD)` vs `Sorafenib (400 mg BID)` | `PHASE3` · `INTERVENTIONAL` | **中国牵头国际多中心** (`hasChinaSite: true`) | **入组**：≥18 岁不可切除或转移性 HCC（BCLC B 或 C 期，涵盖门静脉分支癌栓 Vp1–Vp3），Child-Pugh A 级，胃镜排除未处理的高危食管胃底静脉曲张出血风险，`HBV-DNA` 经核苷酸类似物规范压制；`healthyVolunteers: false` |
| **6** | `NCT04482309` | **德曲妥珠单抗（Trastuzumab Deruxtecan, T-DXd，抗 HER2 ADC）用于 `HER2` 过表达晚期胆道恶性肿瘤（肝门部/肝内胆管癌及胆囊癌）等实体瘤的多中心 II 期研究（DESTINY-PanTumor02）**<br>*A Phase II, Multicenter, Open-Label Study to Evaluate the Efficacy and Safety of Trastuzumab Deruxtecan (T-DXd, DS-8201a) for the Treatment of Selected HER2-Expressing Tumors Including Biliary Tract Cancer (DESTINY-PanTumor02)* | `HER2-Expressing Biliary Tract Cancer (IHC 3+ or IHC 2+)`、`Perihilar and Intrahepatic Cholangiocarcinoma`、`Gallbladder Cancer` | `Trastuzumab Deruxtecan (T-DXd 5.4 mg/kg IV Q3W)` | `PHASE2` · `INTERVENTIONAL` | **含中国及亚太中心** (`hasChinaSite: true`) | **入组**：≥18 岁经治局晚期或转移性胆道恶性肿瘤，免疫组化 **`HER2` IHC `3+` 或 `IHC 2+`**，左室射血分数 `LVEF ≥50%`；**排除**：既往存在需要激素治疗的非感染性间质性肺病（ILD）/肺炎病史；`healthyVolunteers: false` |

*(注：在科普与临床试验背景中还可同步说明 **KEYNOTE-966 `NCT04003636`**、**IMbrave150 `NCT03434379`** 以及针对纤维板层型肝癌 FLHCC `DNAJB1::PRKACA` 融合肽疫苗联合纳武利尤单抗+伊匹木单抗的真实研究 **`NCT04248569`**。)*

---

### 5.2 临床试验粗筛纯函数规范（`public/trial-match.js` & `prototypes/v0.1/trial-match.js`）

`@hepbili-builder` 实现 `trial-match.js` 时，必须挂载到 `globalThis.TRIAL_MATCH`（并同时兼容 `globalThis.HepbiliTrialMatch`），严格满足以下 **6 条硬性契约**（直接对齐 `test/trial-match.test.mjs`）：

1. **疾病相关性正则（硬性条件 `hard: true`）**：
   ```js
   var RELEVANT = /hepatobiliary|cholangiocarcinoma|biliary\s+tract|bile\s+duct|klatskin|perihilar|intrahepatic|hepatocellular|chcc[-\s]?cca|chcc[-\s]?icc|combined\s+hepatocellular|fibrolamellar|flhcc|dnajb1|prkaca|fgfr2|pemigatinib|futibatinib|ivosidenib|idh1|topaz[-\s]?1|keynote[-\s]?966|imbrave\s*150|cares[-\s]?310|zanidatamab|deruxtecan|durvalumab|rivoceranib|apatinib|camrelizumab|lenvatinib|肝胆|胆管癌|胆道癌|胆囊癌|肝细胞癌|肝癌|混合型肝|纤维板层|肝门部|佩米替尼|福巴替尼|艾伏尼布|度伐利尤单抗|卡瑞利珠单抗|阿帕替尼|仑伐替尼|德曲妥珠单抗|泽尼达妥单抗/i
   ```
   若 `!facts.isHepbiliSpecific && !RELEVANT.test(haystack)`，该硬性条目判 `state: '✕', hard: true`。
2. **受试人群红线（健康志愿者 / 预防性乙肝疫苗等非肿瘤治疗试验硬性排除 `hard: true`）**：
   - 当 `facts.healthyVolunteers === true`，或标题/适应症命中 `/healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者)/i`，或命中面向健康人群的**预防性疫苗（如预防性乙肝疫苗 HBV Prophylactic Vaccine 免疫原性试验）**（`/vaccin|疫苗/i` 且含 `/immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|hepatitis\s+b\s+vaccine\s+in\s+healthy|免疫原性|预防性/i` 且不含 `/therapeutic|treatment of|carcinoma|cholangiocarcinoma|cancer|tumor|tumour|dnajb1|治疗性|肝癌|胆管癌|肿瘤/i`）时：
   - 必须推入硬性失败项：`{ state: '✕', hard: true, label: '受试人群为肝胆恶性肿瘤患者（非健康人群 / 预防性疫苗试验）', ... }`；
   - **`score()` 必须直接返回 `{ pct: 0, tier: '硬性条件不满足', ok: 0, matched: 0, ... }`**！（这在肝胆领域尤为关键，可防止患者检索 HBV 时混入健康婴儿/成人预防性乙肝疫苗试验！）
3. **研究类型（`prefs.type`）与地区偏好（`prefs.region === 'china'`）**：
   - 对照 `INTERVENTIONAL` / `OBSERVATIONAL` 与 `facts.hasChinaSite`。
4. **肝胆癌亚型与精准分子靶点偏好（`prefs.subtype`）**：
   - `'hepbili_chcc_cca_conversion'`：匹配混合型肝细胞-胆管细胞癌（cHCC-CCA）、门脉癌栓转化治疗、HAIC/TACE 或双表型联合方案（`chcc[-\s]?cca|chcc[-\s]?icc|combined\s+hepatocellular|mixed\s+hepatocellular|gemox|haic|tace|pvtt|conversion|混合型|双表型|癌栓|灌注`）；
   - `'hepbili_btc_topaz_kn966'`：匹配肝内/肝门部胆管癌（iCCA / Klatskin pCCA）一线免疫联合化疗（`biliary\s+tract|cholangiocarcinoma|perihilar|klatskin|topaz|keynote[-\s]?966|durvalumab|pembrolizumab|gemcitabine|胆道|胆管癌|肝门部|度伐利尤`）；
   - `'hepbili_fgfr2_idh1_her2'`：匹配 `FGFR2` 融合、`IDH1` R132、`HER2`、`BRAF V600E` 或 FLHCC `DNAJB1::PRKACA` 分子靶向/ADC 试验（`fgfr2|pemigatinib|futibatinib|idh1|ivosidenib|her2|erbb2|deruxtecan|t[-\s]?dxd|zanidatamab|braf|dnajb1|fibrolamellar|佩米替尼|福巴替尼|艾伏尼布|德曲妥珠|泽尼达妥|纤维板层`）；
   - `'hepbili_hcc_tk_ici'`：匹配肝细胞癌（HCC）靶免/双免方案（`hepatocellular|hcc|imbrave|cares[-\s]?310|camrelizumab|rivoceranib|apatinib|atezolizumab|bevacizumab|lenvatinib|肝细胞癌|卡瑞利珠|阿帕替尼|阿替利珠|仑伐替尼`）。
5. **待确认项（`state: '?'`）与分母规则**：
   - 当前招募与入排资格（Child-Pugh 评分、胆红素上限、胃镜静脉曲张与既往线数）始终推入 `state: '?'`（不进已对照分母 `checked`）；
   - 已对照项 `checked < 2` 且无硬性失败时，返回 `{ pct: null, tier: '需补充信息' }`。
6. **`score()` 双调用签名兼容**：
   - 同时支持 `TRIAL_MATCH.score(facts, prefs)` 与 `TRIAL_MATCH.score(TRIAL_MATCH.items(facts, prefs))`，返回 `{ items, pct, tier, ok, matched, m, checked, unknown, reason, note }`。

---

## 6. SQLite 专属临床事实表架构建议（供 `@hepbili-builder` 编写 `schema/0001_initial.sql` 与 `lib/db.mjs`）

在遵循小 X 宝工作台家族四条底层契约（**0 判读列、显式 `NULL != 0`、`ver/superseded_by` 只增版本不覆盖、`filterPublicRecords()` 私密三出口隔离**）的前提下，建议将专属临床实体表命名为肝胆癌领域语义清晰的结构（彻底杜绝任何前任白血病表名残留）：

1. `hepbili_pathology`：**肝胆肿瘤组织病理、双表型免疫组化、分期原话与分子靶点谱照录表**
   - `specimen_date`、`anatomical_site`（如 `右肝前叶 S5/S8 段跨谱系肿块伴门脉右前支受累` 或 `左右肝管汇合部延伸至左侧二级胆管 Bismuth-Corlette IIIb 型伴左叶浸润`）
   - `who_subtype_text`（WHO 5th 病理诊断原话：如 `混合型肝细胞-胆管细胞癌（cHCC-CCA）` / `肝门部中分化腺癌（胆管癌）` / `小胆管型肝内胆管癌` / `纤维板层型肝细胞癌 FLHCC`）
   - `ihc_biphenotypic_text`（双谱系免疫组化原话：`HepPar-1`、`Arginase-1`、`GPC3`、`CK7`、`CK19`、`EpCAM`、`MUC1`、`HER2 IHC`、`MMR`）
   - `molecular_ngs_text`（DNA+RNA NGS 原话：`FGFR2::BICC1` 融合、`IDH1` R132、`BRAF V600E`、`ERBB2` 扩增、`MSI-H/TMB`、`TP53/TERT/KRAS`、`DNAJB1::PRKACA`）
   - `staging_verbatim_text`（BCLC / CNLC / AJCC 第 8 版 TNM / Bismuth-Corlette 病历原话照录，工作台不自动计算）
   - `hbv_hcv_baseline_text`（乙肝两对半定量、基线高敏 `HBV-DNA`、胃镜食管胃底静脉曲张筛查及一线核苷酸类似物抗病毒原话）
   - `pathology_org`、`report_ref`、`is_private`、`ver`、`superseded_by`
2. `imaging_flr_assessments`：**普美显增强 MRI/CT mRECIST 活性病灶、癌栓分级、胆道引流与三维 CT 残肝体积（sFLR）评估表**
   - `assessed_on`、`timepoint_label`、`modality_text`（如 `Gd-EOB-DTPA 普美显增强 MRI + 三维 CT 肝体积重建` / `MRCP + ERCP 胆道造影`）
   - `viable_sld_mm`（动脉期强化活性靶病灶径线之和 `mm`）
   - `pvtt_bdtt_grade`（门脉/胆管癌栓 0–4 级客观记录）
   - `sflr_pct`（三维 CT 标准残余肝体积比 `%`）
   - `biliary_stent_grade`（胆道引流/支架状态 0–3 级）
   - `child_pugh_verbatim`（医院评估的 Child-Pugh 分数与分级原话）
   - `report_note_verbatim`、`imaging_org`、`is_private`、`ver`、`superseded_by`
3. 保留通用标准表：`subjects`、`section_titles`、`metric_defs`、`metric_group_titles`、`lab_results`、`treatment_courses`、`adverse_events`、`medications`、`followups`、`viewpoints`、`feelings_logs`（默认 `is_private = 1`）、`source_files`、`import_candidates`、`trial_matches`。

---

## 7. 双演示患者档案全景摘要（供 SQLite 种子与 `prototypes/v0.1/demo-data.js` 直接落地）

### 7.1 档案 A：`profile-a` · 周振海（56 岁男性 · 模拟档案 A）
- **侧栏标签 (`tag` / `meta`)**：`cHCC-CCA 双表型伴 Vp2 癌栓 · 靶免+HAIC 转化 + PVE 增肝 → 右半肝 R0 切除`
- **全景客观摘要 (`headline`)**：`56 岁男性，混合型肝细胞-胆管细胞癌（cHCC-CCA，HepPar-1+/Arginase-1+ 与 CK7+/CK19+ 双阳性）伴门脉右前支癌栓（Vp2）及慢性乙肝肝硬化（Child-Pugh A 级，初诊 sFLR 32.0%）。全程恩替卡韦压制 HBV-DNA <20 IU/mL，经 3 周期仑伐替尼+度伐利尤单抗+FOLFOX-HAIC 转化达 mRECIST PR（86→24 mm），联合右门脉栓塞（PVE）促左残肝增生至 46.5%，顺利完成解剖性右半肝切除+肝门淋巴结清扫（R0，MPR），术后双轨标志物归零，KPS 95 分。`
- **看板四张 3D 翻转快捷卡 (`dashKeys`)**：`['SERUM_AFP', 'CA19_9', 'MRECIST_VIABLE_SLD', 'SFLR_PCT']`
- **病历行动计划原话 (`actionPlan`)**：`【病历原话照录】解剖性右半肝切除+肝十二指肠韧带淋巴结清扫术后病理示混合型肝细胞-胆管细胞癌伴 >85% 广泛坏死（MPR），切缘阴性（R0），清扫淋巴结 0/8 枚阳性。继续终身规律空腹口服恩替卡韦 0.5 mg qd（严禁漏服或停药），术后按多学科意见行卡培他滨辅助巩固并维持优甲乐 25 μg qd；每 2–3 个月复查普美显增强 MRI、AFP+PIVKA-II+CA19-9+CEA 双轨标志物、高敏 HBV-DNA、肝功凝血及血常规。`

### 7.2 档案 B：`profile-b` · 沈秋月（49 岁女性 · 模拟档案 B）
- **侧栏标签 (`tag` / `meta`)**：`Klatskin IIIb/iCCA 伴 FGFR2::BICC1 融合 · 金属支架畅通 + 佩米替尼深度缓解`
- **全景客观摘要 (`headline`)**：`49 岁女性，肝门部延伸左叶浸润型胆管癌（Bismuth-Corlette IIIb 型，cT3N1M1 IV 期，NGS 检出 FGFR2::BICC1 融合，HBcAb+ 隐匿性乙肝背景）。初诊重度梗阻性黄疸（TBIL 168.5 μmol/L）经 ERCP 双支架精准减黄逆转回 Child-Pugh A 级后行一线 TOPAZ-1 方案；8 月塑料支架堵塞并发急性胆管炎且病灶进展，急诊更换全覆膜金属支架（SEMS）解压后二线切入佩米替尼（13.5 mg d1–14, q21d），靶病灶缩退 72%（68→19 mm），配合司维拉姆闭环管理在靶高磷血症（2.04→1.42 mmol/L），KPS 90 分。`
- **看板四张 3D 翻转快捷卡 (`dashKeys`)**：`['CA19_9', 'TBIL', 'BILIARY_STENT_GRADE', 'SERUM_PHOSPHORUS']`
- **病历行动计划原话 (`actionPlan`)**：`【病历原话照录】二线佩米替尼 13.5 mg qd（服 14 天停 7 天）第 4 周期复查增强 MRI 靶病灶持续深度部分缓解（19.0 mm），双侧胆道金属支架（SEMS）在位引流通畅。注意：1) 服药周（d1–14）严格执行低磷饮食并随餐嚼服碳酸司维拉姆 800 mg tid，第 3 周停药间歇期（d15–21）必须同步停服司维拉姆防反跳性低磷，每周期 d14 复查空腹血磷；2) 每 2 周期眼科复查眼底 OCT 排查浆液性视网膜脱离；3) 继续每日随餐富马酸丙酚替诺福韦（TAF）25 mg 防 HBV 再激活；4) 如出现寒战高热（>38.5℃）、右上腹痛或尿色深黄，立即急诊排查金属支架再狭窄/急性胆管炎。`
