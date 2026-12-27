# 2027 calculator data

This folder is versioned with the `/salary-2027/` calculator. It includes the 2026 tax table and payroll rules to preserve the 2026 calculation path, plus 2027 rules for the 2027 default.

- `app-config.js`: `calculationYear` selects the calculation basis. Keep it at 2027 for normal operation; use 2026 only when restoring the 2026 basis.
- `tax-table-manifest.js`: date ranges select the applicable tax table and payroll rules. Preserve historical entries and avoid overlapping periods.
- `payroll-rules-2027.js`: 2027 rates. The pension cap is registered through June 2027. Health premium bounds are explicitly provisional pending the 2027 notice.
- `income-tax-2026.js`: the current official table reused for 2027 until a replacement table's effective date is confirmed.

Refresh these notes and the public guidance when an official table or premium bound changes.
