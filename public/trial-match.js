/* 35 号 · 肝胆癌与混合型肝胆肿瘤临床试验粗筛纯函数（小肝胆宝 HepbiliPal · 仅展示层计算）
 * 红线约束：
 *   1. 判据只来自快照真实字段（title/conditions/studyType/overallStatus/hasChinaSite/healthyVolunteers）；未结构化项标 '?' 不进已对照分母；
 *   2. 可对照项不足 2 条不出百分数（pct = null，归入「需补充信息」）；
 *   3. 待确认（'?'）按 0 符合计，不进已对照分母；
 *   4. 受试人群红线：健康人群 / 预防性疫苗试验一律判「硬性条件不满足」（pct: 0）；
 *   5. 符合度 pct 只在展示层计算，不写判读列、不称"入选资格"或"疗效预测"；
 *   6. 登记状态一律标注「未核实，以官方登记页与主诊医生为准 · 快照 2026-11-27」。
 */
;(function (global) {
  'use strict'

  var RELEVANT = /hepatobiliary|cholangiocarcinoma|biliary\s+tract|bile\s+duct|klatskin|perihilar|intrahepatic|hepatocellular|chcc[-\s]?cca|chcc[-\s]?icc|combined\s+hepatocellular|fibrolamellar|flhcc|dnajb1|prkaca|fgfr2|pemigatinib|futibatinib|ivosidenib|idh1|topaz[-\s]?1|keynote[-\s]?966|imbrave\s*150|cares[-\s]?310|zanidatamab|deruxtecan|durvalumab|rivoceranib|apatinib|camrelizumab|lenvatinib|肝胆|胆管癌|胆道癌|胆囊癌|肝细胞癌|肝癌|混合型肝|纤维板层|肝门部|佩米替尼|福巴替尼|艾伏尼布|度伐利尤单抗|卡瑞利珠单抗|阿帕替尼|仑伐替尼|德曲妥珠单抗|泽尼达妥单抗/i

  function items(facts, prefs) {
    var out = []
    var title = String((facts && (facts.fullTitle || facts.title)) || '')
    var conds = Array.isArray(facts && facts.conditions) ? facts.conditions.join(' / ') : String((facts && facts.conditions) || '')
    var haystack = title + ' ' + conds
    var rawType = String((facts && (facts.rawStudyType || facts.studyType)) || '')
    var status = String((facts && (facts.overallStatus || facts.status)) || '')
    var hasChina = Boolean(facts && facts.hasChinaSite)
    var prefType = prefs && prefs.type ? String(prefs.type) : 'all'
    var prefRegion = prefs && prefs.region ? String(prefs.region) : 'all'
    var prefSubtype = prefs && prefs.subtype ? String(prefs.subtype) : 'all'

    /* ① 疾病相关性（硬性条件） */
    var relOk = Boolean(facts && facts.isHepbiliSpecific) || RELEVANT.test(haystack)
    out.push({
      state: relOk ? '✓' : '✕',
      label: '与本台疾病相关（肝胆癌 cHCC-CCA / 肝门部胆管癌 / 肝内胆管癌 / 肝细胞癌 / FLHCC）',
      hard: true,
      got: '题目「' + (title.length > 48 ? title.slice(0, 48) + '…' : title) + '」',
      req: '登记题目或适应症字段包含 Hepatobiliary / Cholangiocarcinoma / cHCC-CCA / HCC / FGFR2 / IDH1 / TOPAZ-1 / CARES-310 相关词条'
    })

    /* ①b 受试人群红线：健康人群 / 预防性疫苗（如预防性乙肝疫苗）不是肝胆恶性肿瘤治疗试验 */
    var healthyPop = Boolean(facts && facts.healthyVolunteers) ||
      /healthy\s+(volunteer|participant|female|male|adult|child|subject|women|men)s?|健康(人群|志愿者|受试者)/i.test(haystack + ' ' + title)
    var prophVaccine = /vaccin|疫苗/i.test(haystack + ' ' + title) &&
      /immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|hepatitis\s+b\s+vaccine\s+in\s+healthy|免疫原性|预防性/i.test(haystack + ' ' + title) &&
      !/therapeutic|treatment of|carcinoma|cholangiocarcinoma|cancer|tumor|tumour|dnajb1|治疗性|肝癌|胆管癌|肿瘤/i.test(title)
    if (healthyPop || prophVaccine) {
      out.push({
        state: '✕',
        label: '受试人群为肝胆恶性肿瘤患者（非健康人群 / 预防性疫苗试验）',
        hard: true,
        got: '题目/入排字段提示：接受健康志愿者或属于预防性疫苗研究',
        req: '本台只对照肝胆恶性肿瘤患者治疗/随访类研究；健康人群或预防性乙肝疫苗试验不适用已确诊患者'
      })
    }

    /* ② 研究类型偏好 */
    if (prefType !== 'all') {
      var wantInterv = prefType === 'interventional'
      var isInterv = /INTERVENTIONAL|干预|介入/i.test(rawType)
      var isObs = /OBSERVATIONAL|观察/i.test(rawType)
      var typeKnown = isInterv || isObs
      out.push({
        state: !typeKnown ? '?' : ((wantInterv && isInterv) || (!wantInterv && isObs) ? '✓' : '✕'),
        label: '研究类型与偏好一致',
        hard: false,
        got: rawType ? '快照字段 studyType：「' + rawType + '」' : '快照未填 studyType（待核原登记页）',
        req: '建档偏好：' + (wantInterv ? '干预性研究（INTERVENTIONAL）' : '观察性研究（OBSERVATIONAL）')
      })
    } else if (rawType) {
      out.push({
        state: /INTERVENTIONAL|OBSERVATIONAL|干预|观察/i.test(rawType) ? '✓' : '?',
        label: '已登记明确研究类型',
        hard: false,
        got: '快照字段 studyType：「' + rawType + '」',
        req: '登记库具备明确研究类型字段'
      })
    }

    /* ③ 地区/中国中心偏好 */
    if (prefRegion === 'china') {
      out.push({
        state: hasChina ? '✓' : '✕',
        label: '登记信息含中国/港澳台研究中心',
        hard: false,
        got: hasChina ? '快照地区字段含中国/港澳台中心（待核实地开组状态）' : '快照地区字段未见中国中心',
        req: '建档偏好：优先查看含中国/港澳台中心的登记研究'
      })
    }

    /* ④ 肝胆癌亚型与精准分子靶点偏好 */
    if (prefSubtype === 'hepbili_chcc_cca_conversion') {
      var mChcc = /chcc[-\s]?cca|chcc[-\s]?icc|combined\s+hepatocellular|mixed\s+hepatocellular|gemox|haic|tace|pvtt|conversion|混合型|双表型|癌栓|灌注/i.test(haystack)
      out.push({
        state: mChcc ? '✓' : '?',
        label: '登记词条涉及混合型肝细胞-胆管细胞癌（cHCC-CCA）、门脉癌栓转化或 HAIC/联合方案',
        hard: false,
        got: mChcc ? '标题/适应症含 cHCC-CCA、GEMOX、门脉癌栓或转化联合相关词条' : '快照摘要未结构化标注 cHCC-CCA/转化要求，标为待确认',
        req: '档案关注 cHCC-CCA 双表型与门脉癌栓转化降期研究，以方案原文为准'
      })
    } else if (prefSubtype === 'hepbili_btc_topaz_kn966') {
      var mBtc = /biliary\s+tract|cholangiocarcinoma|perihilar|klatskin|topaz|keynote[-\s]?966|durvalumab|pembrolizumab|gemcitabine|胆道|胆管癌|肝门部|度伐利尤/i.test(haystack)
      out.push({
        state: mBtc ? '✓' : '?',
        label: '登记词条涉及肝内/肝门部胆管癌（iCCA / Klatskin）及免疫联合吉西他滨+顺铂方案',
        hard: false,
        got: mBtc ? '标题/适应症含胆道癌、TOPAZ-1、KEYNOTE-966 或度伐利尤单抗相关词条' : '快照摘要未结构化标注胆道癌一线免疫要求，标为待确认',
        req: '档案关注胆管癌一线免疫联合化疗研究，以方案原文为准'
      })
    } else if (prefSubtype === 'hepbili_fgfr2_idh1_her2') {
      var mTarget = /fgfr2|pemigatinib|futibatinib|idh1|ivosidenib|her2|erbb2|deruxtecan|t[-\s]?dxd|zanidatamab|braf|dnajb1|fibrolamellar|佩米替尼|福巴替尼|艾伏尼布|德曲妥珠|泽尼达妥|纤维板层/i.test(haystack)
      out.push({
        state: mTarget ? '✓' : '?',
        label: '登记词条涉及 FGFR2 融合、IDH1 R132、HER2、BRAF V600E 或 FLHCC 精准靶向/ADC',
        hard: false,
        got: mTarget ? '标题/适应症含 FGFR2（佩米替尼）、IDH1（艾伏尼布）或 HER2（T-DXd）词条' : '快照摘要未结构化标注精准靶点要求，标为待确认',
        req: '档案关注携带明确分子靶点的二线及挽救精准治疗研究，以方案原文为准'
      })
    } else if (prefSubtype === 'hepbili_hcc_tk_ici') {
      var mHcc = /hepatocellular|hcc|imbrave|cares[-\s]?310|camrelizumab|rivoceranib|apatinib|atezolizumab|bevacizumab|lenvatinib|肝细胞癌|卡瑞利珠|阿帕替尼|阿替利珠|仑伐替尼/i.test(haystack)
      out.push({
        state: mHcc ? '✓' : '?',
        label: '登记词条涉及肝细胞癌（HCC）靶免/双免联合方案',
        hard: false,
        got: mHcc ? '标题/适应症含 HCC、CARES-310、IMbrave150 或卡瑞利珠单抗+阿帕替尼词条' : '快照摘要未结构化标注 HCC 靶免要求，标为待确认',
        req: '档案关注不可切除 HCC 一线靶免/抗血管联合方案研究，以方案原文为准'
      })
    }

    /* ⑤ 招募状态（硬口径：登记状态未核实，始终标待确认 '?' 不进分母） */
    out.push({
      state: '?',
      label: '当前招募与入排资格（待核官方登记页）',
      hard: false,
      got: '快照登记状态：' + (status || '未知') + '（登记状态一律未核实，条目无法结构化替代入排审核，标为待确认，需核方案原文 · 快照 2026-11-27）',
      req: '实时在招且符合全部 Child-Pugh 评分/胆红素上限/分子靶点/静脉曲张入排标准——以官方登记页与肝胆专科核实为准'
    })

    return out
  }

  function score(itemListOrFacts, prefs) {
    var list = Array.isArray(itemListOrFacts) ? itemListOrFacts : items(itemListOrFacts || {}, prefs || {})
    var hardFail = list.some(function (i) { return i.hard && i.state === '✕' })
    var comparable = list.filter(function (i) { return i.state !== '?' })
    var unknown = list.filter(function (i) { return i.state === '?' }).length
    if (hardFail) {
      var failReason = '未满足硬性条件（疾病相关性或受试人群为肝胆恶性肿瘤患者）；仅作粗筛参考，登记状态未核实 · 快照 2026-11-27'
      return {
        items: list,
        pct: 0,
        ok: 0,
        matched: 0,
        m: comparable.length,
        checked: comparable.length,
        unknown: unknown,
        tier: '硬性条件不满足',
        reason: failReason,
        note: failReason
      }
    }
    if (comparable.length < 2) {
      var okLow = comparable.filter(function (i) { return i.state === '✓' }).length
      var lowReason = '可对照项不足 2 条，暂不出粗筛百分数；待确认项按 0 符合计，需核方案原文 · 快照 2026-11-27'
      return {
        items: list,
        pct: null,
        ok: okLow,
        matched: okLow,
        m: comparable.length,
        checked: comparable.length,
        unknown: unknown,
        tier: '需补充信息',
        reason: lowReason,
        note: lowReason
      }
    }
    var ok = comparable.filter(function (i) { return i.state === '✓' }).length
    var pct = Math.round((ok / comparable.length) * 100)
    var okReason = '粗筛符合度仅反映已对照字段命中比例，不是入组资格，也不代表效果；登记状态未核实 · 快照 2026-11-27'
    return {
      items: list,
      pct: pct,
      ok: ok,
      matched: ok,
      m: comparable.length,
      checked: comparable.length,
      unknown: unknown,
      tier: tierOf(pct),
      reason: okReason,
      note: okReason
    }
  }

  function tierOf(pct) {
    if (pct == null) return '需补充信息'
    if (pct >= 75) return '字段都对得上'
    if (pct >= 40) return '部分对得上'
    if (pct >= 1) return '需补充信息'
    return '硬性条件不满足'
  }

  function tierLabel(pct) {
    if (pct == null) return '需补充信息（可对照不足 2 条）'
    if (pct >= 75) return '高 · 字段都对得上'
    if (pct >= 40) return '中 · 部分对得上'
    if (pct >= 1) return '低 · 少数对得上'
    return '硬性条件不满足'
  }

  var api = {
    items: items,
    score: score,
    tier: tierOf,
    tierLabel: tierLabel,
    RELEVANT: RELEVANT
  }

  global.TRIAL_MATCH = api
  global.HepbiliTrialMatch = api
})(typeof window !== 'undefined' ? window : globalThis)
