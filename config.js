import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth"; 
import { getAnalytics } from "firebase/analytics";



const firebaseConfig = {
  apiKey: "AIzaSyDB5GOKfqsmccNnpHg19uaBc5ihS5m68aE",
  authDomain: "chisendposproduction004.firebaseapp.com",
  databaseURL: "https://chisendposproduction004-default-rtdb.firebaseio.com",
  projectId: "chisendposproduction004",
  storageBucket: "chisendposproduction004.firebasestorage.app",
  messagingSenderId: "84774903754",
  appId: "1:84774903754:web:27d9544bc6ea5282a03933",
  measurementId: "G-VSCN12CD0H"
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services using the modular SDK
const db = getDatabase(app);

// Initialize Firebase Auth with React Native persistence
const auth = getAuth(app);

export { db, auth };


