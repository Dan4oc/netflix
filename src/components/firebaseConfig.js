// Initialize Firebase
// const app = initializeApp(firebaseConfig);

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyBOWtFInac3886aX9WchjniO73nnX5xc2A",
  authDomain: "netflix-clone-15e79.firebaseapp.com",
  projectId: "netflix-clone-15e79",
  storageBucket: "netflix-clone-15e79.firebasestorage.app",
  messagingSenderId: "907750784304",
  appId: "1:907750784304:web:3f32f7c3b1847c3fb49cf5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);