import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDv_auFM5Zub61tTa1IjXEkF6hGLUeJ58k",
  authDomain: "taskflow-6e907.firebaseapp.com",
  projectId: "taskflow-6e907",
  storageBucket: "taskflow-6e907.firebasestorage.app",
  messagingSenderId: "258849607350",
  appId: "1:258849607350:web:e5c1516d7f766afce42017",
  measurementId: "G-N9S3SH2YLV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

export default app;