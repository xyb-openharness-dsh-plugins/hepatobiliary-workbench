# Schema 冻结契约（小肝胆宝 HepbiliPal · NCCN #16 肝胆癌与混合型肝胆肿瘤）

- 冻结迁移文件：`schema/0001_initial.sql`
- 全量镜像文件：`schema/schema.sql`
- SHA-256：`4e08d02dd28f12a1caae4f7f75fe20ab52354cee767a722c7708ab5499132243`
- 冻结日期：`2026-11-27`

## 不可变契约

1. `0001_initial.sql` 冻结后禁止原地修改，后续变更只能新增 `0002_*.sql` 增量迁移。
2. `schema/schema.sql` 必须与 `schema/0001_initial.sql` 保持逐字节一致。
3. 全库 25 张表严禁出现任何判读类、分期推算类、危险度推算类或入选资格类列名；WHO 5th 肝胆肿瘤病理（cHCC-CCA/pCCA/iCCA/FLHCC）、双表型 IHC、NGS 分子靶点谱（FGFR2/IDH1/BRAF/HER2/MSI-H/DNAJB1::PRKACA）、BCLC/CNLC/AJCC 8th/Bismuth-Corlette 分期及 Child-Pugh/mRECIST 结论仅原话照录。
4. 所有私密敏感表均带 `is_private` 字段（`feelings_logs` 缺省为 `1`），看板摘要 / 复诊导出 / AI 对话上下文三出口共享 `lib/privacy.mjs` 强制隔离。
