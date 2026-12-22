import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDG2CAJqHtli0Y414tGZwAXAZUT4JBq7aQ",
  authDomain: "rama-seva-trust.firebaseapp.com",
  projectId: "rama-seva-trust",
  storageBucket: "rama-seva-trust.firebasestorage.app",
  messagingSenderId: "74876898995",
  appId: "1:74876898995:web:f42c26f31fa7208b19eac6",
  measurementId: "G-H15E80YSZQ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Centralized Firestore Database & Cloud Storage
export const db = getFirestore(app);
export const storage = getStorage(app);
