// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
import { getFunctions } from "firebase/functions";

const firebaseConfig = {
  apiKey: "AIzaSyAPH4b6coIHdpp87UPvXgw-26m_4Wa9tAQ",
  authDomain: "yral-foods-1f6b8.firebaseapp.com",
  projectId: "yral-foods-1f6b8",
  storageBucket: "yral-foods-1f6b8.appspot.com",
  messagingSenderId: "177832778712",
  appId: "1:177832778712:web:5526eddfd2a48216fc70ad",
  measurementId: "G-X9XCHBMWR7",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
const db = getFirestore(app);
const storage = getStorage(app);
const auth = getAuth(app);
const functions = getFunctions(app); 

// Export everything you need
export { db, storage, auth, functions };
