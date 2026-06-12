// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDq3TMRlw24qBoAR1nGArcss9sssBG88YY",
  authDomain: "tchwebsite-b5b29.firebaseapp.com",
  projectId: "tchwebsite-b5b29",
  storageBucket: "tchwebsite-b5b29.firebasestorage.app",
  messagingSenderId: "354994832941",
  appId: "1:354994832941:web:6a64de0809a700ebcb1aa4",
  measurementId: "G-D7QRMP21PJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);