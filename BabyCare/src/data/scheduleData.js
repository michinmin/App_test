// 한국 질병관리청 기준 예방접종 및 건강검진 일정 데이터
// age_month: 생후 개월 수

export const VACCINES = [
  // BCG (결핵)
  { 
    id: 'v1', 
    name: 'BCG (피내용)', 
    age_month: 0, 
    description: '결핵 예방',
    icon: '💉',
    period: '생후 1개월 이내'
  },
  
  // B형간염
  { 
    id: 'v2', 
    name: 'B형간염 1차', 
    age_month: 0, 
    description: 'B형간염 예방',
    icon: '💉',
    period: '출생 직후'
  },
  { 
    id: 'v3', 
    name: 'B형간염 2차', 
    age_month: 1, 
    description: 'B형간염 예방',
    icon: '💉',
    period: '생후 1개월'
  },
  { 
    id: 'v4', 
    name: 'B형간염 3차', 
    age_month: 6, 
    description: 'B형간염 예방',
    icon: '💉',
    period: '생후 6개월'
  },
  
  // DTaP (디프테리아, 파상풍, 백일해)
  { 
    id: 'v5', 
    name: 'DTaP 1차', 
    age_month: 2, 
    description: '디프테리아/파상풍/백일해 예방',
    icon: '💉',
    period: '생후 2개월'
  },
  { 
    id: 'v6', 
    name: 'DTaP 2차', 
    age_month: 4, 
    description: '디프테리아/파상풍/백일해 예방',
    icon: '💉',
    period: '생후 4개월'
  },
  { 
    id: 'v7', 
    name: 'DTaP 3차', 
    age_month: 6, 
    description: '디프테리아/파상풍/백일해 예방',
    icon: '💉',
    period: '생후 6개월'
  },
  { 
    id: 'v8', 
    name: 'DTaP 4차', 
    age_month: 15, 
    description: '디프테리아/파상풍/백일해 예방',
    icon: '💉',
    period: '생후 15~18개월'
  },
  { 
    id: 'v9', 
    name: 'DTaP 5차', 
    age_month: 48, 
    description: '디프테리아/파상풍/백일해 예방',
    icon: '💉',
    period: '만 4~6세'
  },
  
  // IPV (소아마비)
  { 
    id: 'v10', 
    name: 'IPV 1차', 
    age_month: 2, 
    description: '소아마비 예방',
    icon: '💉',
    period: '생후 2개월'
  },
  { 
    id: 'v11', 
    name: 'IPV 2차', 
    age_month: 4, 
    description: '소아마비 예방',
    icon: '💉',
    period: '생후 4개월'
  },
  { 
    id: 'v12', 
    name: 'IPV 3차', 
    age_month: 6, 
    description: '소아마비 예방',
    icon: '💉',
    period: '생후 6개월'
  },
  { 
    id: 'v13', 
    name: 'IPV 4차', 
    age_month: 48, 
    description: '소아마비 예방',
    icon: '💉',
    period: '만 4~6세'
  },
  
  // Hib (b형 헤모필루스 인플루엔자)
  { 
    id: 'v14', 
    name: 'Hib 1차', 
    age_month: 2, 
    description: 'b형 헤모필루스 인플루엔자 예방',
    icon: '💉',
    period: '생후 2개월'
  },
  { 
    id: 'v15', 
    name: 'Hib 2차', 
    age_month: 4, 
    description: 'b형 헤모필루스 인플루엔자 예방',
    icon: '💉',
    period: '생후 4개월'
  },
  { 
    id: 'v16', 
    name: 'Hib 3차', 
    age_month: 6, 
    description: 'b형 헤모필루스 인플루엔자 예방',
    icon: '💉',
    period: '생후 6개월'
  },
  { 
    id: 'v17', 
    name: 'Hib 4차', 
    age_month: 12, 
    description: 'b형 헤모필루스 인플루엔자 예방',
    icon: '💉',
    period: '생후 12~15개월'
  },
  
  // 폐렴구균
  { 
    id: 'v18', 
    name: '폐렴구균 1차', 
    age_month: 2, 
    description: '폐렴구균 감염 예방',
    icon: '💉',
    period: '생후 2개월'
  },
  { 
    id: 'v19', 
    name: '폐렴구균 2차', 
    age_month: 4, 
    description: '폐렴구균 감염 예방',
    icon: '💉',
    period: '생후 4개월'
  },
  { 
    id: 'v20', 
    name: '폐렴구균 3차', 
    age_month: 6, 
    description: '폐렴구균 감염 예방',
    icon: '💉',
    period: '생후 6개월'
  },
  { 
    id: 'v21', 
    name: '폐렴구균 4차', 
    age_month: 12, 
    description: '폐렴구균 감염 예방',
    icon: '💉',
    period: '생후 12~15개월'
  },
  
  // 로타바이러스 (경구용)
  { 
    id: 'v22', 
    name: '로타바이러스 1차', 
    age_month: 2, 
    description: '로타바이러스 감염 예방',
    icon: '💊',
    period: '생후 2개월'
  },
  { 
    id: 'v23', 
    name: '로타바이러스 2차', 
    age_month: 4, 
    description: '로타바이러스 감염 예방',
    icon: '💊',
    period: '생후 4개월'
  },
  { 
    id: 'v24', 
    name: '로타바이러스 3차', 
    age_month: 6, 
    description: '로타바이러스 감염 예방',
    icon: '💊',
    period: '생후 6개월'
  },
  
  // MMR (홍역, 볼거리, 풍진)
  { 
    id: 'v25', 
    name: 'MMR 1차', 
    age_month: 12, 
    description: '홍역/볼거리/풍진 예방',
    icon: '💉',
    period: '생후 12~15개월'
  },
  { 
    id: 'v26', 
    name: 'MMR 2차', 
    age_month: 48, 
    description: '홍역/볼거리/풍진 예방',
    icon: '💉',
    period: '만 4~6세'
  },
  
  // 수두
  { 
    id: 'v27', 
    name: '수두', 
    age_month: 12, 
    description: '수두 예방',
    icon: '💉',
    period: '생후 12~15개월'
  },
  
  // A형간염
  { 
    id: 'v28', 
    name: 'A형간염 1차', 
    age_month: 12, 
    description: 'A형간염 예방',
    icon: '💉',
    period: '생후 12~23개월'
  },
  { 
    id: 'v29', 
    name: 'A형간염 2차', 
    age_month: 18, 
    description: 'A형간염 예방',
    icon: '💉',
    period: '1차 접종 후 6개월'
  },
  
  // 일본뇌염
  { 
    id: 'v30', 
    name: '일본뇌염 1차', 
    age_month: 12, 
    description: '일본뇌염 예방',
    icon: '💉',
    period: '생후 12~23개월'
  },
  { 
    id: 'v31', 
    name: '일본뇌염 2차', 
    age_month: 13, 
    description: '일본뇌염 예방',
    icon: '💉',
    period: '1차 접종 후 1개월'
  },
  { 
    id: 'v32', 
    name: '일본뇌염 3차', 
    age_month: 24, 
    description: '일본뇌염 예방',
    icon: '💉',
    period: '2차 접종 후 12개월'
  },
  { 
    id: 'v33', 
    name: '일본뇌염 4차', 
    age_month: 72, 
    description: '일본뇌염 예방',
    icon: '💉',
    period: '만 6세'
  },
  { 
    id: 'v34', 
    name: '일본뇌염 5차', 
    age_month: 144, 
    description: '일본뇌염 예방',
    icon: '💉',
    period: '만 12세'
  },
];

export const CHECKUPS = [
  { 
    id: 'c1', 
    name: '1차 건강검진', 
    age_month: 4, 
    description: '생후 4~6개월 영유아 건강검진',
    icon: '🏥',
    period: '생후 4~6개월'
  },
  { 
    id: 'c2', 
    name: '2차 건강검진', 
    age_month: 9, 
    description: '생후 9~12개월 영유아 건강검진',
    icon: '🏥',
    period: '생후 9~12개월'
  },
  { 
    id: 'c3', 
    name: '3차 건강검진', 
    age_month: 18, 
    description: '생후 18~24개월 영유아 건강검진',
    icon: '🏥',
    period: '생후 18~24개월'
  },
  { 
    id: 'c4', 
    name: '4차 건강검진', 
    age_month: 30, 
    description: '생후 30~36개월 영유아 건강검진',
    icon: '🏥',
    period: '생후 30~36개월'
  },
  { 
    id: 'c5', 
    name: '5차 건강검진', 
    age_month: 42, 
    description: '생후 42~48개월 영유아 건강검진',
    icon: '🏥',
    period: '생후 42~48개월'
  },
  { 
    id: 'c6', 
    name: '6차 건강검진', 
    age_month: 54, 
    description: '생후 54~60개월 영유아 건강검진',
    icon: '🏥',
    period: '생후 54~60개월'
  },
  { 
    id: 'c7', 
    name: '7차 건강검진', 
    age_month: 66, 
    description: '생후 66~71개월 영유아 건강검진',
    icon: '🏥',
    period: '생후 66~71개월'
  },
];

// 전체 일정 내보내기
export const SCHEDULE_DATA = {
  vaccines: VACCINES,
  checkups: CHECKUPS,
};

export default SCHEDULE_DATA;

