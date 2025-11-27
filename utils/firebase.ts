// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBAoMAdDiUfubxThNv96olouFXHFTg_T-k",
  authDomain: "feministhub.firebaseapp.com",
  projectId: "feministhub",
  storageBucket: "feministhub.firebasestorage.app",
  messagingSenderId: "149105089170",
  appId: "1:149105089170:web:15d871e1b1fca4e70c644b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);