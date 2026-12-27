// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCxU5U9Rik-R9MWOV_EJ2B8NYkvswgGzMI",
  authDomain: "trip-planner-aca0c.firebaseapp.com",
  projectId: "trip-planner-aca0c",
  storageBucket: "trip-planner-aca0c.firebasestorage.app",
  messagingSenderId: "819171867200",
  appId: "1:819171867200:web:62b551c4a1458d6c3cbda5",
  measurementId: "G-QHXN3C5L1H"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
//const analytics = getAnalytics(app);