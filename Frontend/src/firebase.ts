import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDTAriqKyry26P2qbjYIjjcewqHjrYGbGo",
  authDomain: "pixel-craft-memories.firebaseapp.com",
  projectId: "pixel-craft-memories",
  storageBucket: "pixel-craft-memories.firebasestorage.app",
  messagingSenderId: "858877069329",
  appId: "1:858877069329:web:1525d05b025bbcdcb349b0",
  
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)