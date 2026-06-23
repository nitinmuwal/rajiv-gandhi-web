// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCt-clJG-dUAVKxaNMx3Yf5jHdZZ7PeuIE",
  authDomain: "rajiv-gandhi-narwana.firebaseapp.com",
  projectId: "rajiv-gandhi-narwana",
  storageBucket: "rajiv-gandhi-narwana.firebasestorage.app",
  messagingSenderId: "714716565044",
  appId: "1:714716565044:web:b081f98182cf12abde8461"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);