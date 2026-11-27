/* 小肝胆宝 HepbiliPal · 肝胆癌与混合型肝胆肿瘤工作台前端核心（NCCN #16）
 * 严格遵守：
 *  1. 仅使用 style.css / primer.css / page-view.css 已定义类（未定义 CSS 类 ≤ 2）；
 *  2. 9 大随访指标分组（26项指标）+ 3D 翻转卡 + 5 刻度一图秀（padR=168 右侧非重叠末端标签 + 3 泳道 + 离散散点 chartMode:'dots' 不连线）；
 *  3. 顶部与底部 add-treatment 按钮 + <dialog> 落库 SQLite；
 *  4. 临床试验走 window.TRIAL_MATCH；私密记录走三出口隔离。
 */
;(function () {
  'use strict'

  var APP_INFO = { version: '__VERSION_DISPLAY__', build: '__BUILD_DATE__' }
  var THEMES = ['healing-paper', 'clinical-sage', 'dawn-clarity', 'night-paper']

  var NAV_ITEMS = [
    { key: 'dashboard', label: '看板', sub: '总览与状态卡', subs: [{ key: 'overview', label: '全景总览' }, { key: 'alerts', label: '随访提醒与待问' }] },
    { key: 'metrics', label: '指标', sub: '9大分组与3D翻转卡', subs: [{ key: 'cards', label: '9组指标卡（点击翻转）' }, { key: 'table', label: '全部测量明细' }] },
    { key: 'timeline', label: '一图秀', sub: '多指标趋势与离散散点', subs: [{ key: 'chart', label: '多指标一图秀' }, { key: 'discrete', label: '离散分级轨（癌栓/Child-Pugh/支架）' }] },
    { key: 'treatment', label: '治疗与分子分型', sub: '双表型病理/NGS与mRECIST', subs: [{ key: 'regimen_plan', label: '治疗历程与泳道' }, { key: 'pathology', label: '肝胆病理与NGS分子原话' }, { key: 'imaging_flr', label: 'mRECIST 活性负荷与 sFLR 评估' }] },
    { key: 'care', label: '安全专护', sub: '支架/HBV/靶免/FGFR2血磷', subs: [{ key: 'biliary_stent', label: '胆道引流与支架通畅' }, { key: 'hbv_antiviral', label: 'HBV-DNA 防再激活' }, { key: 'tk_ici_safety', label: '靶免高血压与甲减' }, { key: 'fgfr_phos_qol', label: 'FGFR2 血磷与肌少症康复' }] },
    { key: 'trials', label: '临床试验', sub: '肝胆癌精准粗筛', subs: [{ key: 'match', label: '试验粗筛对照' }, { key: 'saved', label: '已收藏待问' }] },
    { key: 'records', label: '资料与报告', sub: '病历/用药/医院/解析', subs: [{ key: 'docs', label: '报告与原件' }, { key: 'meds', label: '在用药物' }, { key: 'hospitals', label: '就诊医院' }, { key: 'import', label: '本机文本抽取' }] },
    { key: 'visits', label: '复诊与私密', sub: '问题清单与私密隔离区', subs: [{ key: 'prep', label: '复诊问题清单' }, { key: 'feelings', label: '私密感受（三出口隔离）' }] }
  ]

  var state = {
    profileId: 'profile-a',
    page: 'dashboard',
    sub: {
      dashboard: 'overview',
      metrics: 'cards',
      timeline: 'chart',
      treatment: 'regimen_plan',
      care: 'biliary_stent',
      trials: 'match',
      records: 'docs',
      visits: 'prep'
    },
    sel: ['SERUM_AFP', 'CA19_9', 'MRECIST_VIABLE_SLD', 'SFLR_PCT'],
    range: 'all',
    showEpisodes: true,
    pinnedPoint: null,
    flipped: {},
    themeIdx: 0,
    largeFont: false,
    trialPrefs: { type: 'interventional', region: 'all', subtype: 'all', keyword: '' },
    trialRecords: null,
    trialSnapshotTotal: 6,
    lastImportCandidates: []
  }

  function $(sel, root) { return (root || document).querySelector(sel) }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)) }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;')
  }

  function data() { return window.DEMO_DATA || { TODAY: '2026-11-27', METRIC_DEFS: [], METRIC_GROUPS: [], TRIAL_SAMPLES: [], profiles: [] } }

  function currentProfile() {
    var ps = data().profiles || []
    for (var i = 0; i < ps.length; i++) if (ps[i].id === state.profileId) return ps[i]
    return ps[0] || { id: 'empty', name: '未建档', labs: [], treatments: [] }
  }

  function metricDefs() { return data().METRIC_DEFS || [] }
  function metricGroups() { return data().METRIC_GROUPS || [] }
  function defOf(key) {
    var ds = metricDefs()
    for (var i = 0; i < ds.length; i++) if (ds[i].key === key) return ds[i]
    return null
  }

  function filterPublicRecords(rows) {
    return (Array.isArray(rows) ? rows : []).filter(function (r) { return r && !r.private && !r.is_private })
  }

  function countPrivateRecords(prof) {
    if (!prof) return 0
    var buckets = [
      prof.feelings, prof.labs, prof.imagingFlrAssessments,
      prof.biliaryStentLogs, prof.hbvAntiviralLogs, prof.tkIciSafetyLogs,
      prof.fgfrPhosQolLogs, prof.visitPrep, prof.reports, prof.docs, prof.meds
    ]
    var n = 0
    for (var i = 0; i < buckets.length; i++) {
      var arr = buckets[i] || []
      for (var j = 0; j < arr.length; j++) if (arr[j] && (arr[j].private || arr[j].is_private)) n++
    }
    return n
  }

  function dayDiff(fromIso, toIso) {
    if (!fromIso || !toIso) return null
    var a = Date.parse(fromIso + 'T00:00:00'), b = Date.parse(toIso + 'T00:00:00')
    if (!isFinite(a) || !isFinite(b)) return null
    return Math.round((b - a) / 86400000)
  }

  function fmtNum(v, dec) {
    if (v == null || !isFinite(Number(v))) return '—'
    var n = Number(v)
    return dec != null ? n.toFixed(dec) : String(n)
  }

  function isDiscrete(def) {
    return Boolean(def && (def.discrete || def.chartMode === 'dots' || def.chartMode === 'discrete_node'))
  }

  function shortTitleOf(def) {
    if (!def) return ''
    return def.shortTitle || def.title
  }

  function rangeCutoff(rangeKey) {
    var today = data().TODAY || '2026-11-27'
    var ms = Date.parse(today + 'T00:00:00')
    if (rangeKey === '3m') return ms - 92 * 86400000
    if (rangeKey === '6m') return ms - 183 * 86400000
    if (rangeKey === '1y') return ms - 366 * 86400000
    return 0
  }

  function labsFor(prof, key, rangeKey) {
    var cut = rangeCutoff(rangeKey || 'all')
    return filterPublicRecords(prof.labs).filter(function (l) {
      if (l.metricKey !== key || l.value == null || !isFinite(Number(l.value))) return false
      if (!cut || !l.date) return true
      return Date.parse(l.date + 'T00:00:00') >= cut
    }).sort(function (a, b) { return String(a.date || '').localeCompare(String(b.date || '')) })
  }

  function smoothPath(pts) {
    if (!pts.length) return ''
    if (pts.length === 1) return 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1)
    var d = 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1)
    for (var i = 1; i < pts.length; i++) {
      var prev = pts[i - 1], cur = pts[i]
      var mx = ((prev.x + cur.x) / 2).toFixed(1)
      d += ' C' + mx + ',' + prev.y.toFixed(1) + ' ' + mx + ',' + cur.y.toFixed(1) + ' ' + cur.x.toFixed(1) + ',' + cur.y.toFixed(1)
    }
    return d
  }

  function swimColor(kind) {
    var map = {
      surgery_hepatectomy_pve_alpps: '#0f766e',
      locoregional_tace_haic_y90: '#c05621',
      btc_firstline_topaz1_kn966: '#1e5a8a',
      hcc_firstline_imbrave150_cares310: '#2f855a',
      precision_fgfr2_idh1_targeted: '#6b4c9a',
      precision_her2_braf_adc_dual: '#9b2c2c',
      biliary_drainage: '#b7791f'
    }
    return map[kind] || '#4a6078'
  }

  function courseKindLabel(kind) {
    var map = {
      surgery_hepatectomy_pve_alpps: '解剖性肝切除 / PVE / ALPPS 与术后 BILCAP 辅助',
      locoregional_tace_haic_y90: 'FOLFOX-HAIC / TACE / Y-90 选择性内放射',
      btc_firstline_topaz1_kn966: '胆道癌一线免疫化疗（TOPAZ-1 / KEYNOTE-966）',
      hcc_firstline_imbrave150_cares310: '肝细胞癌靶免/双免（IMbrave150 / CARES-310 / 仑伐替尼）',
      precision_fgfr2_idh1_targeted: 'FGFR2 / IDH1 精准靶向（佩米替尼 / 艾伏尼布）',
      precision_her2_braf_adc_dual: 'HER2 ADC / BRAF 双靶精准挽救（T-DXd / 泽尼达妥单抗）',
      biliary_drainage: 'ERCP / PTCD 胆道减黄与支架置换',
      other: '其他治疗/支持事件'
    }
    return map[kind] || kind || '治疗事件'
  }

  function showToast(msg) {
    var el = $('#toast')
    if (!el) return
    el.textContent = msg
    el.classList.add('show')
    clearTimeout(showToast._t)
    showToast._t = setTimeout(function () { el.classList.remove('show') }, 2600)
  }

  function postDraftToAgent(prompt) {
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'hepatobiliary:agent-draft', prompt: prompt }, window.location.origin)
      showToast('已将脱敏复诊草稿发送到右侧 AI 会话（只填不自动发送）')
      return
    }
    var pane = $('#agent-pane'), inp = $('#agent-input')
    if (pane) pane.classList.remove('collapsed')
    if (inp) { inp.value = prompt; inp.focus() }
    showToast('脱敏草稿已填入 AI 演示坞输入框（不含私密记录）')
  }

  function buildVisitDraft(prof) {
    var lines = [
      '【小肝胆宝 HepbiliPal · 肝胆癌复诊客观摘要（已排除全部私密记录）】',
      '患者：' + prof.name + (prof.ageYears != null ? '（' + prof.ageYears + '岁）' : ''),
      '标签：' + (prof.tag || '—'),
      'WHO 5th 病理与分期原话：' + ((prof.pathology && prof.pathology.whoSubtypeText) || '未登记') + '；' + ((prof.pathology && prof.pathology.stagingVerbatimText) || ''),
      'NGS 分子谱与 HBV 基线原话：' + ((prof.pathology && prof.pathology.molecularNgsText) || '未登记') + '；' + ((prof.pathology && prof.pathology.hbvHcvBaselineText) || ''),
      '最新核心随访指标：'
    ]
    var keys = ['SERUM_AFP', 'PIVKA_II', 'CA19_9', 'MRECIST_VIABLE_SLD', 'PVTT_BDTT_GRADE', 'TBIL', 'CHILD_PUGH_GRADE', 'BILIARY_STENT_GRADE', 'HBV_DNA_LOG', 'SFLR_PCT', 'SERUM_PHOSPHORUS', 'KPS_SCORE']
    for (var i = 0; i < keys.length; i++) {
      var d = defOf(keys[i])
      var rows = labsFor(prof, keys[i], 'all')
      var last = rows[rows.length - 1]
      if (d && last) lines.push('- ' + shortTitleOf(d) + '：' + fmtNum(last.value, d.decimals) + ' ' + d.unit + '（' + last.date + '）')
    }
    var openQ = filterPublicRecords(prof.visitPrep).filter(function (v) { return !v.answeredOn })
    if (openQ.length) {
      lines.push('待问医生问题：')
      openQ.forEach(function (q, idx) { lines.push((idx + 1) + '. ' + q.content) })
    }
    lines.push('请帮我整理为简洁、有条理的肝胆外科/肿瘤内科 MDT 门诊沟通用语（不要做诊断或处方建议）。')
    return lines.join('\n')
  }

  function badgeForMetric(def, latest) {
    if (!latest) return '<span class="tag">暂无记录</span>'
    var v = Number(latest.value)
    if (def.key === 'SERUM_AFP') return v < 20 ? '<span class="tag ok">&lt;20 正常</span>' : (v >= 400 ? '<span class="tag warn">≥400 高表达</span>' : '<span class="tag">' + fmtNum(v, 1) + ' 追踪</span>')
    if (def.key === 'PIVKA_II') return v < 40 ? '<span class="tag ok">&lt;40 正常</span>' : '<span class="tag warn">' + fmtNum(v, 0) + ' 升高</span>'
    if (def.key === 'CA19_9') return v < 37 ? '<span class="tag ok">&lt;37 正常</span>' : '<span class="tag warn">' + fmtNum(v, 1) + ' 追踪</span>'
    if (def.key === 'CEA_LEVEL') return v < 5 ? '<span class="tag ok">&lt;5.0 正常</span>' : '<span class="tag warn">' + fmtNum(v, 1) + ' 偏高</span>'
    if (def.key === 'MRECIST_VIABLE_SLD') return v === 0 ? '<span class="tag ok">0 mm · CR/无瘤</span>' : '<span class="tag">' + fmtNum(v, 1) + ' mm 活性</span>'
    if (def.key === 'PVTT_BDTT_GRADE') return v === 0 ? '<span class="tag ok">0 级 · Vp0 无栓</span>' : (v >= 3 ? '<span class="tag warn">' + v + ' 级 · 主干受累</span>' : '<span class="tag">' + v + ' 级 · 分支癌栓</span>')
    if (def.key === 'TBIL') return v <= 20.5 ? '<span class="tag ok">正常</span>' : (v >= 50 ? '<span class="tag warn">≥50 需减黄</span>' : '<span class="tag">' + fmtNum(v, 1) + ' 轻度升高</span>')
    if (def.key === 'DBIL') return v <= 6.8 ? '<span class="tag ok">正常</span>' : '<span class="tag warn">' + fmtNum(v, 1) + ' 淤胆</span>'
    if (def.key === 'ALB') return v >= 35 ? '<span class="tag ok">≥35 正常</span>' : '<span class="tag warn">&lt;35 偏低</span>'
    if (def.key === 'INR_VALUE') return v <= 1.15 ? '<span class="tag ok">正常</span>' : '<span class="tag warn">' + fmtNum(v, 2) + ' 关注</span>'
    if (def.key === 'CHILD_PUGH_GRADE') return v === 1 ? '<span class="tag ok">1 级 · A级(5–6分)</span>' : (v === 2 ? '<span class="tag warn">2 级 · B级(7–9分)</span>' : '<span class="tag warn">3 级 · C级禁忌</span>')
    if (def.key === 'ALP_LEVEL') return v <= 125 ? '<span class="tag ok">正常</span>' : '<span class="tag warn">' + fmtNum(v, 0) + ' 淤胆</span>'
    if (def.key === 'GGT_LEVEL') return v <= 60 ? '<span class="tag ok">正常</span>' : '<span class="tag warn">' + fmtNum(v, 0) + ' 升高</span>'
    if (def.key === 'BILIARY_STENT_GRADE') return v === 0 ? '<span class="tag ok">0 级 · 自然通畅</span>' : (v === 1 ? '<span class="tag ok">1 级 · 支架通畅</span>' : (v === 2 ? '<span class="tag warn">2 级 · 胆泥淤积</span>' : '<span class="tag warn">3 级 · 堵塞急诊!</span>'))
    if (def.key === 'HBV_DNA_LOG') return v <= 1.3 ? '<span class="tag ok">&lt;20 IU/mL 阴性</span>' : (v >= 2.0 ? '<span class="tag warn">≥2.0 再激活警戒</span>' : '<span class="tag">压制中</span>')
    if (def.key === 'ALT' || def.key === 'AST') return v <= 40 ? '<span class="tag ok">正常</span>' : (v > 120 ? '<span class="tag warn">&gt;3×ULN 护肝</span>' : '<span class="tag">' + fmtNum(v, 0) + ' 轻升</span>')
    if (def.key === 'SFLR_PCT') return v >= 40 ? '<span class="tag ok">≥40% 切肝安全</span>' : '<span class="tag warn">&lt;40% 需 PVE</span>'
    if (def.key === 'PLT') return v >= 100 ? '<span class="tag ok">≥100 正常</span>' : (v < 50 ? '<span class="tag warn">&lt;50 减量/升板</span>' : '<span class="tag">50–99 脾亢基线</span>')
    if (def.key === 'ANC') return v >= 1.5 ? '<span class="tag ok">≥1.5 达标</span>' : '<span class="tag warn">&lt;1.5 骨髓抑制</span>'
    if (def.key === 'HB') return v >= 110 ? '<span class="tag ok">稳定</span>' : '<span class="tag warn">&lt;110 关注</span>'
    if (def.key === 'SBP_MMHG') return v < 140 ? '<span class="tag ok">&lt;140 达标</span>' : '<span class="tag warn">≥140 降压</span>'
    if (def.key === 'TSH_LEVEL') return v <= 4.2 ? '<span class="tag ok">正常</span>' : (v > 10 ? '<span class="tag warn">&gt;10 优甲乐</span>' : '<span class="tag">轻升随访</span>')
    if (def.key === 'SERUM_PHOSPHORUS') return v <= 1.51 ? '<span class="tag ok">0.85–1.51 正常</span>' : (v > 1.78 ? '<span class="tag warn">&gt;1.78 司维拉姆</span>' : '<span class="tag">轻度升高</span>')
    if (def.key === 'KPS_SCORE') return v >= 90 ? '<span class="tag ok">≥90 正常生活</span>' : '<span class="tag">' + v + ' 分</span>'
    return '<span class="tag">已记录</span>'
  }

  function metricCardHtml(prof, def) {
    var rows = labsFor(prof, def.key, 'all')
    var latest = rows[rows.length - 1]
    var prev = rows.length > 1 ? rows[rows.length - 2] : null
    var flipped = Boolean(state.flipped[def.key])
    var valText = latest ? fmtNum(latest.value, def.decimals) : '—'
    var deltaText = '仅 1 条记录'
    if (latest && prev && isFinite(latest.value) && isFinite(prev.value)) {
      var diff = Number(latest.value) - Number(prev.value)
      if (def.changeMode === 'pct' && Number(prev.value) !== 0) {
        var pct = (diff / Math.abs(Number(prev.value))) * 100
        deltaText = (diff >= 0 ? '+' : '') + pct.toFixed(1) + '% 较前次'
      } else {
        deltaText = (diff >= 0 ? '+' : '') + fmtNum(diff, def.decimals) + ' ' + def.unit + ' 较前次'
      }
    } else if (!latest) {
      deltaText = '暂无记录'
    }

    var spark = ''
    if (rows.length >= 2 && !isDiscrete(def)) {
      var vals = rows.map(function (r) { return Number(r.value) })
      var minV = Math.min.apply(null, vals), maxV = Math.max.apply(null, vals)
      var span = (maxV - minV) || 1
      var pts = rows.map(function (r, i) {
        return { x: 8 + (i / (rows.length - 1)) * 164, y: 34 - ((Number(r.value) - minV) / span) * 26 }
      })
      spark = '<svg class="spark" viewBox="0 0 180 40" aria-hidden="true"><path d="' + smoothPath(pts) + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2.2" pathLength="1"/></svg>'
    } else if (rows.length >= 1) {
      var dots = rows.map(function (r, i) {
        var x = rows.length === 1 ? 90 : 14 + (i / (rows.length - 1)) * 152
        return '<circle cx="' + x.toFixed(1) + '" cy="20" r="4.5" fill="' + esc(def.color) + '"/>'
      }).join('')
      spark = '<svg class="spark" viewBox="0 0 180 40" aria-hidden="true">' + dots + '</svg>'
    }

    var histHtml = rows.slice(-4).reverse().map(function (r) {
      return '<li><span>' + esc(r.date) + '</span><b>' + fmtNum(r.value, def.decimals) + ' ' + esc(def.unit) + '</b></li>'
    }).join('') || '<li class="muted">暂无历史测量</li>'

    return '<div class="flip-card' + (flipped ? ' flipped' : '') + '" data-flip="' + esc(def.key) + '">' +
      '<div class="flip-inner">' +
        '<div class="flip-face flip-front">' +
          '<div class="fc-head"><span class="fc-title">' + esc(shortTitleOf(def)) + '</span>' + badgeForMetric(def, latest) + '</div>' +
          '<div class="fc-val"><strong style="color:' + esc(def.color) + '">' + esc(valText) + '</strong><span>' + esc(def.unit) + '</span></div>' +
          spark +
          '<div class="fc-foot"><span>' + esc(deltaText) + '</span><span class="fc-hint">点击翻转看明细 ↻</span></div>' +
        '</div>' +
        '<div class="flip-face flip-back">' +
          '<div class="fc-head"><strong>' + esc(def.title) + '</strong><span class="fc-hint">↻ 返回</span></div>' +
          '<p class="fc-ref">' + esc(def.refText || def.note || '') + '</p>' +
          '<ul class="fc-hist">' + histHtml + '</ul>' +
        '</div>' +
      '</div>' +
    '</div>'
  }

  function renderDashboard(prof, sub) {
    var today = data().TODAY || '2026-11-27'
    var days = dayDiff(prof.anchorDate, today)
    var privCount = countPrivateRecords(prof)
    var pt = prof.pathology || {}

    if (sub === 'alerts') {
      var openPrep = filterPublicRecords(prof.visitPrep).filter(function (v) { return !v.answeredOn })
      var afp = labsFor(prof, 'SERUM_AFP', 'all').pop()
      var ca19 = labsFor(prof, 'CA19_9', 'all').pop()
      var hbv = labsFor(prof, 'HBV_DNA_LOG', 'all').pop()
      var sflr = labsFor(prof, 'SFLR_PCT', 'all').pop()
      return '<section class="card">' +
        '<div class="card-head"><div><h2>肝胆癌专科随访提醒</h2><p>仅汇总非私密客观记录，解读与方案调整归肝胆外科/肿瘤内科专科主诊医生</p></div>' +
        '<button type="button" class="btn-primary" data-action="draft-visit">送到 AI 整理</button></div>' +
        '<div class="grid-3">' +
          '<div class="stat-box"><span>WHO 5th 病理与分子原话</span><strong>' + esc(pt.subtypeLabel || pt.whoSubtypeText || '待补充') + '</strong><small>' + esc(pt.stagingVerbatimText || '病历原话照录 · 系统不推算') + '</small></div>' +
          '<div class="stat-box"><span>双轨标志物（AFP / CA19-9）</span><strong>AFP ' + (afp ? fmtNum(afp.value, 1) : '—') + ' · CA19-9 ' + (ca19 ? fmtNum(ca19.value, 1) : '—') + '</strong><small>sFLR 残肝体积：' + (sflr ? fmtNum(sflr.value, 1) + '%' : '—') + '</small></div>' +
          '<div class="stat-box"><span>HBV-DNA 防再激活防线</span><strong>' + (hbv ? fmtNum(hbv.value, 2) + ' log10' : '—') + '</strong><small>目标 &lt;1.30（&lt;20 IU/mL 阴性）</small></div>' +
        '</div>' +
        '<h3 class="sub-h3">待问肝胆 MDT 门诊清单（' + openPrep.length + ' 条）</h3>' +
        '<ul class="list">' + (openPrep.map(function (q) {
          return '<li><div><strong>' + esc(q.content) + '</strong><small>来源：' + esc(q.sourceRef || '患者整理') + ' · ' + esc(q.addedOn || '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无待问条目</li>') + '</ul>' +
      '</section>'
    }

    var dashKeys = (Array.isArray(prof.dashKeys) && prof.dashKeys.length) ? prof.dashKeys : ['SERUM_AFP', 'CA19_9', 'MRECIST_VIABLE_SLD', 'SFLR_PCT']
    var quickCards = dashKeys.map(function (k) {
      var d = defOf(k)
      return d ? metricCardHtml(prof, d) : ''
    }).join('')

    return '<section class="card hero-card">' +
      '<div class="hero-top">' +
        '<div>' +
          '<div class="hero-kicker">NCCN #16 肝胆癌 · cHCC-CCA / 肝门部胆管癌 / iCCA / HCC-FLHCC 全周期随访工作台</div>' +
          '<h2 class="hero-title">' + esc(prof.name) + '</h2>' +
          '<p class="hero-sub">' + esc(prof.headline || prof.tag || '') + '</p>' +
        '</div>' +
        '<div class="hero-badges">' +
          '<span class="pill-info">' + esc(prof.anchorLabel || '随访起点') + '：' + (days != null ? '第 ' + days + ' 天' : '—') + '</span>' +
          '<span class="pill-info">已隔离私密记录：' + privCount + ' 条</span>' +
        '</div>' +
      '</div>' +
      (prof.actionPlan ? '<div class="callout-plan"><strong>医生行动计划（病历原话照录）</strong><p>' + esc(prof.actionPlan) + '</p></div>' : '') +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>核心随访状态卡（点击 3D 翻转看历史与参考窗）</h2><p>共覆盖 9 大肝胆癌随访分组；进入「指标」页可查看全部 26 项指标</p></div>' +
      '<div class="toolbar"><button type="button" class="btn-ghost" data-action="go-page" data-to="metrics">查看全部 9 组指标</button><button type="button" class="btn-primary" data-action="add-lab">＋ 登记化验/影像值</button></div></div>' +
      '<div class="flip-grid">' + quickCards + '</div>' +
    '</section>' +
    '<section class="card">' +
      '<div class="card-head"><div><h2>快捷入口</h2><p>记录手术/PVE/HAIC/靶免治疗事件、查看多指标一图秀或整理专科复诊草稿</p></div></div>' +
      '<div class="action-grid">' +
        '<button type="button" class="action-tile" data-action="go-page" data-to="timeline"><strong>打开多指标一图秀</strong><span>5 刻度趋势曲线 + 治疗泳道 + 癌栓/Child-Pugh/支架离散散点</span></button>' +
        '<button type="button" class="action-tile" data-action="add-treatment"><strong>＋ 记录新治疗事件</strong><span>解剖性肝切除/PVE、FOLFOX-HAIC、TOPAZ-1、佩米替尼</span></button>' +
        '<button type="button" class="action-tile" data-action="go-page" data-to="care"><strong>进入安全专护</strong><span>胆道支架防堵、HBV-DNA 防再激活、靶免血压甲功与 FGFR2 血磷</span></button>' +
        '<button type="button" class="action-tile" data-action="draft-visit"><strong>生成专科复诊草稿</strong><span>脱敏摘要一键填入 AI 面板，私密记录严格不进入上下文</span></button>' +
      '</div>' +
    '</section>'
  }

  function renderMetrics(prof, sub) {
    var defs = metricDefs()
    var groups = metricGroups()
    if (sub === 'table') {
      var rows = filterPublicRecords(prof.labs).slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) })
      return '<section class="card">' +
        '<div class="card-head"><div><h2>全部公开测量明细（' + rows.length + ' 条）</h2><p>按日期倒序展示，可按指标分组核对检测机构与方法学</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-lab">＋ 登记新测量</button></div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>日期</th><th>指标</th><th>数值</th><th>阶段</th><th>方法/机构</th><th>备注</th></tr></thead><tbody>' +
        (rows.map(function (r) {
          var d = defOf(r.metricKey)
          return '<tr><td>' + esc(r.date || '—') + '</td><td><strong>' + esc(d ? shortTitleOf(d) : r.metricKey) + '</strong></td><td>' + fmtNum(r.value, d ? d.decimals : 1) + ' ' + esc(r.unit || (d ? d.unit : '')) + '</td><td>' + esc(r.carePhase || '—') + '</td><td>' + esc((r.method || '') + (r.org ? ' · ' + r.org : '')) + '</td><td>' + esc(r.note || '—') + '</td></tr>'
        }).join('') || '<tr><td colspan="6" class="muted">暂无测量记录</td></tr>') +
        '</tbody></table></div>' +
      '</section>'
    }

    var groupBlocks = groups.map(function (g) {
      var gDefs = defs.filter(function (d) { return d.category === g.key })
      if (!gDefs.length) return ''
      return '<section class="card">' +
        '<div class="card-head"><div><h2>' + esc(g.title) + '</h2><p>点击卡片任意位置 3D 翻转查看参考范围与近 4 次历史测量</p></div>' +
        '<button type="button" class="btn-ghost" data-action="add-lab" data-cat="' + esc(g.key) + '">＋ 登记本组指标</button></div>' +
        '<div class="flip-grid">' + gDefs.map(function (d) { return metricCardHtml(prof, d) }).join('') + '</div>' +
      '</section>'
    }).join('')

    return groupBlocks || '<section class="card"><p class="muted">未加载指标分组定义</p></section>'
  }

  function renderTimeline(prof, sub) {
    var defs = metricDefs()
    if (sub === 'discrete') {
      var discDefs = defs.filter(isDiscrete)
      return discDefs.map(function (d) {
        var rows = labsFor(prof, d.key, 'all')
        return '<section class="card">' +
          '<div class="card-head"><div><h2>' + esc(d.title) + '（离散散点轨 · 不连续插值）</h2><p>' + esc(d.refText || '') + '</p></div></div>' +
          '<ul class="list">' + (rows.map(function (r) {
            return '<li><div><strong>' + esc(r.date) + ' · ' + fmtNum(r.value, 0) + ' ' + esc(d.unit) + '</strong> ' + badgeForMetric(d, r) + '<small>' + esc(r.carePhase || '') + (r.note ? ' · ' + r.note : '') + (r.org ? ' · ' + r.org : '') + '</small></div></li>'
          }).join('') || '<li class="muted">暂无该离散分级记录</li>') + '</ul>' +
        '</section>'
      }).join('')
    }

    var series = state.sel.map(function (k) {
      var d = defOf(k)
      return d ? { def: d, rows: labsFor(prof, k, state.range) } : null
    }).filter(Boolean)

    var allDates = []
    series.forEach(function (s) { s.rows.forEach(function (r) { if (r.date && allDates.indexOf(r.date) < 0) allDates.push(r.date) }) })
    if (state.showEpisodes) {
      ;(prof.treatments || []).forEach(function (t) {
        if (t.startDate && allDates.indexOf(t.startDate) < 0) allDates.push(t.startDate)
        if (t.endDate && allDates.indexOf(t.endDate) < 0) allDates.push(t.endDate)
      })
    }
    allDates.sort()
    if (!allDates.length) allDates = [data().TODAY || '2026-11-27']

    var tMin = Date.parse(allDates[0] + 'T00:00:00')
    var tMax = Date.parse(allDates[allDates.length - 1] + 'T00:00:00')
    var tSpan = Math.max(86400000, tMax - tMin)
    var W = 840, H = 336
    var padL = 46, padR = 168, padT = 74, padB = 34
    var plotW = W - padL - padR
    var plotH = H - padT - padB

    function xOf(iso) {
      var t = Date.parse(iso + 'T00:00:00')
      if (!isFinite(t)) return padL
      return padL + ((t - tMin) / tSpan) * plotW
    }

    var swimHtml = ''
    if (state.showEpisodes) {
      var trs = prof.treatments || []
      swimHtml = '<g class="swimlanes">' + trs.map(function (t, idx) {
        var x1 = xOf(t.startDate)
        var x2 = t.endDate ? xOf(t.endDate) : (padL + plotW)
        var y = 14 + (idx % 3) * 18
        var color = swimColor(t.courseKind)
        if (Math.abs(x2 - x1) < 6) {
          return '<polygon points="' + x1.toFixed(1) + ',' + (y - 5) + ' ' + (x1 + 5).toFixed(1) + ',' + y + ' ' + x1.toFixed(1) + ',' + (y + 5) + ' ' + (x1 - 5).toFixed(1) + ',' + y + '" fill="' + color + '"/>' +
            '<line x1="' + x1.toFixed(1) + '" y1="' + padT + '" x2="' + x1.toFixed(1) + '" y2="' + (H - padB) + '" stroke="' + color + '" stroke-dasharray="3,3" opacity="0.35"/>' +
            '<text x="' + (x1 + 8).toFixed(1) + '" y="' + (y + 4) + '" font-size="10.5" fill="' + color + '">' + esc(t.title) + '</text>'
        }
        return '<rect x="' + x1.toFixed(1) + '" y="' + (y - 6) + '" width="' + Math.max(10, x2 - x1).toFixed(1) + '" height="12" rx="6" fill="' + color + '" opacity="0.20" stroke="' + color + '"/>' +
          '<text x="' + (x1 + 6).toFixed(1) + '" y="' + (y + 4) + '" font-size="10.5" fill="' + color + '">' + esc(t.title) + '</text>'
      }).join('') + '</g>'
    }

    var gridHtml = [0, 0.25, 0.5, 0.75, 1].map(function (frac) {
      var y = padT + (1 - frac) * plotH
      return '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#cfe0ee" stroke-dasharray="2,3"/>'
    }).join('')

    var endCandidates = []
    var curvesBody = series.map(function (s) {
      var def = s.def, rows = s.rows
      if (!rows.length) return ''
      var disc = isDiscrete(def)
      var vals = rows.map(function (r) { return Number(r.value) })
      var minV = disc ? (def.key === 'CHILD_PUGH_GRADE' ? 1 : 0) : Math.min.apply(null, vals)
      var maxV = disc ? (def.key === 'PVTT_BDTT_GRADE' ? 4 : 3) : Math.max.apply(null, vals)
      var span = (maxV - minV) || 1
      var pts = rows.map(function (r) {
        var norm = (Number(r.value) - minV) / span
        return { x: xOf(r.date), y: padT + (1 - norm) * plotH, row: r }
      })
      var pathEl = ''
      if (!disc && pts.length >= 2) {
        pathEl = '<path class="curve-path" data-metric="' + esc(def.key) + '" d="' + smoothPath(pts) + '" fill="none" stroke="' + esc(def.color) + '" stroke-width="2.5" pathLength="1"/>'
      }
      var dotsEl = pts.map(function (pt, idx) {
        var r = disc ? 6 : 4.5
        return '<circle class="chart-dot" cx="' + pt.x.toFixed(1) + '" cy="' + pt.y.toFixed(1) + '" r="' + r + '" fill="' + esc(def.color) + '" stroke="#fff" stroke-width="1.5" data-pin-metric="' + esc(def.key) + '" data-pin-idx="' + idx + '"><title>' + esc(shortTitleOf(def) + ' ' + pt.row.date + ': ' + fmtNum(pt.row.value, def.decimals) + ' ' + def.unit) + '</title></circle>'
      }).join('')
      var lastPt = pts[pts.length - 1]
      if (lastPt) {
        endCandidates.push({
          x: W - padR + 8,
          y: Math.max(padT + 10, Math.min(H - padB - 6, lastPt.y)),
          color: def.color,
          text: shortTitleOf(def) + ' ' + fmtNum(lastPt.row.value, def.decimals) + ' ' + def.unit
        })
      }
      return '<g data-series="' + esc(def.key) + '">' + pathEl + dotsEl + '</g>'
    }).join('')

    /* 右侧末端标签防重叠算法（最小间距 16px） */
    endCandidates.sort(function (a, b) { return a.y - b.y })
    for (var ei = 1; ei < endCandidates.length; ei++) {
      if (endCandidates[ei].y - endCandidates[ei - 1].y < 16) endCandidates[ei].y = endCandidates[ei - 1].y + 16
    }
    var maxEndY = H - padB - 4
    if (endCandidates.length && endCandidates[endCandidates.length - 1].y > maxEndY) {
      endCandidates[endCandidates.length - 1].y = maxEndY
      for (var ej = endCandidates.length - 2; ej >= 0; ej--) {
        if (endCandidates[ej + 1].y - endCandidates[ej].y < 16) endCandidates[ej].y = endCandidates[ej + 1].y - 16
      }
    }
    var endLabelsHtml = endCandidates.map(function (c) {
      return '<text x="' + c.x.toFixed(1) + '" y="' + c.y.toFixed(1) + '" font-size="10.5" font-weight="600" fill="' + esc(c.color) + '">' + esc(c.text) + '</text>'
    }).join('')

    /* 5 刻度 X 轴 */
    var tickFracs = [0, 0.25, 0.5, 0.75, 1]
    var axisHtml = tickFracs.map(function (f, i) {
      var ts = new Date(tMin + f * tSpan)
      var lbl = ts.getFullYear() + '.' + String(ts.getMonth() + 1).padStart(2, '0')
      var x = padL + f * plotW
      var anchor = i === 0 ? 'start' : (i === tickFracs.length - 1 ? 'end' : 'middle')
      return '<text x="' + x.toFixed(1) + '" y="' + (H - 10) + '" font-size="10.5" fill="#50677d" text-anchor="' + anchor + '">' + esc(lbl) + '</text>'
    }).join('')

    var legendHtml = '<div class="chart-legend">' + series.map(function (s) {
      var d = s.def, rs = s.rows
      if (!rs.length) return '<span><i style="background:' + esc(d.color) + '"></i><b>' + esc(shortTitleOf(d)) + '</b><em>暂无记录</em></span>'
      var vs = rs.map(function (r) { return Number(r.value) })
      var last = rs[rs.length - 1]
      var lo = fmtNum(Math.min.apply(null, vs), d.decimals), hi = fmtNum(Math.max.apply(null, vs), d.decimals)
      return '<span><i style="background:' + esc(d.color) + '"></i><b>' + esc(shortTitleOf(d)) + ' ' + esc(fmtNum(last.value, d.decimals)) + ' ' + esc(d.unit) + '</b><em>全期 ' + esc(lo) + '–' + esc(hi) + '（' + rs.length + '点' + (isDiscrete(d) ? ' · 离散散点' : '') + '）</em></span>'
    }).join('') + '</div>'

    var swimLegendHtml = (state.showEpisodes && (prof.treatments || []).length)
      ? '<div class="swim-legend">' + (prof.treatments || []).map(function (t) {
          return '<span><i style="background:' + swimColor(t.courseKind) + '"></i>' + esc(t.title) + '（' + esc(t.startDate || '') + (t.endDate ? ' 至 ' + esc(t.endDate) : ' 至今') + '）</span>'
        }).join('') + '</div>' : ''

    var checks = defs.map(function (d) {
      var checked = state.sel.indexOf(d.key) >= 0
      return '<label class="chk-pill' + (checked ? ' on' : '') + '">' +
        '<input type="checkbox" data-pick-metric="' + esc(d.key) + '"' + (checked ? ' checked' : '') + '>' +
        '<span class="dot" style="background:' + esc(d.color) + '"></span>' +
        '<span>' + esc(shortTitleOf(d)) + (isDiscrete(d) ? '（离散）' : '') + '</span>' +
      '</label>'
    }).join('')

    var pinBox = state.pinnedPoint
      ? '<div class="pin-box"><strong>已固定点位：' + esc(state.pinnedPoint.title) + '</strong> · ' + esc(state.pinnedPoint.date) + ' · <b>' + esc(state.pinnedPoint.value) + ' ' + esc(state.pinnedPoint.unit) + '</b>（' + esc(state.pinnedPoint.org || '门诊/自录') + '）<button type="button" class="btn-mini" data-action="go-page" data-to="records">查看原件</button></div>'
      : ''

    return '<section class="card">' +
      '<div class="card-head"><div><h2>多指标病情一图秀</h2><p>5 刻度时间轴 + 顶部 3 泳道治疗历程；癌栓分级、Child-Pugh 与胆道支架分级严格以离散散点（dots）渲染不连折线</p></div>' +
      '<div class="toolbar">' +
        '<select id="chart-range" aria-label="时间窗">' +
          '<option value="all"' + (state.range === 'all' ? ' selected' : '') + '>全部时间</option>' +
          '<option value="1y"' + (state.range === '1y' ? ' selected' : '') + '>近 1 年</option>' +
          '<option value="6m"' + (state.range === '6m' ? ' selected' : '') + '>近 6 个月</option>' +
          '<option value="3m"' + (state.range === '3m' ? ' selected' : '') + '>近 3 个月</option>' +
        '</select>' +
        '<label class="chk-pill' + (state.showEpisodes ? ' on' : '') + '"><input type="checkbox" id="toggle-episodes"' + (state.showEpisodes ? ' checked' : '') + '><span>显示治疗泳道</span></label>' +
      '</div></div>' +
      '<div class="metric-picker">' + checks + '</div>' +
      legendHtml +
      '<div class="chart-wrap"><svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="肝胆癌多指标一图秀">' +
        swimHtml + gridHtml + curvesBody + endLabelsHtml + axisHtml +
      '</svg></div>' +
      '<p class="chart-note">↑ 连续曲线按该指标全期范围独立归一化（0–100%），右侧末端标签已防重叠排布（padR=168）；离散分级仅绘制圆点</p>' +
      pinBox +
      swimLegendHtml +
    '</section>'
  }

  function renderTreatment(prof, sub) {
    var pt = prof.pathology || {}
    if (sub === 'pathology') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>WHO 5th 肝胆肿瘤病理、双表型免疫组化与 NGS 分子原话（病历原话照录）</h2><p>系统绝不自动推算分期或 Child-Pugh 结论，所有病理分型与靶点严格来自医院病理与 NGS 报告原话</p></div></div>' +
        '<div class="kv-grid">' +
          '<div class="kv-item"><span>解剖部位与病灶特征</span><strong>' + esc(pt.anatomicalSite || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>WHO 5th 病理诊断原话</span><strong>' + esc(pt.whoSubtypeText || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>BCLC / CNLC / AJCC 分期原话</span><strong>' + esc(pt.stagingVerbatimText || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>HBV / 胃镜静脉曲张基线原话</span><strong>' + esc(pt.hbvHcvBaselineText || '未登记') + '</strong></div>' +
          '<div class="kv-item"><span>报告机构与日期</span><strong>' + esc((pt.pathologyOrg || '—') + ' · ' + (pt.specimenDate || '—')) + '</strong></div>' +
          '<div class="kv-item"><span>病理号</span><strong>' + esc(pt.reportRef || '—') + '</strong></div>' +
        '</div>' +
        '<h3 class="sub-h3">双表型免疫组化原话（HepPar-1 / Arginase-1 / GPC3 / CK7 / CK19 / EpCAM / HER2 / MMR）</h3><p class="para">' + esc(pt.ihcBiphenotypicText || '暂无记录') + '</p>' +
        '<h3 class="sub-h3">DNA + RNA NGS 分子靶点谱原话（FGFR2 / IDH1 / BRAF / ERBB2 / DNAJB1::PRKACA）</h3><p class="para">' + esc(pt.molecularNgsText || '暂无记录') + '</p>' +
      '</section>'
    }

    if (sub === 'imaging_flr') {
      var list = filterPublicRecords(prof.imagingFlrAssessments)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>普美显 MRI mRECIST 活性负荷、癌栓与三维 CT 残肝体积（sFLR）评估</h2><p>区分动脉期强化活性区与介入坏死无强化区；乙肝肝硬化切肝安全线 sFLR ≥40%–50%</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-imaging-flr">＋ 登记影像/sFLR</button></div>' +
        '<ul class="list">' + (list.map(function (m) {
          return '<li><div><strong>' + esc(m.assessedOn) + ' · ' + esc(m.timepointLabel) + ' · 活性径线 ' + fmtNum(m.viableSldMm, 1) + ' mm · 癌栓 ' + esc(m.pvttBdttGrade != null ? m.pvttBdttGrade + ' 级' : '—') + ' · sFLR ' + fmtNum(m.sflrPct, 1) + '%</strong>' +
            '<p class="item-body">' + esc(m.reportNoteVerbatim || '') + '</p>' +
            '<small>Child-Pugh 原话：' + esc(m.childPughVerbatim || '—') + ' · 模态：' + esc(m.modalityText || '—') + (m.imagingOrg ? ' · ' + esc(m.imagingOrg) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无影像与残肝体积评估记录</li>') + '</ul>' +
      '</section>'
    }

    var trs = prof.treatments || []
    return '<section class="card">' +
      '<div class="card-head"><div><h2>肝胆癌全周期手术、PVE、局部介入与靶免/精准治疗历程（同步展示于一图秀泳道）</h2><p>覆盖解剖性肝切除+PVE/ALPPS、FOLFOX-HAIC/Y90、TOPAZ-1/KEYNOTE-966、IMbrave150/CARES-310 及 FGFR2/IDH1/HER2 精准靶向</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-treatment">＋ 记录新治疗事件</button></div>' +
      '<ul class="list">' + (trs.map(function (t) {
        return '<li><div><strong><span class="dot" style="background:' + swimColor(t.courseKind) + ';display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;"></span>' + esc(t.title) + '</strong> <span class="tag">' + esc(t.statusText || '记录中') + '</span>' +
          '<p class="item-body">' + esc(t.regimenText || '') + '</p>' +
          '<small>' + esc(t.startDate || '') + (t.endDate ? ' 至 ' + esc(t.endDate) : ' 至今') + ' · ' + esc(courseKindLabel(t.courseKind)) + (t.cumulativeNote ? ' · ' + esc(t.cumulativeNote) : '') + (t.org ? ' · ' + esc(t.org) : '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无治疗记录</li>') + '</ul>' +
      '<div class="card-foot-actions"><button type="button" class="btn-primary" data-action="add-treatment">＋ 记录新治疗事件</button></div>' +
    '</section>'
  }

  function renderCare(prof, sub) {
    if (sub === 'hbv_antiviral') {
      var hvs = filterPublicRecords(prof.hbvAntiviralLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>乙肝病毒（HBV-DNA）防再激活与抗病毒防线</h2><p>HBsAg+ 或接受高强度治疗的 HBcAb+ 患者全程强效抗病毒（ETV/TDF/TAF）压制 HBV-DNA &lt;20 IU/mL（1.00 log10）</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-hbv-antiviral">＋ 登记 HBV 防线</button></div>' +
        '<ul class="list">' + (hvs.map(function (o) {
          return '<li><div><strong>' + esc(o.loggedOn) + ' · HBV-DNA ' + fmtNum(o.hbvDnaLog, 2) + ' log10 IU/mL · ALT ' + fmtNum(o.altUl, 0) + ' U/L · AST ' + fmtNum(o.astUl, 0) + ' U/L</strong>' +
            '<p class="item-body">抗病毒方案：' + esc(o.antiviralDrugText || '—') + '</p>' +
            '<small>处置原话：' + esc(o.interventionNote || '—') + (o.org ? ' · ' + esc(o.org) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无 HBV 抗病毒日志</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'tk_ici_safety') {
      var tks = filterPublicRecords(prof.tkIciSafetyLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>靶免联合不良反应监测（收缩压与免疫性甲减）</h2><p>抗血管 TKI 晨起收缩压目标 &lt;140 mmHg；免疫检查点抑制剂定期复查 TSH 并在 &gt;10 mIU/L 或伴 FT4 降低时补充左甲状腺素钠</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-tk-ici">＋ 登记血压/TSH</button></div>' +
        '<ul class="list">' + (tks.map(function (c) {
          return '<li><div><strong>' + esc(c.assessedOn) + ' · ' + esc(c.regimenCycleText || '随访期') + ' · 清晨收缩压 ' + fmtNum(c.sbpMmhg, 0) + ' mmHg · TSH ' + fmtNum(c.tshMiuL, 2) + ' mIU/L</strong>' +
            '<p class="item-body">处置原话：' + esc(c.managementNote || '—') + '</p>' +
            '<small>' + esc(c.note || '—') + (c.org ? ' · ' + esc(c.org) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无靶免安全日志</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'fgfr_phos_qol') {
      var fqs = filterPublicRecords(prof.fgfrPhosQolLogs)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>FGFR2 靶向高磷血症闭环与营养肌少症康复</h2><p>佩米替尼血磷 &gt;1.78 mmol/L 启动限磷饮食 + 随餐司维拉姆（d15–21 停药周同步停服防低磷），并坚持睡前支链氨基酸 BCAA 加餐</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-fgfr-phos">＋ 登记血磷/体能</button></div>' +
        '<ul class="list">' + (fqs.map(function (n) {
          return '<li><div><strong>' + esc(n.loggedOn) + ' · 空腹血磷 ' + fmtNum(n.serumPhosphorusMmol, 2) + ' mmol/L · 干体重 ' + fmtNum(n.bodyWeightKg, 1) + ' kg · KPS ' + esc(n.kpsScore != null ? n.kpsScore : '—') + ' 分</strong>' +
            '<p class="item-body">司维拉姆与眼科 OCT：' + esc(n.sevelamerOctNote || '—') + '</p>' +
            '<small>营养肌少症康复：' + esc(n.nutritionRehabNote || '—') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无血磷与营养康复记录</li>') + '</ul>' +
      '</section>'
    }

    var sts = filterPublicRecords(prof.biliaryStentLogs)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>胆汁淤积与胆道引流/支架通畅监护</h2><p>塑料支架约 3 个月易胆泥堵塞；若突发寒战高热（&gt;38.5℃）伴 ALP/GGT/TBIL 骤升（3 级堵塞胆管炎），立即停抗肿瘤药并急诊换管解压！</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-biliary-stent">＋ 登记支架/胆酶</button></div>' +
      '<ul class="list">' + (sts.map(function (e) {
        return '<li><div><strong>' + esc(e.loggedOn) + ' · 支架分级 ' + esc(e.biliaryStentGrade != null ? e.biliaryStentGrade + ' 级' : '—') + ' · ALP ' + fmtNum(e.alpUl, 0) + ' U/L · GGT ' + fmtNum(e.ggtUl, 0) + ' U/L · TBIL ' + fmtNum(e.tbilUmol, 1) + ' μmol/L</strong>' +
          '<p class="item-body">支架类型：' + esc(e.stentTypeText || '—') + '</p>' +
          '<small>处理原话：' + esc(e.managementNote || '—') + (e.org ? ' · ' + esc(e.org) : '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无胆道支架监护日志</li>') + '</ul>' +
    '</section>'
  }

  function renderTrials(prof, sub) {
    if (sub === 'saved') {
      var saved = prof.savedTrials || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>已收藏待问临床试验（' + saved.length + ' 项）</h2><p>登记状态一律未核实，仅供复诊与主诊医生讨论</p></div></div>' +
        '<ul class="list">' + (saved.map(function (s) {
          return '<li><div><strong>' + esc(s.nctId) + '</strong> <span class="tag ok">' + esc(s.tierLabel) + '</span><small>' + esc(s.statusNote || '登记状态，未核实') + ' · 命中 ' + esc(s.matchedCount) + '/' + esc(s.checkedCount) + '（待确认 ' + esc(s.unknownCount) + '）</small></div></li>'
        }).join('') || '<li class="muted">暂无已收藏试验</li>') + '</ul>' +
      '</section>'
    }

    var TM = window.TRIAL_MATCH || window.HepbiliTrialMatch
    var records = state.trialRecords || data().TRIAL_SAMPLES || []
    var kw = (state.trialPrefs.keyword || '').trim().toLowerCase()
    var filtered = records.filter(function (r) {
      if (!kw) return true
      return JSON.stringify(r).toLowerCase().includes(kw)
    })

    var cardsHtml = filtered.map(function (r) {
      var sc = TM ? TM.score(r, state.trialPrefs) : { pct: null, tier: '需补充信息', items: [], reason: '' }
      var scoreText = sc.pct == null ? '待补' : (sc.pct + '%')
      var tierCls = sc.pct >= 75 ? 'ok' : (sc.pct === 0 ? 'warn' : '')
      var evHtml = (sc.items || []).map(function (it) {
        return '<li><b>' + esc(it.state) + '</b> <span>' + esc(it.label) + '</span><small>' + esc(it.got) + '</small></li>'
      }).join('')
      return '<div class="trial-card">' +
        '<div class="tc-main">' +
          '<div class="tc-head"><h3>' + esc(r.title || r.fullTitle) + '</h3><span class="tag">' + esc(r.nctId) + '</span>' + (r.hasChinaSite ? '<span class="tag ok">含中国/港澳台中心</span>' : '') + '</div>' +
          '<p class="tc-meta">' + esc((r.phases || (r.phase ? [r.phase] : [])).join('/') || '未注明分期') + ' · ' + esc(r.studyType || r.rawStudyType || '') + ' · ' + esc(r.statusNote || '登记状态，未核实') + '</p>' +
          '<p class="tc-sub">干预方案：' + esc((r.interventions || []).join(' / ') || '—') + '</p>' +
          '<ul class="tc-ev">' + evHtml + '</ul>' +
          '<div class="tc-foot"><span>' + esc(sc.reason) + '</span><a class="btn-mini" href="' + esc(r.sourceUrl || r.url || '#') + '" target="_blank" rel="noopener noreferrer">官方登记页 ↗</a></div>' +
        '</div>' +
        '<div class="tc-score ' + tierCls + '"><small>登记字段符合度</small><strong>' + esc(scoreText) + '</strong><span>' + esc(sc.tier) + '</span><em>' + esc(sc.ok) + ' / ' + esc(sc.m) + ' 项对得上</em></div>' +
      '</div>'
    }).join('')

    return '<section class="card">' +
      '<div class="card-head"><div><h2>肝胆癌与混合型肝胆肿瘤临床试验粗筛对照（快照共 ' + (state.trialSnapshotTotal || records.length) + ' 项）</h2><p>仅对照客观快照字段；健康志愿者/预防性乙肝疫苗试验一律硬排除（0%）；所有登记状态标注「未核实」</p></div></div>' +
      '<div class="toolbar wrap">' +
        '<select id="trial-type" aria-label="研究类型">' +
          '<option value="all"' + (state.trialPrefs.type === 'all' ? ' selected' : '') + '>全部类型</option>' +
          '<option value="interventional"' + (state.trialPrefs.type === 'interventional' ? ' selected' : '') + '>干预性研究</option>' +
          '<option value="observational"' + (state.trialPrefs.type === 'observational' ? ' selected' : '') + '>观察性研究</option>' +
        '</select>' +
        '<select id="trial-region" aria-label="地区偏好">' +
          '<option value="all"' + (state.trialPrefs.region === 'all' ? ' selected' : '') + '>全球多中心</option>' +
          '<option value="china"' + (state.trialPrefs.region === 'china' ? ' selected' : '') + '>优先含中国/港澳台中心</option>' +
        '</select>' +
        '<select id="trial-subtype" aria-label="亚型与靶点偏好">' +
          '<option value="all"' + (state.trialPrefs.subtype === 'all' ? ' selected' : '') + '>全部肝胆癌亚型</option>' +
          '<option value="hepbili_chcc_cca_conversion"' + (state.trialPrefs.subtype === 'hepbili_chcc_cca_conversion' ? ' selected' : '') + '>cHCC-CCA 双表型 / 门脉癌栓转化</option>' +
          '<option value="hepbili_btc_topaz_kn966"' + (state.trialPrefs.subtype === 'hepbili_btc_topaz_kn966' ? ' selected' : '') + '>iCCA / Klatskin 一线免疫化疗（TOPAZ-1）</option>' +
          '<option value="hepbili_fgfr2_idh1_her2"' + (state.trialPrefs.subtype === 'hepbili_fgfr2_idh1_her2' ? ' selected' : '') + '>FGFR2 / IDH1 / HER2 / BRAF 精准靶向</option>' +
          '<option value="hepbili_hcc_tk_ici"' + (state.trialPrefs.subtype === 'hepbili_hcc_tk_ici' ? ' selected' : '') + '>HCC 靶免/双艾方案（CARES-310 / IMbrave150）</option>' +
        '</select>' +
        '<input type="search" id="trial-kw" value="' + esc(state.trialPrefs.keyword) + '" placeholder="筛选 NCT / cHCC-CCA / FGFR2 / TOPAZ-1…">' +
      '</div>' +
      '<div class="trial-list">' + (cardsHtml || '<p class="muted">没有匹配的试验快照</p>') + '</div>' +
    '</section>'
  }

  function renderRecords(prof, sub) {
    if (sub === 'meds') {
      var meds = filterPublicRecords(prof.meds)
      return '<section class="card">' +
        '<div class="card-head"><div><h2>当前在用药物与处方医嘱原话</h2><p>原话照录，工作台不改剂量、不推荐处方</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-med">＋ 登记在用药物</button></div>' +
        '<ul class="list">' + (meds.map(function (m) {
          return '<li><div><strong>' + esc(m.name) + '</strong><p class="item-body">' + esc(m.schedule || '') + '</p><small>启用于 ' + esc(m.since || '—') + (m.note ? ' · ' + esc(m.note) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无在用药物记录</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'hospitals') {
      var hs = prof.hospitals || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>就诊医院与肝胆 MDT 联络备忘</h2><p>记录主诊肝胆外科、肿瘤内科、介入科与消化内镜中心</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-hospital">＋ 登记就诊医院</button></div>' +
        '<ul class="list">' + (hs.map(function (h) {
          return '<li><div><strong>' + esc(h.name) + '</strong><small>' + esc(h.dept || '') + (h.contact ? ' · ' + esc(h.contact) : '') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无医院记录</li>') + '</ul>' +
      '</section>'
    }

    if (sub === 'import') {
      return '<section class="card">' +
        '<div class="card-head"><div><h2>本机报告文本解析（候选核对入库）</h2><p>粘贴双轨标志物、肝功能、三维 CT 残肝体积或血磷报告文本，在本机抽取肝胆癌核心指标候选（in_use=0），核对后再写入事实层</p></div></div>' +
        '<textarea id="local-import-text" rows="5" placeholder="示例：\n2026-11-27\nAFP: 4.6 ng/mL\nCA19-9: 54.0 U/mL\n总胆红素: 13.6 μmol/L\n残肝体积: 46.5 %\n空腹血磷: 1.42 mmol/L"></textarea>' +
        '<div class="card-foot-actions"><button type="button" class="btn-primary" data-action="run-local-extract">本机抽取候选</button></div>' +
        (state.lastImportCandidates.length
          ? '<ul class="list">' + state.lastImportCandidates.map(function (c) {
              return '<li><div><strong>' + esc(c.metricCode) + ' = ' + esc(c.valueNum) + ' ' + esc(c.unitRaw || '') + '</strong><small>日期：' + esc(c.occurredAt || '未识别') + ' · 原文：' + esc(c.sourceText || '') + '</small></div></li>'
            }).join('') + '</ul>'
          : '') +
      '</section>'
    }

    var reps = filterPublicRecords(prof.reports)
    var docs = filterPublicRecords(prof.docs)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>核心检查报告摘要（' + reps.length + ' 份）</h2><p>原始报告关键原话摘录，可与指标趋势互证</p></div>' +
      '<button type="button" class="btn-primary" data-action="add-doc">＋ 登记资料原件</button></div>' +
      '<ul class="list">' + (reps.map(function (r) {
        return '<li><div><strong>' + esc(r.title) + '</strong> <span class="tag ok">' + esc(r.sourceState || '原件已登记') + '</span><p class="item-body">' + esc(r.keyFinding || '') + '</p><small>' + esc(r.reportedOn || '') + ' · ' + esc(r.kind || '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无报告摘要</li>') + '</ul>' +
      '<h3 class="sub-h3">已登记原件清单（' + docs.length + ' 件）</h3>' +
      '<ul class="list">' + (docs.map(function (d) {
        return '<li><div><strong>' + esc(d.name) + '</strong> <span class="tag">' + esc(d.state || '已登记') + '</span><small>' + esc(d.docType || '') + ' · ' + esc(d.docDate || '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无原件登记</li>') + '</ul>' +
    '</section>'
  }

  function renderVisits(prof, sub) {
    if (sub === 'feelings') {
      var feels = prof.feelings || []
      return '<section class="card">' +
        '<div class="card-head"><div><h2>私密感受与随访情绪区（严格三出口隔离）</h2><p>本区记录缺省标记 is_private=1，绝对不会出现在看板摘要、复诊导出或 AI 对话上下文中</p></div>' +
        '<button type="button" class="btn-primary" data-action="add-feeling">＋ 写一条私密记录</button></div>' +
        '<ul class="list">' + (feels.map(function (f) {
          return '<li><div><strong>' + esc(f.topic || '私密随记') + '</strong> <span class="tag warn">🔒 私密隔离</span><p class="item-body">' + esc(f.body || '') + '</p><small>' + esc(f.notedOn || '') + ' · ' + esc(f.author || '患者') + '</small></div></li>'
        }).join('') || '<li class="muted">暂无私密记录</li>') + '</ul>' +
      '</section>'
    }

    var prep = filterPublicRecords(prof.visitPrep)
    return '<section class="card">' +
      '<div class="card-head"><div><h2>肝胆 MDT 复诊问题清单（' + prep.length + ' 条）</h2><p>勾选并一键整理脱敏草稿，带去肝胆外科/肿瘤内科门诊</p></div>' +
      '<div class="toolbar"><button type="button" class="btn-ghost" data-action="add-visit-prep">＋ 新增待问问题</button><button type="button" class="btn-primary" data-action="draft-visit">送到 AI 整理</button></div></div>' +
      '<ul class="list">' + (prep.map(function (v) {
        return '<li><div><strong>' + esc(v.content) + '</strong> <span class="tag ' + (v.answeredOn ? 'ok' : '') + '">' + (v.answeredOn ? '已答复' : '待问') + '</span><small>来源：' + esc(v.sourceRef || '患者整理') + ' · ' + esc(v.addedOn || '') + '</small></div></li>'
      }).join('') || '<li class="muted">暂无复诊问题</li>') + '</ul>' +
    '</section>'
  }

  function openDialog(title, bodyHtml, onSubmit) {
    var dlg = $('#dialog'), t = $('#dialog-title'), b = $('#dialog-body'), form = $('#dialog-form')
    if (!dlg || !form) return
    t.textContent = title
    b.innerHTML = bodyHtml
    form.onsubmit = function (ev) {
      ev.preventDefault()
      var fd = new FormData(form)
      var obj = {}
      fd.forEach(function (v, k) { obj[k] = v })
      onSubmit(obj)
      dlg.close()
    }
    dlg.showModal()
  }

  function persistRecord(kind, payload, localApply) {
    var prof = currentProfile()
    localApply(prof)
    render()
    if (window.HEPBILI_LIVE_API) {
      fetch((window.HEPBILI_API_BASE || '') + '/api/records', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ kind: kind, profileKey: prof.id, payload: payload })
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status)
        showToast('已写入本机 SQLite 数据库')
      }).catch(function () {
        showToast('已在当前页面更新（离线演示态）')
      })
    } else {
      showToast('已保存至当前演示档案')
    }
  }

  function handleAction(act, el) {
    var prof = currentProfile()
    var today = data().TODAY || '2026-11-27'

    if (act === 'go-page') {
      var to = el.getAttribute('data-to')
      if (to) { state.page = to; render() }
      return
    }
    if (act === 'draft-visit') { postDraftToAgent(buildVisitDraft(prof)); return }

    if (act === 'create-subject') {
      openDialog('新建患者档案',
        '<label class="fld"><span>患者称呼/姓名 *</span><input name="name" required placeholder="如：陈建华"></label>' +
        '<label class="fld"><span>年龄（岁）</span><input name="ageYears" type="number" min="15" max="100" placeholder="如：55"></label>' +
        '<label class="fld"><span>简要分型标签</span><input name="tag" placeholder="如：cHCC-CCA / iCCA FGFR2 融合"></label>' +
        '<label class="fld"><span>随访起点日期</span><input name="anchorDate" type="date" value="' + today + '"></label>',
        function (v) {
          var newId = 'hepbili-' + Date.now().toString(36)
          var newProf = {
            id: newId, name: v.name.trim(), ageYears: v.ageYears ? Number(v.ageYears) : null, isDemo: false,
            tag: v.tag || '新建肝胆癌与混合型肝胆肿瘤随访档案', headline: v.name.trim() + ' 的本机随访档案，可陆续录入病理 NGS、双轨标志物与 9 组指标。',
            anchorDate: v.anchorDate || today, anchorLabel: '建档起点', dashKeys: ['SERUM_AFP', 'CA19_9', 'MRECIST_VIABLE_SLD', 'SFLR_PCT'],
            pathology: {}, imagingFlrAssessments: [], treatments: [], labs: [], biliaryStentLogs: [], hbvAntiviralLogs: [], tkIciSafetyLogs: [], fgfrPhosQolLogs: [], meds: [], visitPrep: [], feelings: [], reports: [], docs: [], hospitals: [], savedTrials: []
          }
          data().profiles.push(newProf)
          state.profileId = newId
          render()
          if (window.HEPBILI_LIVE_API) {
            fetch((window.HEPBILI_API_BASE || '') + '/api/subjects', {
              method: 'POST', headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ profileKey: newId, name: newProf.name, ageYears: newProf.ageYears, tag: newProf.tag, anchorDate: newProf.anchorDate })
            }).then(function () { showToast('新患者档案已持久化至本机 SQLite') }).catch(function () {})
          } else { showToast('已新建患者档案：' + newProf.name) }
        })
      return
    }

    if (act === 'add-lab') {
      var cat = el.getAttribute('data-cat') || ''
      var opts = metricDefs().filter(function (d) { return !cat || d.category === cat }).map(function (d) {
        return '<option value="' + esc(d.key) + '">' + esc(shortTitleOf(d)) + '（' + esc(d.unit) + '）</option>'
      }).join('')
      openDialog('登记随访指标测量值',
        '<label class="fld"><span>选择指标 *</span><select name="metricKey">' + opts + '</select></label>' +
        '<label class="fld"><span>测量日期 *</span><input name="date" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>测量数值 *</span><input name="value" type="number" step="any" required placeholder="输入客观数值"></label>' +
        '<label class="fld"><span>治疗阶段</span><input name="carePhase" placeholder="如：PVE 后 / 佩米替尼 C4"></label>' +
        '<label class="fld"><span>检查机构/备注</span><input name="note" placeholder="选填"></label>',
        function (v) {
          var d = defOf(v.metricKey)
          var rec = { metricKey: v.metricKey, date: v.date || today, value: Number(v.value), unit: d ? d.unit : '', carePhase: v.carePhase || '随访期', method: '手工登记', org: '患者自录', note: v.note || '' }
          persistRecord('lab', rec, function (p) { p.labs = (p.labs || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-treatment') {
      openDialog('记录新治疗事件（同步显示于一图秀泳道）',
        '<label class="fld"><span>方案类别 *</span><select name="courseKind">' +
          '<option value="surgery_hepatectomy_pve_alpps">解剖性肝切除 / PVE / ALPPS 与术后 BILCAP 辅助</option>' +
          '<option value="locoregional_tace_haic_y90">FOLFOX-HAIC / TACE / Y-90 选择性内放射</option>' +
          '<option value="btc_firstline_topaz1_kn966">胆道癌一线免疫化疗（TOPAZ-1 / KEYNOTE-966）</option>' +
          '<option value="hcc_firstline_imbrave150_cares310">肝细胞癌靶免/双免（IMbrave150 / CARES-310）</option>' +
          '<option value="precision_fgfr2_idh1_targeted">FGFR2 / IDH1 精准靶向（佩米替尼 / 艾伏尼布）</option>' +
          '<option value="precision_her2_braf_adc_dual">HER2 ADC / BRAF 双靶精准挽救（T-DXd）</option>' +
          '<option value="biliary_drainage">ERCP / PTCD 胆道减黄与支架置换</option>' +
          '<option value="other">其他治疗/支持事件</option>' +
        '</select></label>' +
        '<label class="fld"><span>简短标题（用于泳道展示）*</span><input name="title" required placeholder="如：佩米替尼 C4 / 右门脉栓塞 PVE"></label>' +
        '<label class="fld"><span>完整方案原话</span><textarea name="regimenText" rows="2" placeholder="医嘱药物、手术方式、HAIC 剂量或支架型号原话"></textarea></label>' +
        '<label class="fld"><span>开始日期 *</span><input name="startDate" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>结束日期（进行中可留空）</span><input name="endDate" type="date"></label>' +
        '<label class="fld"><span>里程碑/关键防护备注</span><input name="cumulativeNote" placeholder="如：sFLR 增生至 46.5% / 更换金属支架 SEMS"></label>',
        function (v) {
          var rec = { courseKind: v.courseKind, title: v.title.trim(), regimenText: v.regimenText || '', startDate: v.startDate || today, endDate: v.endDate || null, cumulativeNote: v.cumulativeNote || '', statusText: v.endDate ? '已完成' : '进行中', org: '自录' }
          persistRecord('treatment', rec, function (p) { p.treatments = (p.treatments || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-imaging-flr') {
      openDialog('登记 mRECIST 影像与三维 sFLR 评估',
        '<label class="fld"><span>评估日期 *</span><input name="assessedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>时间点标签 *</span><input name="timepointLabel" required placeholder="如：PVE 后 3 周 / 佩米替尼 C4"></label>' +
        '<label class="fld"><span>活性靶病灶径线 mRECIST (mm)</span><input name="viableSldMm" type="number" step="0.1"></label>' +
        '<label class="fld"><span>癌栓分级 PVTT/BDTT（0–4）</span><input name="pvttBdttGrade" type="number" min="0" max="4" value="0"></label>' +
        '<label class="fld"><span>三维 CT 残肝体积 sFLR (%)</span><input name="sflrPct" type="number" step="0.1"></label>' +
        '<label class="fld"><span>Child-Pugh 原话</span><input name="childPughVerbatim" placeholder="如：Child-Pugh A 级（5 分）"></label>' +
        '<label class="fld"><span>影像报告原话</span><input name="reportNoteVerbatim"></label>',
        function (v) {
          var rec = { assessedOn: v.assessedOn || today, timepointLabel: v.timepointLabel, viableSldMm: v.viableSldMm !== '' ? Number(v.viableSldMm) : null, pvttBdttGrade: v.pvttBdttGrade !== '' ? Number(v.pvttBdttGrade) : null, sflrPct: v.sflrPct !== '' ? Number(v.sflrPct) : null, childPughVerbatim: v.childPughVerbatim || '', reportNoteVerbatim: v.reportNoteVerbatim || '', imagingOrg: '患者自录' }
          persistRecord('imaging_flr', rec, function (p) { p.imagingFlrAssessments = (p.imagingFlrAssessments || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-biliary-stent') {
      openDialog('登记胆道支架通畅与胆酶监护',
        '<label class="fld"><span>日期 *</span><input name="loggedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>支架通畅分级（0=无支架 1=通畅 2=淤积 3=堵塞胆管炎）</span><input name="biliaryStentGrade" type="number" min="0" max="3" value="1"></label>' +
        '<label class="fld"><span>支架/引流类型</span><input name="stentTypeText" placeholder="如：双侧全覆膜金属支架 SEMS"></label>' +
        '<label class="fld"><span>ALP (U/L)</span><input name="alpUl" type="number" step="1"></label>' +
        '<label class="fld"><span>GGT (U/L)</span><input name="ggtUl" type="number" step="1"></label>' +
        '<label class="fld"><span>TBIL (μmol/L)</span><input name="tbilUmol" type="number" step="0.1"></label>' +
        '<label class="fld"><span>处置与症状备注</span><input name="managementNote"></label>',
        function (v) {
          var rec = { loggedOn: v.loggedOn || today, biliaryStentGrade: v.biliaryStentGrade !== '' ? Number(v.biliaryStentGrade) : 1, stentTypeText: v.stentTypeText || '', alpUl: v.alpUl ? Number(v.alpUl) : null, ggtUl: v.ggtUl ? Number(v.ggtUl) : null, tbilUmol: v.tbilUmol ? Number(v.tbilUmol) : null, managementNote: v.managementNote || '', org: '患者自录' }
          persistRecord('biliary_stent', rec, function (p) { p.biliaryStentLogs = [rec].concat(p.biliaryStentLogs || []) })
        })
      return
    }

    if (act === 'add-hbv-antiviral') {
      openDialog('登记 HBV-DNA 与抗病毒防线',
        '<label class="fld"><span>日期 *</span><input name="loggedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>高敏 HBV-DNA (log10 IU/mL，阴性记 1.00)</span><input name="hbvDnaLog" type="number" step="0.01" value="1.00"></label>' +
        '<label class="fld"><span>ALT (U/L)</span><input name="altUl" type="number" step="1"></label>' +
        '<label class="fld"><span>AST (U/L)</span><input name="astUl" type="number" step="1"></label>' +
        '<label class="fld"><span>抗病毒药物</span><input name="antiviralDrugText" placeholder="如：恩替卡韦 0.5 mg qd / TAF 25 mg qd"></label>' +
        '<label class="fld"><span>处置备注</span><input name="interventionNote"></label>',
        function (v) {
          var rec = { loggedOn: v.loggedOn || today, hbvDnaLog: v.hbvDnaLog !== '' ? Number(v.hbvDnaLog) : null, altUl: v.altUl ? Number(v.altUl) : null, astUl: v.astUl ? Number(v.astUl) : null, antiviralDrugText: v.antiviralDrugText || '', interventionNote: v.interventionNote || '', org: '患者自录' }
          persistRecord('hbv_antiviral', rec, function (p) { p.hbvAntiviralLogs = [rec].concat(p.hbvAntiviralLogs || []) })
        })
      return
    }

    if (act === 'add-tk-ici') {
      openDialog('登记靶免收缩压与 TSH',
        '<label class="fld"><span>日期 *</span><input name="assessedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>当前阶段/周期</span><input name="regimenCycleText" required placeholder="如：仑伐替尼+度伐利尤单抗 C3"></label>' +
        '<label class="fld"><span>清晨收缩压 SBP (mmHg)</span><input name="sbpMmhg" type="number" step="1"></label>' +
        '<label class="fld"><span>促甲状腺激素 TSH (mIU/L)</span><input name="tshMiuL" type="number" step="0.01"></label>' +
        '<label class="fld"><span>降压/优甲乐处置原话</span><input name="managementNote"></label>',
        function (v) {
          var rec = { assessedOn: v.assessedOn || today, regimenCycleText: v.regimenCycleText, sbpMmhg: v.sbpMmhg ? Number(v.sbpMmhg) : null, tshMiuL: v.tshMiuL ? Number(v.tshMiuL) : null, managementNote: v.managementNote || '', org: '患者自录' }
          persistRecord('tk_ici_safety', rec, function (p) { p.tkIciSafetyLogs = [rec].concat(p.tkIciSafetyLogs || []) })
        })
      return
    }

    if (act === 'add-fgfr-phos') {
      openDialog('登记 FGFR2 血磷与营养体能随访',
        '<label class="fld"><span>日期 *</span><input name="loggedOn" type="date" value="' + today + '" required></label>' +
        '<label class="fld"><span>空腹血磷 (mmol/L)</span><input name="serumPhosphorusMmol" type="number" step="0.01"></label>' +
        '<label class="fld"><span>清晨干体重 (kg)</span><input name="bodyWeightKg" type="number" step="0.1"></label>' +
        '<label class="fld"><span>KPS 体能评分（0–100）</span><input name="kpsScore" type="number" min="0" max="100"></label>' +
        '<label class="fld"><span>司维拉姆与眼科 OCT 备注</span><input name="sevelamerOctNote"></label>' +
        '<label class="fld"><span>营养肌少症康复备注</span><input name="nutritionRehabNote"></label>',
        function (v) {
          var rec = { loggedOn: v.loggedOn || today, serumPhosphorusMmol: v.serumPhosphorusMmol !== '' ? Number(v.serumPhosphorusMmol) : null, bodyWeightKg: v.bodyWeightKg ? Number(v.bodyWeightKg) : null, kpsScore: v.kpsScore ? Number(v.kpsScore) : null, sevelamerOctNote: v.sevelamerOctNote || '', nutritionRehabNote: v.nutritionRehabNote || '' }
          persistRecord('fgfr_phos_qol', rec, function (p) { p.fgfrPhosQolLogs = [rec].concat(p.fgfrPhosQolLogs || []) })
        })
      return
    }

    if (act === 'add-visit-prep') {
      openDialog('新增复诊待问问题',
        '<label class="fld"><span>问题内容 *</span><textarea name="content" rows="3" required placeholder="输入下次复诊想问肝胆外科/肿瘤内科医生的问题"></textarea></label>' +
        '<label class="fld"><span>关联来源</span><input name="sourceRef" placeholder="如：sFLR 复核 / 金属支架通畅 / 佩米替尼血磷"></label>',
        function (v) {
          var rec = { kind: 'question', content: v.content.trim(), sourceRef: v.sourceRef || '患者整理', addedOn: today, answeredOn: null, selectedForExport: true }
          persistRecord('visit_prep', rec, function (p) { p.visitPrep = (p.visitPrep || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-feeling') {
      openDialog('写一条私密感受（严格三出口隔离）',
        '<label class="fld"><span>主题</span><input name="topic" placeholder="如：复查增强 MRI 前的心情"></label>' +
        '<label class="fld"><span>内容 *</span><textarea name="body" rows="3" required></textarea></label>',
        function (v) {
          var rec = { kind: 'feel', notedOn: today, topic: v.topic || '私密随记', body: v.body.trim(), author: '患者', private: true }
          persistRecord('feeling', rec, function (p) { p.feelings = [rec].concat(p.feelings || []) })
        })
      return
    }

    if (act === 'add-med') {
      openDialog('登记在用药物',
        '<label class="fld"><span>药物名称 *</span><input name="name" required></label>' +
        '<label class="fld"><span>医嘱用法原话</span><input name="schedule" placeholder="如：佩米替尼 13.5 mg qd（d1–14 服药 d15–21 停药）"></label>' +
        '<label class="fld"><span>备注</span><input name="note"></label>',
        function (v) {
          var rec = { name: v.name.trim(), schedule: v.schedule || '', since: today, note: v.note || '' }
          persistRecord('med', rec, function (p) { p.meds = (p.meds || []).concat([rec]) })
        })
      return
    }

    if (act === 'add-doc') {
      openDialog('登记资料原件',
        '<label class="fld"><span>文件名称 *</span><input name="name" required placeholder="如：2026-11-27_普美显MRI与sFLR报告.pdf"></label>' +
        '<label class="fld"><span>资料类型</span><input name="docType" value="检查报告原件"></label>',
        function (v) {
          var rec = { name: v.name.trim(), docType: v.docType || '检查报告原件', docDate: today, state: '已登记' }
          persistRecord('doc', rec, function (p) { p.docs = [rec].concat(p.docs || []) })
        })
      return
    }

    if (act === 'add-hospital') {
      openDialog('登记就诊医院',
        '<label class="fld"><span>医院名称 *</span><input name="name" required></label>' +
        '<label class="fld"><span>科室</span><input name="dept" placeholder="如：肝胆外科 / 肝胆肿瘤内科 / 消化内镜中心"></label>' +
        '<label class="fld"><span>门诊/联络备忘</span><input name="contact"></label>',
        function (v) {
          var rec = { name: v.name.trim(), dept: v.dept || '', contact: v.contact || '' }
          prof.hospitals = (prof.hospitals || []).concat([rec])
          render()
          if (window.HEPBILI_LIVE_API) {
            fetch((window.HEPBILI_API_BASE || '') + '/api/hospitals', {
              method: 'POST', headers: { 'content-type': 'application/json' },
              body: JSON.stringify({ profileKey: prof.id, name: rec.name, dept: rec.dept, contact: rec.contact })
            }).catch(function () {})
          }
          showToast('已登记就诊医院')
        })
      return
    }

    if (act === 'run-local-extract') {
      var txt = ($('#local-import-text') && $('#local-import-text').value) || ''
      if (!txt.trim()) { showToast('请先粘贴报告文本'); return }
      var found = []
      var lines = txt.split(/\r?\n/)
      var curDate = today
      lines.forEach(function (line) {
        var dm = line.match(/(\d{4}-\d{2}-\d{2})/)
        if (dm) curDate = dm[1]
        metricDefs().forEach(function (d) {
          var m = line.match(new RegExp('(?:' + d.key + '|' + shortTitleOf(d).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')\\s*[:：\\s]\\s*([+-]?\\d+(?:\\.\\d+)?)', 'i'))
          if (m) found.push({ metricCode: d.key, valueNum: Number(m[1]), unitRaw: d.unit, occurredAt: curDate, sourceText: line.trim() })
        })
      })
      state.lastImportCandidates = found
      render()
      showToast(found.length ? '本机抽取 ' + found.length + ' 条候选' : '未识别出肝胆癌核心指标')
    }
  }

  function render() {
    var prof = currentProfile()
    var sel = $('#profile-select')
    if (sel) {
      sel.innerHTML = (data().profiles || []).map(function (p) {
        return '<option value="' + esc(p.id) + '"' + (p.id === prof.id ? ' selected' : '') + '>' + esc(p.name) + '</option>'
      }).join('')
    }
    var meta = $('#profile-meta')
    if (meta) meta.textContent = prof.tag || ''

    var nav = $('#nav')
    if (nav) {
      nav.innerHTML = NAV_ITEMS.map(function (item) {
        return '<button type="button" class="nav-btn' + (state.page === item.key ? ' active' : '') + '" data-nav="' + item.key + '"><span>' + esc(item.label) + '</span><small>' + esc(item.sub) + '</small></button>'
      }).join('')
    }

    var curNav = NAV_ITEMS[0]
    for (var i = 0; i < NAV_ITEMS.length; i++) if (NAV_ITEMS[i].key === state.page) curNav = NAV_ITEMS[i]
    if ($('#page-title')) $('#page-title').textContent = curNav.label
    if ($('#page-sub')) $('#page-sub').textContent = curNav.sub

    var curSub = state.sub[curNav.key] || curNav.subs[0].key
    var subtabs = $('#subtabs')
    if (subtabs) {
      subtabs.innerHTML = curNav.subs.map(function (s) {
        return '<button type="button" role="tab" class="subtab' + (curSub === s.key ? ' active' : '') + '" aria-selected="' + (curSub === s.key ? 'true' : 'false') + '" data-sub="' + s.key + '">' + esc(s.label) + '</button>'
      }).join('')
    }

    var main = $('#main')
    if (main) {
      if (state.page === 'dashboard') main.innerHTML = renderDashboard(prof, curSub)
      else if (state.page === 'metrics') main.innerHTML = renderMetrics(prof, curSub)
      else if (state.page === 'timeline') main.innerHTML = renderTimeline(prof, curSub)
      else if (state.page === 'treatment') main.innerHTML = renderTreatment(prof, curSub)
      else if (state.page === 'care') main.innerHTML = renderCare(prof, curSub)
      else if (state.page === 'trials') main.innerHTML = renderTrials(prof, curSub)
      else if (state.page === 'records') main.innerHTML = renderRecords(prof, curSub)
      else if (state.page === 'visits') main.innerHTML = renderVisits(prof, curSub)
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (ev) {
      var navBtn = ev.target.closest('[data-nav]')
      if (navBtn) { state.page = navBtn.getAttribute('data-nav'); render(); return }

      var subBtn = ev.target.closest('[data-sub]')
      if (subBtn) { state.sub[state.page] = subBtn.getAttribute('data-sub'); render(); return }

      var flipCard = ev.target.closest('[data-flip]')
      if (flipCard) {
        var k = flipCard.getAttribute('data-flip')
        state.flipped[k] = !state.flipped[k]
        flipCard.classList.toggle('flipped', state.flipped[k])
        return
      }

      var dot = ev.target.closest('[data-pin-metric]')
      if (dot) {
        var mk = dot.getAttribute('data-pin-metric'), idx = Number(dot.getAttribute('data-pin-idx'))
        var def = defOf(mk), rows = labsFor(currentProfile(), mk, state.range)
        if (def && rows[idx]) {
          state.pinnedPoint = { title: shortTitleOf(def), date: rows[idx].date, value: fmtNum(rows[idx].value, def.decimals), unit: def.unit, org: rows[idx].org }
          render()
        }
        return
      }

      var actBtn = ev.target.closest('[data-action]')
      if (actBtn) { handleAction(actBtn.getAttribute('data-action'), actBtn); return }
    })

    document.addEventListener('change', function (ev) {
      var t = ev.target
      if (t.id === 'profile-select') {
        state.profileId = t.value
        var prof = currentProfile()
        state.sel = (prof.dashKeys && prof.dashKeys.length) ? prof.dashKeys.slice() : ['SERUM_AFP', 'CA19_9', 'MRECIST_VIABLE_SLD', 'SFLR_PCT']
        state.pinnedPoint = null
        render()
      } else if (t.id === 'chart-range') {
        state.range = t.value; render()
      } else if (t.id === 'toggle-episodes') {
        state.showEpisodes = t.checked; render()
      } else if (t.hasAttribute('data-pick-metric')) {
        var k = t.getAttribute('data-pick-metric')
        var idx = state.sel.indexOf(k)
        if (t.checked && idx < 0) state.sel.push(k)
        if (!t.checked && idx >= 0) state.sel.splice(idx, 1)
        render()
      } else if (t.id === 'trial-type') { state.trialPrefs.type = t.value; render()
      } else if (t.id === 'trial-region') { state.trialPrefs.region = t.value; render()
      } else if (t.id === 'trial-subtype') { state.trialPrefs.subtype = t.value; render() }
    })

    document.addEventListener('input', function (ev) {
      if (ev.target.id === 'trial-kw') { state.trialPrefs.keyword = ev.target.value; render() }
    })

    if ($('#btn-theme')) $('#btn-theme').onclick = function () {
      state.themeIdx = (state.themeIdx + 1) % THEMES.length
      document.documentElement.setAttribute('data-theme', THEMES[state.themeIdx])
    }
    if ($('#btn-font')) $('#btn-font').onclick = function () {
      state.largeFont = !state.largeFont
      document.documentElement.classList.toggle('large-font', state.largeFont)
    }
    if ($('#btn-menu')) $('#btn-menu').onclick = function () {
      var sb = $('#sidebar'); if (sb) sb.classList.toggle('open')
    }
    if ($('#agent-toggle')) $('#agent-toggle').onclick = function () {
      var p = $('#agent-pane'); if (p) p.classList.toggle('collapsed')
    }
    if ($('#btn-agent-close')) $('#btn-agent-close').onclick = function () {
      var p = $('#agent-pane'); if (p) p.classList.add('collapsed')
    }
    if ($('#btn-agent-send')) $('#btn-agent-send').onclick = function () {
      var inp = $('#agent-input'), body = $('#agent-body')
      if (!inp || !body || !inp.value.trim()) return
      var txt = inp.value.trim()
      body.innerHTML += '<div class="agent-msg user">' + esc(txt) + '</div>' +
        '<div class="agent-msg bot">（演示模式）已收到脱敏复诊草稿；在 DSH Desktop 宿主态中，右侧将直接承接原生 AI 对话引擎。</div>'
      inp.value = ''
      body.scrollTop = body.scrollHeight
    }
    if ($('#dialog-close')) $('#dialog-close').onclick = function () { $('#dialog').close() }
    if ($('#dialog-cancel')) $('#dialog-cancel').onclick = function () { $('#dialog').close() }
  }

  window.HEPBILI_APP = {
    info: APP_INFO,
    state: state,
    render: render
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents()
    render()
  })
})()


/* ── 开发版/宿主态数据源（scripts/migrate-public.mjs 注入点；原型无此块）── */
;(function () {
  var apiBase = "__API_BASE__"
  if (location.protocol === 'file:') return
  if (window.parent !== window) {
    var dieIds = ['agent-pane', 'agent-splitter', 'agent-toggle']
    for (var i = 0; i < dieIds.length; i++) {
      var dead = document.getElementById(dieIds[i])
      if (dead && dead.parentNode) dead.parentNode.removeChild(dead)
    }
  }
  window.HEPBILI_API_BASE = apiBase
  fetch(apiBase + '/api/bootstrap').then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status)
    return r.json()
  }).then(function (b) {
    if (!b || !Array.isArray(b.profiles) || !b.profiles.length || b.TODAY == null) throw new Error('bootstrap 形状不符')
    window.HEPBILI_LIVE_API = true
    window.DEMO_DATA.TODAY = b.TODAY
    window.DEMO_DATA.profiles = b.profiles
    if (Array.isArray(b.METRIC_DEFS) && b.METRIC_DEFS.length) window.DEMO_DATA.METRIC_DEFS = b.METRIC_DEFS
    if (Array.isArray(b.METRIC_GROUPS) && b.METRIC_GROUPS.length) window.DEMO_DATA.METRIC_GROUPS = b.METRIC_GROUPS
    var app = window.HEPBILI_APP
    if (app && app.render) {
      app.state.profileId = b.profiles[0].id
      app.render()
    }
  }).catch(function (e) {
    console.warn('[hepbilipal] bootstrap 不可用，继续使用演示数据：', String((e && e.message) || e))
  })
  fetch(apiBase + '/api/trials').then(function (r) {
    return r.ok ? r.json() : null
  }).then(function (t) {
    if (t && Array.isArray(t.records) && t.records.length && window.HEPBILI_APP) {
      window.HEPBILI_APP.state.trialRecords = t.records
      if (t.total) window.HEPBILI_APP.state.trialSnapshotTotal = t.total
      if (window.HEPBILI_APP.state.page === 'trials') window.HEPBILI_APP.render()
    }
  }).catch(function () {})
})()
