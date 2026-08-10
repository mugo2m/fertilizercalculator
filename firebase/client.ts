import { getApp, getApps, initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyBFqLajBNqE3b8PqizdFwcOqvRde7blqJ0",
  authDomain: "fertilizercalculator-6d9bb.firebaseapp.com",
  projectId: "fertilizercalculator-6d9bb",
  storageBucket: "fertilizercalculator-6d9bb.firebasestorage.app",
  messagingSenderId: "26875318544",
  appId: "1:26875318544:web:22d95bdd8dcf186766d595",
  measurementId: "G-3D2PR6G5DS"
};
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);