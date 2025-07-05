import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Replace these placeholder values with your actual Firebase project configuration.
// You can find these in your Firebase project settings under:
// Project Settings > General > Your apps > SDK setup and configuration
export const firebaseConfig = {
  apiKey: "AIzaSyCHwBpXvKOT0I7J3k8Xl6-fOD8WqwZ5Ga0",
  authDomain: "rare-diamonds-qnhd3.firebaseapp.com",
  projectId: "rare-diamonds-qnhd3",
  storageBucket: "rare-diamonds-qnhd3.firebasestorage.app",
  messagingSenderId: "190495625261",
  appId: "1:190495625261:web:59ee52b5abab83214fe8a4"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
