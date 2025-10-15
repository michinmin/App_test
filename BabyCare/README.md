# 👶 BabyCare MVP

영유아 예방접종 및 건강검진 일정 관리 앱

## 📱 프로젝트 소개

BabyCare는 부모님들이 자녀의 예방접종과 건강검진 일정을 쉽게 관리할 수 있도록 돕는 React Native/Expo 기반 모바일 앱입니다.

### 주요 기능

- ✅ 자녀 등록 (최대 2명)
- 📅 예방접종 및 건강검진 일정 자동 생성
- ✔️ 일정 완료 체크 기능
- 🔔 하루 전 & 당일 알림
- 📆 달력 뷰로 일정 확인
- 💾 로컬 데이터 저장 (AsyncStorage)

## 🚀 시작하기

### 필수 요구사항

시작하기 전에 다음 프로그램들이 설치되어 있어야 합니다:

- Node.js (v16 이상) - [다운로드](https://nodejs.org/)
- npm 또는 yarn
- Expo CLI (선택사항, 자동 설치됨)

### 설치 방법

1. **프로젝트 폴더로 이동**
   ```bash
   cd BabyCare
   ```

2. **의존성 패키지 설치**
   ```bash
   npm install
   ```
   또는
   ```bash
   yarn install
   ```

3. **앱 실행**
   ```bash
   npm start
   ```
   또는
   ```bash
   npx expo start
   ```

### 실행 옵션

#### Android에서 실행
```bash
npm run android
```
또는 터미널에서 `a` 키 입력

#### iOS에서 실행 (Mac만 가능)
```bash
npm run ios
```
또는 터미널에서 `i` 키 입력

#### 실제 기기에서 테스트
1. Expo Go 앱 다운로드
   - [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS](https://apps.apple.com/app/expo-go/id982107779)
2. QR 코드 스캔

## 📂 프로젝트 구조

```
BabyCare/
├── App.js                          # 앱 진입점
├── app.json                        # Expo 설정
├── package.json                    # 의존성 관리
├── src/
│   ├── screens/                    # 화면
│   │   ├── OnboardingScreen.js     # 온보딩/자녀 등록
│   │   ├── HomeScreen.js           # 홈 화면
│   │   ├── CalendarScreen.js       # 달력 화면
│   │   └── SettingsScreen.js       # 설정 화면
│   ├── components/                 # 재사용 컴포넌트
│   │   ├── ChildCard.js            # 자녀 카드
│   │   ├── ScheduleItem.js         # 일정 항목
│   │   └── CalendarView.js         # 달력 뷰
│   ├── context/                    # 상태 관리
│   │   └── AppContext.js           # 전역 Context
│   ├── utils/                      # 유틸리티
│   │   ├── dateCalculator.js       # 날짜 계산
│   │   └── storage.js              # AsyncStorage 래퍼
│   ├── data/                       # 데이터
│   │   └── scheduleData.js         # 백신/검진 데이터
│   └── constants/                  # 상수
│       └── colors.js               # 컬러 팔레트
└── assets/                         # 이미지/아이콘
```

## 🎨 기술 스택

- **Framework**: React Native (Expo)
- **Navigation**: React Navigation 6
- **State Management**: React Context API
- **Storage**: AsyncStorage
- **Notifications**: Expo Notifications
- **Calendar**: react-native-calendars
- **Date Utils**: date-fns
- **UUID**: react-native-uuid

## 📋 주요 패키지

```json
{
  "expo": "~49.0.0",
  "react": "18.2.0",
  "react-native": "0.72.6",
  "@react-navigation/native": "^6.1.9",
  "@react-navigation/bottom-tabs": "^6.5.11",
  "@react-navigation/stack": "^6.3.20",
  "@react-native-async-storage/async-storage": "1.18.2",
  "expo-notifications": "~0.20.1",
  "react-native-calendars": "^1.1303.0",
  "date-fns": "^2.30.0",
  "react-native-uuid": "^2.0.1"
}
```

## 💉 데이터 기준

- **예방접종**: 한국 질병관리청 표준 예방접종 일정 (34개)
- **건강검진**: 영유아 건강검진 일정 (7차까지)

## 🔧 주요 설정

### 알림 설정

- 예정일 하루 전: 오전 9시
- 예정일 당일: 오전 9시

### 데이터 저장

모든 데이터는 기기 로컬에 저장됩니다 (AsyncStorage):
- 자녀 정보
- 일정 데이터
- 알림 설정

## ⚠️ 주의사항

1. **알림 권한**: 앱 설치 후 알림 권한을 허용해야 일정 알림을 받을 수 있습니다.
2. **백그라운드 알림**: iOS에서는 백그라운드 알림 제한이 있을 수 있습니다.
3. **데이터 백업**: 로컬 저장 방식이므로 앱 삭제 시 데이터가 함께 삭제됩니다.
4. **최대 자녀 수**: MVP 버전은 최대 2명까지 등록 가능합니다.

## 🐛 문제 해결

### 1. "Metro bundler 오류"
```bash
# 캐시 삭제 후 재시작
npx expo start -c
```

### 2. "Module not found"
```bash
# node_modules 재설치
rm -rf node_modules
npm install
```

### 3. "Android 빌드 실패"
```bash
# Gradle 캐시 삭제 (Android)
cd android
./gradlew clean
cd ..
npm run android
```

### 4. "iOS 빌드 실패" (Mac)
```bash
# Pods 재설치
cd ios
pod install
cd ..
npm run ios
```

## 📱 테스트 기기

- Android 5.0 이상
- iOS 12.0 이상

## 🎯 향후 개발 계획

- [ ] 클라우드 백업 기능
- [ ] 가족 구성원 간 데이터 공유
- [ ] 병원 검색 및 예약 연동
- [ ] 접종 기록 사진 첨부
- [ ] 통계 및 리포트 기능
- [ ] 다국어 지원

## 📄 라이선스

This project is for MVP demonstration purposes.

## 👥 기여

피드백 및 이슈 제보는 언제든 환영합니다!

## 📞 문의

프로젝트 관련 문의사항이 있으시면 이슈를 등록해주세요.

---

Made with ❤️ for parents and babies

