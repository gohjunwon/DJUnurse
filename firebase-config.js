// 다른 기기 동기화용 Firebase 설정 (공개되어도 되는 웹 설정값입니다. 실제 보안은 Firestore 규칙이 담당)
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCuojqCGVUie3qlLjk96sNKlQmz9HqJeYM",
  authDomain: "studyingdju.firebaseapp.com",
  projectId: "studyingdju",
  storageBucket: "studyingdju.firebasestorage.app",
  messagingSenderId: "576907448541",
  appId: "1:576907448541:web:81cd268f8178d66be04b34"
};

// (선택) Firebase 앱 체크용 reCAPTCHA Enterprise(Fraud Defense) 사이트 키. 넣으면 이 사이트에서 온 요청만 서버가 받습니다.
window.APP_CHECK_SITE_KEY = '6LdW-0UuAAAAAOQvDTIJJH-gRi4EfkiTxiaOVEgU';
