import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCr_ToFf27v1-zanTG0llXUNeNhhAwB0m4",
  authDomain: "eventora-67.firebaseapp.com",
  projectId: "eventora-67",
  storageBucket: "eventora-67.firebasestorage.app",
  messagingSenderId: "442413334322",
  appId: "1:442413334322:web:f69c0bdcc3a99034da212b",
  measurementId: "G-LXKF404C6E"
};

const app = initializeApp(firebaseConfig);
export default getAuth(app);