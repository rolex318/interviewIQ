// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-49181.firebaseapp.com",
  projectId: "interviewiq-49181",
  storageBucket: "interviewiq-49181.firebasestorage.app",
  messagingSenderId: "32875978209",
  appId: "1:32875978209:web:f2f7ba673e39cc7522c6a0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth=getAuth(app);

const provider=new GoogleAuthProvider();

export {auth,provider};