import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite 演示播种、建档、新增肝胆癌记录与删档闭环', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.skipped, false)
    assert.equal(seeded.profiles, 2)

    const boot = readBootstrap(db)
    assert.equal(boot.METRIC_GROUPS.length, 9)
    assert.ok(boot.METRIC_DEFS.length >= 26)
    assert.equal(boot.profiles[0].id, 'profile-a')
    assert.ok(boot.profiles[0].pathology.whoSubtypeText.includes('cHCC-CCA'))

    const created = createSubject(db, { name: '陈建华', ageYears: 55, tag: 'cHCC-CCA', anatomicalSite: '右肝前叶', ihcBiphenotypicText: 'HepPar-1+ CK7+ CK19+' })
    assert.equal(created.ok, true)

    const r1 = addRecord(db, { kind: 'lab', profileKey: created.profileKey, payload: { metricKey: 'SERUM_AFP', value: 18.5, unit: 'ng/mL' } })
    assert.equal(r1.ok, true)
    const r2 = addRecord(db, { kind: 'treatment', profileKey: created.profileKey, payload: { courseKind: 'surgery_hepatectomy_pve_alpps', title: '右半肝切除术', startDate: '2026-11-20' } })
    assert.equal(r2.ok, true)
    const r3 = addRecord(db, { kind: 'fgfr_phos_qol', profileKey: created.profileKey, payload: { serumPhosphorusMmol: 1.42, bodyWeightKg: 65.0, kpsScore: 90 } })
    assert.equal(r3.ok, true)
    const r4 = saveHospital(db, { profileKey: created.profileKey, name: '肝胆肿瘤中心', dept: '肝胆外科' })
    assert.equal(r4.ok, true)

    const del = deleteSubject(db, created.profileKey)
    assert.equal(del.ok, true)
  } finally {
    closeStore(db)
  }
})
