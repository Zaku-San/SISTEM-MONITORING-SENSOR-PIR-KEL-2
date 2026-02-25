import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA1kTVx1X5s2jTEd_o2Kkp36ZgCeYHKUpw",
  authDomain: "tugas-akhir-4d522.firebaseapp.com",
  databaseURL: "https://tugas-akhir-4d522-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tugas-akhir-4d522",
  storageBucket: "tugas-akhir-4d522.firebasestorage.app",
  messagingSenderId: "602014438894",
  appId: "1:602014438894:web:b13cc4666c39493ddbaaff"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
