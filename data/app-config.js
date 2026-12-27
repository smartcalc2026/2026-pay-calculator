/* 운영 기능 설정
 * features.enableAdvancedInsuranceInput: boolean false(기본값)=고급 직접입력 OFF, true=ON.
 * 허용값은 불리언만 사용합니다. 문자열 "true"/"false"는 사용하지 마세요.
 * true로 바꾸면 보험료 기준금액 직접입력 UI가 나타납니다. 일반 사용자는 이 파일을 바꿀 수 없습니다.
 * SEO/표시 설정은 법정 요율과 분리하며, 설정 변경은 화면 기능에만 영향을 줍니다.
 */
window.APP_CONFIG = {
  calculationYear: 2026,
  features: {
    enableAdvancedInsuranceInput: false // 기본값 false. true일 때만 직접입력 기능 활성화
  },
  display: {
    showInsuranceModeLabels: true, // true/false. 보험료 산정 방식 안내 표시 여부
    fixedWithholdingNotice: "원천징수 비율은 100% 기준으로 계산합니다. 회사 적용 원천징수 비율(80%·100%·120%)에 따라 실제 급여명세서와 차이가 날 수 있습니다.",
    // 공개 안내 문구 수정 방법: text를 고치고, 숨길 줄은 visible을 false로 설정합니다.
    // 섹션 전체를 숨기려면 해당 sections 항목의 visible을 false로 설정합니다.
    publicGuidance: {
      visible: true,
      title: "계산 기준 및 참고사항",
      sections: [
        {
          visible: true,
          title: "계산 기준",
          items: [
            { visible: true, text: "2026년 기준이며, 기준 변경 시 공식 자료를 반영해 업데이트됩니다." },
            { visible: true, text: "근로소득 간이세액표를 적용하며, 8~20세 자녀 공제는 2026년 3월부터 반영합니다." },
            { visible: true, id: "withholding-notice", text: "원천징수 비율은 100% 기준으로 계산합니다. 회사 적용 원천징수 비율(80%·100%·120%)에 따라 실제 급여명세서와 차이가 날 수 있습니다." },
            { visible: true, id: "salary-mode-notice", text: "연봉은 퇴직금 별도 기준으로 12개월 균등 지급한다고 가정하며, 1원 미만은 버립니다. 실제 급여는 회사의 신고 보수월액·정산·상여금·성과급 등 지급 조건에 따라 계산 결과와 다를 수 있습니다." }
          ]
        },
        {
          visible: true,
          title: "이용 시 참고사항",
          items: [
            { visible: true, text: "비과세액은 월 비과세 금액의 합계로 입력합니다. 비과세 항목별 보험료 산정 방식은 다를 수 있습니다." },
            { visible: true, text: "급여 정보는 브라우저에서만 계산하며 서버로 전송하거나 저장하지 않습니다." }
          ]
        },
        {
          visible: true,
          title: "공식 출처 및 마지막 확인일",
          items: [
            { visible: true, text: "국민연금공단", url: "https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0097M0.do" },
            { visible: true, text: "국민건강보험공단", url: "https://edi.nhis.or.kr/portal/images/popup/20251204_pop01longdesc.html" },
            { visible: true, text: "고용노동부", url: "https://moel.go.kr/info/astmgmt/employ/employList.do" },
            { visible: true, text: "국세청 근로소득 간이세액표", url: "https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7862&mi=6426" },
            { visible: true, text: "국가법령정보센터", url: "https://www.law.go.kr/" },
            { visible: true, text: "마지막 확인일: 2026년 12월 6일" }
          ]
        }
      ]
    }
  }
};
