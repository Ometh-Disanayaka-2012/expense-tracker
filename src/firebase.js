// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCbFKhECNmpwi7mRZ6kVI0v4Pjmii4WUM4",
  authDomain: "expense-tracker-bd5a3.firebaseapp.com",
  projectId: "expense-tracker-bd5a3",
  storageBucket: "expense-tracker-bd5a3.firebasestorage.app",
  messagingSenderId: "1058449824654",
  appId: "1:1058449824654:web:c2f99f11f21fb873d762df"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();