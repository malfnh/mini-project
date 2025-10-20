// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB2Zioe6yYrfIXvCMxmfh_sDsentAOmxIg",
  authDomain: "malf-softdev.firebaseapp.com",
  projectId: "malf-softdev",
  storageBucket: "malf-softdev.firebasestorage.app",
  messagingSenderId: "975650107165",
  appId: "1:975650107165:web:32fc79ea3bf186364d3bf4",
  measurementId: "G-Y3X4BRE0KH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);