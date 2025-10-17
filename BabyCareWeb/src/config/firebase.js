// Firebase 설정 파일
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Firebase 설정
const firebaseConfig = {
  apiKey: "AIzaSyCxvlkgBq2CzDtYRHagEuCAkX3eIsAw7TA",
  authDomain: "babycare-b75b4.firebaseapp.com",
  projectId: "babycare-b75b4",
  storageBucket: "babycare-b75b4.firebasestorage.app",
  messagingSenderId: "256339514547",
  appId: "1:256339514547:web:80f752d4c473556ea9ccc6",
  measurementId: "G-ST6MMEBXMV"
};

// Firebase 앱 초기화
const app = initializeApp(firebaseConfig);

// Analytics 초기화 (웹 환경에서만)
let analytics = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics };
export default app;

