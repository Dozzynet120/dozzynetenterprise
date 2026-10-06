// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBnljsUqL57Ne1lBSvtAKJAu-DW1TaHQzY",
  authDomain: "dozzynetenterprise-efc62.firebaseapp.com",
  projectId: "dozzynetenterprise-efc62",
  storageBucket: "dozzynetenterprise-efc62.appspot.com",
  messagingSenderId: "174813498079",
  appId: "1:174813498079:web:65d986007fdf6000ecb76a",
  measurementId: "G-8B8W79QSJP",
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
