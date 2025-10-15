// 한국 질병관리청 기준 예방접종 및 건강검진 일정

export const VACCINES = [
  { id: 'v1', name: 'BCG (피내용)', age_month: 0, description: '결핵 예방', icon: '💉' },
  { id: 'v2', name: 'B형간염 1차', age_month: 0, description: 'B형간염 예방', icon: '💉' },
  { id: 'v3', name: 'B형간염 2차', age_month: 1, description: 'B형간염 예방', icon: '💉' },
  { id: 'v4', name: 'B형간염 3차', age_month: 6, description: 'B형간염 예방', icon: '💉' },
  { id: 'v5', name: 'DTaP 1차', age_month: 2, description: '디프테리아/파상풍/백일해', icon: '💉' },
  { id: 'v6', name: 'DTaP 2차', age_month: 4, description: '디프테리아/파상풍/백일해', icon: '💉' },
  { id: 'v7', name: 'DTaP 3차', age_month: 6, description: '디프테리아/파상풍/백일해', icon: '💉' },
  { id: 'v8', name: 'DTaP 4차', age_month: 15, description: '디프테리아/파상풍/백일해', icon: '💉' },
  { id: 'v9', name: 'DTaP 5차', age_month: 48, description: '디프테리아/파상풍/백일해', icon: '💉' },
  { id: 'v10', name: 'IPV 1차', age_month: 2, description: '소아마비 예방', icon: '💉' },
  { id: 'v11', name: 'IPV 2차', age_month: 4, description: '소아마비 예방', icon: '💉' },
  { id: 'v12', name: 'IPV 3차', age_month: 6, description: '소아마비 예방', icon: '💉' },
  { id: 'v13', name: 'IPV 4차', age_month: 48, description: '소아마비 예방', icon: '💉' },
  { id: 'v14', name: 'Hib 1차', age_month: 2, description: 'b형 헤모필루스 인플루엔자', icon: '💉' },
  { id: 'v15', name: 'Hib 2차', age_month: 4, description: 'b형 헤모필루스 인플루엔자', icon: '💉' },
  { id: 'v16', name: 'Hib 3차', age_month: 6, description: 'b형 헤모필루스 인플루엔자', icon: '💉' },
  { id: 'v17', name: 'Hib 4차', age_month: 12, description: 'b형 헤모필루스 인플루엔자', icon: '💉' },
  { id: 'v18', name: '폐렴구균 1차', age_month: 2, description: '폐렴구균 감염 예방', icon: '💉' },
  { id: 'v19', name: '폐렴구균 2차', age_month: 4, description: '폐렴구균 감염 예방', icon: '💉' },
  { id: 'v20', name: '폐렴구균 3차', age_month: 6, description: '폐렴구균 감염 예방', icon: '💉' },
  { id: 'v21', name: '폐렴구균 4차', age_month: 12, description: '폐렴구균 감염 예방', icon: '💉' },
  { id: 'v22', name: 'MMR 1차', age_month: 12, description: '홍역/볼거리/풍진', icon: '💉' },
  { id: 'v23', name: 'MMR 2차', age_month: 48, description: '홍역/볼거리/풍진', icon: '💉' },
  { id: 'v24', name: '수두', age_month: 12, description: '수두 예방', icon: '💉' },
  { id: 'v25', name: 'A형간염 1차', age_month: 12, description: 'A형간염 예방', icon: '💉' },
  { id: 'v26', name: 'A형간염 2차', age_month: 18, description: 'A형간염 예방', icon: '💉' },
  { id: 'v27', name: '일본뇌염 1차', age_month: 12, description: '일본뇌염 예방', icon: '💉' },
  { id: 'v28', name: '일본뇌염 2차', age_month: 13, description: '일본뇌염 예방', icon: '💉' },
  { id: 'v29', name: '일본뇌염 3차', age_month: 24, description: '일본뇌염 예방', icon: '💉' },
  { id: 'v30', name: '일본뇌염 4차', age_month: 72, description: '일본뇌염 예방', icon: '💉' },
];

export const CHECKUPS = [
  { id: 'c1', name: '1차 건강검진', age_month: 4, description: '생후 4~6개월 검진', icon: '🏥' },
  { id: 'c2', name: '2차 건강검진', age_month: 9, description: '생후 9~12개월 검진', icon: '🏥' },
  { id: 'c3', name: '3차 건강검진', age_month: 18, description: '생후 18~24개월 검진', icon: '🏥' },
  { id: 'c4', name: '4차 건강검진', age_month: 30, description: '생후 30~36개월 검진', icon: '🏥' },
  { id: 'c5', name: '5차 건강검진', age_month: 42, description: '생후 42~48개월 검진', icon: '🏥' },
  { id: 'c6', name: '6차 건강검진', age_month: 54, description: '생후 54~60개월 검진', icon: '🏥' },
  { id: 'c7', name: '7차 건강검진', age_month: 66, description: '생후 66~71개월 검진', icon: '🏥' },
];

export const SCHEDULE_DATA = {
  vaccines: VACCINES,
  checkups: CHECKUPS,
};

export default SCHEDULE_DATA;


