import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD74_8_AIcQQt_rDaz8LnGegSERF6qd_Sk",
  authDomain: "farmacia-38a4d.firebaseapp.com",
  projectId: "farmacia-38a4d",
  storageBucket: "farmacia-38a4d.appspot.com",
  messagingSenderId: "67846054942",
  appId: "1:67846054942:web:bc5833de6cadea615c3a0f",
  measurementId: "G-NMWGG6N503"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
