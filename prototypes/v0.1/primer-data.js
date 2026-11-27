/* 36 号 · 疾病概要（肝胆癌与混合型肝胆恶性肿瘤 Hepatobiliary Cancers · 小肝胆宝 HepbiliPal · NCCN #16）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '肝胆癌与混合型肝胆恶性肿瘤（Hepatobiliary Cancers · ICD-10: C22.0 / C22.1 / C24.0）',
  brand: '小肝胆宝 HepbiliPal',
  updated: '2026-11-27',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供混合型肝细胞-胆管细胞癌（cHCC-CCA）、肝门部胆管癌（Klatskin 瘤）、肝内胆管癌（iCCA）及肝细胞癌/纤维板层型肝癌（HCC/FLHCC）患者与家属背景认知及肝胆 MDT 复诊沟通准备，不构成诊断、分期推算或个体化处方推荐。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: 'NCCN #16 肝胆癌（Hepatobiliary Cancers）横跨肝实质上皮与肝内外胆管树上皮交汇地带，核心谱系涵盖混合型肝细胞-胆管细胞癌（cHCC-CCA，同一肿块内 HepPar-1+/Arginase-1+/GPC3+ 与 CK7+/CK19+/EpCAM+ 双表型并存）、肝门部胆管癌（Klatskin 瘤 Bismuth-Corlette I–IV 型）、合并乙肝肝硬化背景的肝内胆管癌（iCCA 小胆管型/大胆管型）以及罕见的纤维板层型肝细胞癌（FLHCC，>95% 携带 DNAJB1::PRKACA 融合）。',
      points: [
        '多轨分期原话照录：cHCC-CCA 与 iCCA 采用 AJCC 第 8 版肝内胆管癌 TNM 分期（淋巴结清扫建议 ≥6 枚），pCCA 采用 AJCC 第 8 版肝门部胆管癌 TNM 联合 Bismuth-Corlette 解剖分型，HCC/FLHCC 采用 BCLC 2022 / CNLC 2024 分期；本工作台仅原话照录医院报告，绝不自动推算分期或 Child-Pugh 结论。',
        '双轨肿瘤标志物与三维残肝体积（sFLR）：cHCC-CCA 需同屏追踪 AFP+PIVKA-II（肝细胞轨）与 CA19-9+CEA（胆管上皮轨）；拟行大范围切肝前须确认胆道减黄达标（TBIL <50 μmol/L）且乙肝肝硬化 sFLR ≥40%–50%（不足时先行 PVE 或 ALPPS 促增生防术后肝衰竭 PHLF）。',
        'HBV-DNA 防再激活与靶向安全闭环：所有 HBsAg+（及接受高强度治疗的 HBcAb+）患者强制一线强效低耐药抗病毒（ETV/TDF/TAF）压制 HBV-DNA <20 IU/mL；携带 FGFR2 融合、IDH1 R132、BRAF V600E、HER2 或 MSI-H 者可精准匹配靶向/ADC/免疫，并严管佩米替尼高磷血症（>1.78 mmol/L 司维拉姆及停药周同步停服防低磷）与胆道支架堵塞胆管炎警报。'
      ],
      sources: [
        {
          org: 'NCCN Clinical Practice Guidelines in Oncology',
          doc: 'Hepatobiliary Cancers (Biliary Tract Cancers & Hepatocellular Carcinoma, NCCN #16)',
          version: '公开指南条目',
          original: false,
          secondaryUrl: 'https://www.nccn.org/guidelines/category_1',
          note: '官方目录入口（需注册访问原件）'
        },
        {
          org: 'National Cancer Institute (NCI)',
          doc: 'Bile Duct Cancer (Cholangiocarcinoma) & Liver Cancer Treatment (PDQ)',
          version: '2025–2026',
          original: false,
          secondaryUrl: 'https://www.cancer.gov/types/liver/patient/bile-duct-treatment-pdq',
          note: 'NCI 胆管癌与肝癌权威患者科普入口'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威指南整理客观字段结构，明确标注来源与原件取得状态，所有病理分型、mRECIST 评估、胆道减黄支架更换、切肝时机及靶免调量决策均归肝胆外科与肿瘤内科专科主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['NCCN', 'Hepatobiliary Cancers Guidelines (#16)', '公开条目', { url: 'https://www.nccn.org/guidelines/category_1', kind: 'hub', text: '官方入口（需自行注册）↗', note: 'NCCN 临床版需在官网注册登录后阅读，本台未随包分发原件' }, '对齐 cHCC-CCA/pCCA/iCCA/HCC/FLHCC 分型、TOPAZ-1/KEYNOTE-966、IMbrave150/CARES-310 与 FGFR2/IDH1/HER2 路径'],
          ['WHO 5th / CNLC / BCLC', 'WHO 5th 消化系统肿瘤分类、BCLC 2022 与 CNLC 2024 诊疗指南', '2022–2025 国际/国内共识', { nolink: true, text: '公开文献口径已核', note: '对齐 cHCC-CCA 双表型 IHC、Bismuth-Corlette 分型、sFLR 安全线与 HBV 防再激活红线' }, '明确 9 大随访指标分组与 PVTT/Child-Pugh/支架 3 项离散散点字段，仅照录医生原话'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events', 'v5.0', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '官方 PDF 原件 ↗' }, '胆红素 TBIL/DBIL、胆酶 ALP/GGT、高磷血症（SERUM_PHOSPHORUS）、高血压 SBP 与 TSH 甲减对照'],
          ['ClinicalTrials.gov', '肝胆癌与 cHCC-CCA 临床试验离线快照（6 项代表性研究）', '2026-11-27', { url: 'https://clinicaltrials.gov/search?cond=Cholangiocarcinoma+OR+Hepatocellular+Carcinoma', kind: 'hub', text: '官方检索入口 ↗', note: '官方检索入口，本台仅保存离线快照供粗筛对账' }, '展示研究三要素与粗筛符合度（登记状态未核实，硬性排除健康人群与预防性乙肝疫苗试验）']
        ]
      },
      sources: [
        {
          org: 'NCCN',
          doc: 'Hepatobiliary Cancers Guidelines (#16)',
          version: '官方入口',
          entry: true,
          url: 'https://www.nccn.org/guidelines/category_1',
          note: 'NCCN 官网目录入口（需注册）'
        },
        {
          org: 'NCI CTCAE',
          doc: 'Common Terminology Criteria for Adverse Events v5.0',
          version: 'v5.0',
          original: true,
          kind: 'pdf',
          url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf',
          note: '官方公开 PDF 原件'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 当前诊疗与精准医学研究格局',
      ordering: {
        mode: 'source-order',
        sourceUrl: 'https://clinicaltrials.gov/study/NCT03875235',
        rationale: '严格按照 NCCN #16 肝胆癌与 ClinicalTrials.gov 公开分类，依次呈现转化切肝与 PVE/ALPPS、胆道癌一线免疫化疗 TOPAZ-1、FGFR2/IDH1/HER2 精准靶向及 HCC 靶免方案，不作个体排序推荐。'
      },
      intro: '肝胆恶性肿瘤已进入「手术/PVE-ALPPS/HAIC-Y90 局部转化 + 一线靶免联合 + 分子靶点精准接力」的多学科协同阶段，下列为代表性循证路径与分子靶点概览（仅作科普背景介绍，不代表任何一项适合你，具体是否适用需要问你的医生）：',
      cards: [
        {
          tag: '转化切肝与 PVE/ALPPS',
          title: 'cHCC-CCA / iCCA 双表型转化与残肝体积 sFLR 达标根治',
          body: '对伴门脉癌栓（Vp1–Vp2）或初诊 sFLR <40% 的不可切除患者，通过靶免联合 FOLFOX-HAIC 缩瘤降期并实施门静脉栓塞术（PVE）促健侧残肝代偿增生至 ≥40%–50%，可转化为解剖性 R0 肝切除+肝门淋巴结清扫，术后辅以卡培他滨巩固。'
        },
        {
          tag: '胆道癌一线免疫化疗',
          title: 'TOPAZ-1（度伐利尤单抗+GemCis）与 KEYNOTE-966',
          body: '胆道充分减黄（ERCP/PTCD 使 TBIL 回落且支架通畅）与 HBV-DNA 压制后，度伐利尤单抗或帕博利珠单抗联合吉西他滨+顺铂成为不可切除 iCCA/pCCA/胆囊癌一线标准；塑料支架约 3 个月易淤胆堵塞，需警惕发热黄疸及时换用金属支架（SEMS）。'
        },
        {
          tag: 'FGFR2 / IDH1 / HER2 / BRAF',
          title: '小胆管型 iCCA 与胆道癌的 40%–50% 可成药分子富矿',
          body: 'DNA+RNA NGS 可检出 FGFR2 融合（佩米替尼/福巴替尼）、IDH1 R132（艾伏尼布）、HER2 扩增/IHC 3+（T-DXd/泽尼达妥单抗）、BRAF V600E（达拉非尼+曲美替尼）及 MSI-H；佩米替尼需严格执行服药周血磷监测与停药周同步停司维拉姆。'
        },
        {
          tag: 'HCC 一线靶免双艾/T+A',
          title: 'IMbrave150（T+A）、CARES-310（双艾）与胃镜红线',
          body: '不可切除 HCC 与肝细胞主导型 cHCC-CCA 可选阿替利珠单抗+贝伐珠单抗或卡瑞利珠单抗+阿帕替尼；使用贝伐珠单抗前 6 个月内必须胃镜排查食管胃底静脉曲张并先套扎控制，防止致命性上消化道出血。'
        }
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov',
          doc: 'TOPAZ-1 (NCT03875235) & FIGHT-302 (NCT03656536)',
          version: '2026-11-27 快照',
          entry: true,
          url: 'https://clinicaltrials.gov/study/NCT03875235',
          note: '官方临床试验登记入口（登记状态未核实）'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 核心监测方向（9 大随访分组与 3 项离散散点）',
      intro: '工作台将肝胆癌与 cHCC-CCA 全周期随访收敛为 9 大分组 26 项指标：其中 23 项连续指标绘趋势曲线，3 项临床分级指标（PVTT_BDTT_GRADE 癌栓分级、CHILD_PUGH_GRADE 肝储备分级、BILIARY_STENT_GRADE 胆道支架分级）采用离散散点（dots）呈现。',
      points: [
        '双轨肿瘤标志物 + mRECIST 活性负荷：同屏对比 AFP/PIVKA-II（肝细胞轨）与 CA19-9/CEA（胆管轨），并区分增强影像动脉期强化活性径线（MRECIST_VIABLE_SLD）与坏死无强化区。',
        '肝储备与胆道减黄底盘：同步追踪 TBIL/DBIL/ALB/INR 与 ALP/GGT 胆酶，一旦支架患者出现寒战高热伴 ALP/GGT/TBIL 突升（BILIARY_STENT_GRADE = 3 级），立即急诊抗感染与疏通支架。',
        'HBV-DNA 防再激活与精准靶向安全：HBsAg+ 全程将 HBV_DNA_LOG 压制在 <1.30（<20 IU/mL，未检出记 1.00）；靶免期追踪 SBP 与 TSH，FGFR2 靶向期追踪 SERUM_PHOSPHORUS 与眼科 OCT，配合清晨干体重与 KPS 肌少症康复。'
      ],
      sources: []
    }
  ]
}
