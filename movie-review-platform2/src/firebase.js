// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = { apiKey: "AIzaSyDCPSBvp90iR9PQj0w42P-E55Yzq44tVlo",
  authDomain: "movie-review-66689.firebaseapp.com",
  projectId: "movie-review-66689",
  storageBucket: "movie-review-66689.firebasestorage.app",
  messagingSenderId: "150543882689",
  appId: "1:150543882689:web:30ec58ddfa5d17b2a4b740" };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);