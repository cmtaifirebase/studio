import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

// ✅ Your actual Firebase project configuration
export const firebaseConfig = {
  apiKey: "AIzaSyCHwBpXvKOT0I7J3k8Xl6-fOD8WqwZ5Ga0",
  authDomain: "rare-diamonds-qnhd3.firebaseapp.com",
  projectId: "rare-diamonds-qnhd3",
  storageBucket: "rare-diamonds-qnhd3.appspot.com",
  messagingSenderId: "190495625261",
  appId: "1:190495625261:web:59ee52b5abab83214fe8a4"
};

// ✅ Conditionally initialize Firebase
let app: FirebaseApp | null = null;
let auth: Auth | null = null;

if (firebaseConfig.apiKey && firebaseConfig.projectId) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
  } catch (error) {
    console.error(
      "Firebase initialization failed. Check your Firebase configuration. Error:",
      error
    );
  }
}

export { app, auth };
