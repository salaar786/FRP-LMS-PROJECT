
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyCXIoOD9wS6DdbczzM-ZFRVuYMYaeSAAjQ",
  authDomain: "fmplms.firebaseapp.com",
  projectId: "fmplms",
  storageBucket: "fmplms.firebasestorage.app",
  messagingSenderId: "382432702360",
  appId: "1:382432702360:web:c51341e3484397acb9c5ed"
};


const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app);

export const db = getFirestore(app);