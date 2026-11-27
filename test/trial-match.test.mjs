import test from 'node:test'
import assert from 'node:assert/strict'
import '../public/trial-match.js'

const TM = globalThis.TRIAL_MATCH

test('临床试验粗筛纯函数（globalThis.TRIAL_MATCH）：肝胆癌正常匹配 + 健康人群/预防性乙肝疫苗硬性排除（pct: 0）', () => {
  assert.ok(TM && typeof TM.score === 'function' && typeof TM.items === 'function')

  const hepbiliTrial = {
    title: 'Phase II Study of GEMOX Combined With Anlotinib and Sintilimab in Advanced Combined Hepatocellular-Cholangiocarcinoma (cHCC-CCA)',
    conditions: ['Combined Hepatocellular-Cholangiocarcinoma (cHCC-CCA)', 'Mixed Hepatocellular and Intrahepatic Cholangiocarcinoma'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
    healthyVolunteers: false,
    isHepbiliSpecific: true,
  }
  const sc1 = TM.score(hepbiliTrial, { type: 'interventional', region: 'china', subtype: 'hepbili_chcc_cca_conversion' })
  assert.ok(sc1.pct >= 75)
  assert.equal(sc1.tier, '字段都对得上')

  /* 兼容 score(items(facts, prefs)) 调用方式 */
  const sc1b = TM.score(TM.items(hepbiliTrial, { type: 'interventional', region: 'china', subtype: 'hepbili_chcc_cca_conversion' }))
  assert.equal(sc1b.pct, sc1.pct)
  assert.equal(sc1b.tier, '字段都对得上')

  const healthyTrial = {
    title: 'Phase 1 Safety and Immunogenicity Study of Prophylactic Hepatitis B Vaccine in Healthy Volunteers',
    conditions: ['Healthy Volunteers', 'Hepatitis B Prevention'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
    hasChinaSite: true,
    healthyVolunteers: true,
  }
  const sc2 = TM.score(healthyTrial, { type: 'interventional', region: 'china', subtype: 'all' })
  assert.equal(sc2.pct, 0)
  assert.equal(sc2.tier, '硬性条件不满足')

  const nonHepbili = {
    title: 'Study of Drug X in Gastric Adenocarcinoma Patients',
    conditions: ['Gastric Cancer'],
    rawStudyType: 'INTERVENTIONAL',
    overallStatus: 'RECRUITING',
  }
  const sc3 = TM.score(nonHepbili, { type: 'all', region: 'all', subtype: 'all' })
  assert.equal(sc3.pct, 0)
  assert.equal(sc3.tier, '硬性条件不满足')
})
