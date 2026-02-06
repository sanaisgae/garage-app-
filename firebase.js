import { initializeApp } from "firebase/app";
import {getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDYt7gBy0tvS9m-fWwOSjS7XPIc2y6jqng",
  authDomain: "garageapp-firebase.firebaseapp.com",
  projectId: "garageapp-firebase",
  storageBucket: "garageapp-firebase.firebasestorage.app",
  messagingSenderId: "443609432186",
  appId: "1:443609432186:web:db6d00497df8f56ef93bc3",
  measurementId: "G-3E0RE98QSZ"
};


const app = initializeApp(firebaseConfig); 

export const db = getFirestore(app);
