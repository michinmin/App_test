// Firebase 설정 파일 (임시 비활성화)
// Firebase 없이도 앱이 작동하도록 설정

// Firebase 설정 (나중에 다시 활성화할 수 있도록 보관)
const firebaseConfig = {
  apiKey: "AIzaSyCxvlkgBq2CzDtYRHagEuCAkX3eIsAw7TA",
  authDomain: "babycare-b75b4.firebaseapp.com",
  projectId: "babycare-b75b4",
  storageBucket: "babycare-b75b4.firebasestorage.app",
  messagingSenderId: "256339514547",
  appId: "1:256339514547:web:80f752d4c473556ea9ccc6",
  measurementId: "G-ST6MMEBXMV"
};

// Firebase 앱 초기화 (비활성화)
let analytics = null;
let app = null;

// Firebase 없이도 앱이 작동하도록 더미 객체 제공
export { app, analytics };
export default app;

