# ⚡ 빠른 시작 가이드

## 🚀 3분 안에 앱 실행하기

### 1️⃣ 준비물 확인
- ✅ 컴퓨터 (Windows/Mac/Linux)
- ✅ 스마트폰 (Android 또는 iOS)
- ✅ Wi-Fi 연결 (컴퓨터와 스마트폰 모두)

### 2️⃣ Node.js 설치 (5분)
[Node.js 다운로드](https://nodejs.org/) → LTS 버전 설치

### 3️⃣ Expo Go 앱 설치 (1분)
- **Android**: [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
- **iOS**: [App Store](https://apps.apple.com/app/expo-go/id982107779)

### 4️⃣ 터미널 명령어 (3분)

```bash
# 1. BabyCare 폴더로 이동
cd BabyCare

# 2. 패키지 설치 (처음 한 번만, 3-5분 소요)
npm install

# 3. 앱 실행
npm start
```

### 5️⃣ QR 코드 스캔
1. 터미널에 QR 코드가 나타남
2. Expo Go 앱 열기
3. QR 코드 스캔
4. 앱 실행! 🎉

---

## 🎯 주요 명령어

```bash
# 앱 시작
npm start

# 캐시 삭제 후 시작
npx expo start -c

# Android 에뮬레이터에서 바로 실행
npm run android

# iOS 시뮬레이터에서 바로 실행 (Mac만)
npm run ios
```

---

## 📱 앱 사용법

### 첫 실행
1. 온보딩 화면에서 자녀 이름 입력
2. 생년월일 선택
3. "등록하기" 버튼 클릭

### 일정 확인
- **홈 탭**: 이번 주 예정 일정 확인
- **달력 탭**: 전체 일정을 달력에서 확인
- **설정 탭**: 알림 On/Off

### 일정 완료
- 일정 항목을 터치하면 완료/미완료 토글

---

## 🐛 문제 발생 시

### "Command not found: npm"
→ Node.js 재설치 필요

### QR 코드 스캔이 안 될 때
→ 컴퓨터와 스마트폰이 같은 Wi-Fi인지 확인

### 캐시 문제
```bash
npx expo start -c
```

---

## 📚 더 자세한 정보

- 📖 [완전한 설치 가이드](./INSTALLATION.md)
- 📋 [프로젝트 요약](./PROJECT_SUMMARY.md)
- 📝 [README](./README.md)

---

🎉 **즐거운 개발 되세요!**

