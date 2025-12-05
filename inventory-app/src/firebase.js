// Import Firebase modules
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDY4F7Diyrzp9CYp3Oik75u9fUgRuChRg8",
  authDomain: "inventory-app-1c8d1.firebaseapp.com",
  projectId: "inventory-app-1c8d1",
  storageBucket: "inventory-app-1c8d1.firebasestorage.app",
  messagingSenderId: "10082452974",
  appId: "1:10082452974:web:4fcbbc9b43c394297c3aff",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app);
