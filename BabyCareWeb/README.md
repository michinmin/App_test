# 👶 BabyCare MVP (웹 지원)

영유아 예방접종 및 건강검진 일정 관리 앱 - **웹과 모바일 모두 지원!**

## 🎉 주요 특징

- ✅ **웹 브라우저에서 실행 가능** (`w` 키로 즉시 실행!)
- ✅ 모바일 앱으로도 실행 가능 (QR 코드 스캔)
- ✅ 이미지 파일 없이 작동 (텍스트 기반 아이콘)
- ✅ 자녀 최대 2명 등록
- ✅ 예방접종 30개 + 건강검진 7개 일정
- ✅ 로컬 저장 (AsyncStorage)
- ✅ 일정 완료 체크
- ✅ 알림 기능 (모바일만)

## 🚀 빠른 시작

### 1. 패키지 설치

```bash
cd BabyCareWeb
npm install
```

### 2. 앱 실행

```bash
npm start
```

### 3. 실행 방법 선택

#### 방법 A: 웹 브라우저 (가장 쉬움!) ⭐

터미널에서 **`w`** 키를 누르면 자동으로 브라우저가 열립니다!

```
http://localhost:19006
```

#### 방법 B: 모바일 (Expo Go)

1. Expo Go 앱 다운로드
   - [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS](https://apps.apple.com/app/expo-go/id982107779)
2. QR 코드 스캔
3. 앱 실행!

## 📱 기능 소개

### 자녀 등록
- 이름과 생년월일 입력 (YYYY-MM-DD 형식)
- 자동으로 모든 일정 생성
- 최대 2명까지 등록 가능

### 일정 관리
- 예방접종: BCG, B형간염, DTaP, IPV, Hib, 폐렴구균, MMR, 수두, A형간염, 일본뇌염
- 건강검진: 1차~7차 (생후 4개월~71개월)
- 일정 완료 체크
- 이번 주 예정 일정 강조

### 달력
- 모든 일정을 날짜별로 확인
- 완료/예정 상태 표시
- 날짜 클릭 시 상세 일정 보기

### 설정
- 알림 On/Off (모바일만)
- 데이터 초기화
- 앱 정보

## 🎨 디자인

따뜻한 파스텔톤 컬러:
- Primary: #CF8E4A (따뜻한 오렌지)
- Secondary: #455F9E (부드러운 블루)
- Beige: #E1C59D
- Brown: #80543E
- Navy: #2C3562

## 💾 기술 스택

- React Native (Expo SDK 49)
- React Navigation 6
- AsyncStorage (로컬 저장)
- date-fns (날짜 처리)
- expo-notifications (모바일 알림)
- react-native-web (웹 지원)

## 📂 프로젝트 구조

```
BabyCareWeb/
├── App.js                    # 앱 진입점
├── src/
│   ├── screens/              # 화면
│   │   ├── OnboardingScreen.js
│   │   ├── HomeScreen.js
│   │   ├── CalendarScreen.js
│   │   └── SettingsScreen.js
│   ├── components/           # 컴포넌트
│   │   ├── ChildCard.js
│   │   ├── ScheduleItem.js
│   │   └── SimpleCalendar.js
│   ├── context/              # 상태관리
│   │   └── AppContext.js
│   ├── utils/                # 유틸
│   │   ├── dateCalculator.js
│   │   └── storage.js
│   ├── data/                 # 데이터
│   │   └── scheduleData.js
│   └── constants/            # 상수
│       └── colors.js
├── package.json
├── app.json
└── babel.config.js
```

## 🌐 웹 vs 모바일 차이점

### 웹 브라우저
- ✅ UI/UX 완전 작동
- ✅ 데이터 저장 (LocalStorage 사용)
- ✅ 일정 관리
- ❌ 알림 기능 없음
- ❌ 네이티브 DatePicker 없음 (텍스트 입력)

### 모바일 앱
- ✅ 모든 기능 작동
- ✅ 알림 기능 (하루 전/당일)
- ✅ 네이티브 UI

## 🐛 문제 해결

### 의존성 오류
```bash
npm install --legacy-peer-deps
```

### 캐시 삭제
```bash
npx expo start -c
```

### 웹 실행 안 됨
```bash
npm run web
```

## 📝 사용 예시

### 1. 자녀 등록
```
이름: 김아기
생년월일: 2024-01-15
```

### 2. 자동 생성된 일정 확인
- BCG: 2024-01-15 (출생 당일)
- B형간염 1차: 2024-01-15
- DTaP 1차: 2024-03-15 (생후 2개월)
- ...

### 3. 일정 완료 체크
일정 항목을 클릭하면 완료/미완료 토글

### 4. 이번 주 예정 확인
홈 화면에서 자동으로 표시

## 🎯 MVP 범위

### 포함된 기능
- ✅ 자녀 등록/삭제
- ✅ 일정 자동 생성
- ✅ 완료 체크
- ✅ 로컬 저장
- ✅ 달력 뷰
- ✅ 알림 (모바일)

### 제외된 기능
- ❌ 로그인/회원가입
- ❌ 클라우드 동기화
- ❌ 통계/리포트
- ❌ 병원 검색
- ❌ 사진 첨부

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 등록해주세요.

---

Made with ❤️ for parents and babies

🎉 **지금 바로 `npm start` 후 `w` 키를 눌러 웹에서 실행해보세요!**


