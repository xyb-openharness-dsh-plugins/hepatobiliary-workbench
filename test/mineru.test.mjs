import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Workbench } from '../dsh/workbench.js'
import { parseLocalText, extractObservationCandidates } from '../dsh/mineru.js'

test('MinerU 本机解析抽取肝胆癌指标候选并核对入库与去重', () => {
  const sample = '2026-11-27\nAFP: 4.6 ng/mL\nCA19-9: 54.0 U/mL\n残肝体积: 46.5 %\n空腹血磷: 1.42 mmol/L'
  const parsed = parseLocalText(sample)
  assert.ok(parsed.length >= 4)
  const cands = extractObservationCandidates(sample)
  assert.ok(cands.some((c) => c.payload.metricCode === 'SERUM_AFP' && c.payload.valueNum === 4.6))
  assert.ok(cands.some((c) => c.payload.metricCode === 'SERUM_PHOSPHORUS' && c.payload.valueNum === 1.42))

  const dir = mkdtempSync(join(tmpdir(), 'hepbili-mineru-'))
  const wb = new Workbench({ root: dir })
  try {
    wb.open()
    const imp = wb.mineruImport({ profileKey: 'profile-a', files: [{ name: 'lab.txt', size: 120 }] })
    assert.equal(imp.ok, true)
    const ext = wb.mineruExtractLocal({ batchRowId: imp.batchRowId, name: 'lab.txt', text: sample })
    assert.ok(ext.candidates.length >= 4)
    const ids = ext.candidates.map((c) => c.candidateId)
    const ver = wb.mineruVerify({ profileKey: 'profile-a', acceptIds: ids })
    assert.equal(ver.ok, true)
    assert.ok(ver.accepted.length >= 4)
  } finally {
    wb.close()
    rmSync(dir, { recursive: true, force: true })
  }
})
