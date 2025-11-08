// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDSxZJwZ5uN19yVdE_TtxDrrSYGBAw9XPk",
  authDomain: "d-models-c3196.firebaseapp.com",
  projectId: "d-models-c3196",
  storageBucket: "d-models-c3196.firebasestorage.app",
  messagingSenderId: "330714220229",
  appId: "1:330714220229:web:947d7e95d21f7b2b2612ac"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)