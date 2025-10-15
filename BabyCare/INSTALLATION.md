# 📦 BabyCare 설치 및 실행 가이드 (초보자용)

이 문서는 프로그래밍을 처음 접하는 분들도 쉽게 따라할 수 있도록 작성되었습니다.

## 🔧 1단계: 필수 프로그램 설치

### Node.js 설치

1. [Node.js 공식 웹사이트](https://nodejs.org/) 접속
2. **LTS 버전** 다운로드 (왼쪽 버튼, 추천 버전)
3. 설치 파일 실행하여 설치
4. 설치 확인:
   ```bash
   # 터미널(명령 프롬프트)을 열고 입력
   node --version
   # v16.0.0 이상이 나오면 성공!
   ```

### 터미널(명령 프롬프트) 여는 방법

**Windows:**
- `Windows 키 + R` → `cmd` 입력 → Enter
- 또는 시작 메뉴에서 "명령 프롬프트" 검색

**Mac:**
- `Command + Space` → "터미널" 검색 → Enter

**VS Code에서:**
- `Ctrl + ~` (백틱 키)

## 📱 2단계: 테스트 환경 준비

### 방법 1: 실제 스마트폰 사용 (권장 - 가장 쉬움)

1. **Expo Go 앱 다운로드**
   - Android: [Play Store에서 다운로드](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - iOS: [App Store에서 다운로드](https://apps.apple.com/app/expo-go/id982107779)

2. **스마트폰과 컴퓨터가 같은 Wi-Fi에 연결**

### 방법 2: Android Studio (Android 에뮬레이터)

1. [Android Studio 다운로드](https://developer.android.com/studio)
2. 설치 시 "Android Virtual Device" 옵션 체크
3. AVD Manager에서 가상 디바이스 생성

### 방법 3: Xcode (iOS 시뮬레이터 - Mac만 가능)

1. App Store에서 Xcode 설치
2. 용량이 크므로 시간이 오래 걸림 (약 10GB)

## 🚀 3단계: 프로젝트 실행

### 1. 프로젝트 폴더로 이동

```bash
# Windows 예시
cd C:\Users\사용자명\Desktop\HJY\커서실습\BabyCare

# Mac/Linux 예시
cd ~/Desktop/BabyCare
```

### 2. 패키지 설치 (처음 한 번만)

```bash
npm install
```

⏰ **예상 시간**: 3-5분 (인터넷 속도에 따라 다름)

❓ **오류가 나면**:
```bash
# node_modules 폴더 삭제 후 재시도
npm cache clean --force
npm install
```

### 3. 앱 실행

```bash
npm start
```

또는

```bash
npx expo start
```

✅ **성공 화면**:
```
 Metro waiting on exp://192.168.x.x:8081
 › Press a │ open Android
 › Press i │ open iOS simulator
 › Press w │ open web

 › Press r │ reload app
 › Press m │ toggle menu
 › Press ? │ show all commands
```

### 4. 실제 기기에서 테스트

1. 터미널에 QR 코드가 표시됨
2. **Android**: Expo Go 앱 열기 → "Scan QR Code" → QR 코드 스캔
3. **iOS**: 카메라 앱으로 QR 코드 스캔 → "Open with Expo Go"

### 5. 에뮬레이터에서 테스트

- **Android**: 터미널에서 `a` 키 입력
- **iOS** (Mac): 터미널에서 `i` 키 입력

## 🎯 4단계: 앱 테스트

### 첫 실행 시 확인사항

1. ✅ 온보딩 화면이 나타나는가?
2. ✅ 자녀 이름과 생년월일 입력 가능한가?
3. ✅ "등록하기" 버튼이 작동하는가?
4. ✅ 홈 화면에 자녀 카드가 표시되는가?
5. ✅ "이번 주 예정" 섹션에 일정이 보이는가?
6. ✅ 달력 탭에서 달력이 보이는가?
7. ✅ 설정 탭에서 알림 토글이 작동하는가?

## 🐛 문제 해결

### 문제 1: "Command not found: npm"

**해결책**: Node.js가 제대로 설치되지 않음
- Node.js 재설치
- 터미널 재시작

### 문제 2: "Unable to resolve module"

**해결책**: 캐시 문제
```bash
npx expo start -c
```

### 문제 3: QR 코드 스캔이 안 됨

**해결책**: 
- 스마트폰과 컴퓨터가 같은 Wi-Fi에 연결되어 있는지 확인
- 방화벽 설정 확인
- 터미널에서 `npx expo start --tunnel` 시도

### 문제 4: "Port 8081 already in use"

**해결책**: 다른 앱이 포트 사용 중
```bash
# Windows
netstat -ano | findstr :8081
taskkill /PID [프로세스ID] /F

# Mac/Linux
lsof -ti:8081 | xargs kill -9
```

### 문제 5: 느린 설치 속도

**해결책**: npm 레지스트리 변경
```bash
npm config set registry https://registry.npmjs.org/
```

## 📂 프로젝트 파일 구조

```
BabyCare/
├── 📄 App.js              ← 앱 시작점 (여기부터 실행)
├── 📄 package.json        ← 필요한 패키지 목록
├── 📄 app.json            ← 앱 설정 (이름, 아이콘 등)
├── 📁 src/                ← 소스 코드 폴더
│   ├── 📁 screens/        ← 화면들
│   ├── 📁 components/     ← 재사용 컴포넌트
│   ├── 📁 context/        ← 상태 관리
│   ├── 📁 utils/          ← 유틸 함수
│   ├── 📁 data/           ← 백신/검진 데이터
│   └── 📁 constants/      ← 상수 (색상 등)
├── 📁 assets/             ← 이미지, 아이콘
└── 📁 node_modules/       ← 설치된 패키지 (자동 생성)
```

## 🔄 코드 수정 시 자동 새로고침

- 코드를 수정하고 저장하면 **자동으로 앱이 새로고침**됩니다
- 수동 새로고침: 터미널에서 `r` 키 입력

## 💡 유용한 명령어

```bash
# 앱 시작
npm start

# 캐시 삭제 후 시작
npx expo start -c

# Android 직접 실행
npm run android

# iOS 직접 실행 (Mac만)
npm run ios

# 의존성 재설치
rm -rf node_modules
npm install

# 특정 디바이스로 열기
npx expo start --android
npx expo start --ios
```

## 📞 도움이 필요하면

1. **공식 문서**
   - [Expo 문서](https://docs.expo.dev/)
   - [React Native 문서](https://reactnative.dev/)

2. **커뮤니티**
   - [Stack Overflow](https://stackoverflow.com/questions/tagged/expo)
   - [Expo Forums](https://forums.expo.dev/)

3. **YouTube 튜토리얼**
   - "React Native 시작하기"
   - "Expo 앱 만들기"

## ✅ 체크리스트

설치 완료 체크리스트:

- [ ] Node.js 설치 완료 (`node --version` 확인)
- [ ] Expo Go 앱 설치 (스마트폰)
- [ ] 프로젝트 폴더로 이동 완료
- [ ] `npm install` 실행 완료
- [ ] `npm start` 실행 완료
- [ ] QR 코드 스캔 성공
- [ ] 앱이 스마트폰에 표시됨
- [ ] 온보딩 화면 확인
- [ ] 자녀 등록 테스트 완료
- [ ] 홈/달력/설정 화면 작동 확인

---

🎉 **축하합니다! 이제 앱 개발을 시작할 수 있습니다!**

