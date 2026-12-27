/* 2027년 1~6월 급여 실수령액 계산 규칙.
 * 2026년 규칙과 자료는 같은 data/ 폴더에 보존하며 계산연도 설정으로 다시 활성화할 수 있습니다.
 * 국민연금 2027년 7월 이후 상·하한과 건강보험 상·하한은 공식 고시 확인 후 기간별로 추가합니다.
 */
window.PAYROLL_RULES_2027 = {
  year: 2027,
  pension: {
    employeeRate: 0.05,
    periods: [
      { from: "2027-01-01", to: "2027-06-30", min: 410000, max: 6590000 }
    ],
    incomeTruncateUnit: 1000
  },
  health: {
    totalRate: 0.0719,
    employeeRate: 0.03595,
    // 2027년 보험료 상·하한의 공식 고시 전까지 2026년 값을 임시 적용합니다.
    premiumBoundsProvisional: true,
    minTotalPremium: 20160,
    maxTotalPremium: 9183480
  },
  longTermCare: {
    ratioNumerator: 9994,
    ratioDenominator: 71900,
    incomeRate: 0.009994
  },
  employment: { employeeRate: 0.009 },
  incomeTax: {
    tableEffectiveFrom: "2027-01-01",
    childAdjustmentEffectiveFrom: "2027-01-01",
    withholdingOptions: [0.8, 1, 1.2],
    defaultWithholding: 1,
    taxTruncateUnit: 10,
    childAdjustmentTruncateUnit: 1
  },
  localIncomeTax: {
    rate: 0.10,
    truncateUnit: 10
  },
  display: { numberLocale: "ko-KR", currency: "원" }
};
