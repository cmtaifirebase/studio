import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Replace this with your actual Firebase project configuration from your Firebase project settings.
const firebaseConfig = {
  apiKey: "rare@gmail.com",
  authDomain: "rarediamonds",
  projectId: "rarediamonds",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123456789",
  appId: "RD121"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
