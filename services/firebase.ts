
import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, Auth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAcui1ZSxODRtG7DkZfuH4K56QFkP0205Q",
  authDomain: "global-local-linker.firebaseapp.com",
  databaseURL: "https://global-local-linker-default-rtdb.firebaseio.com",
  projectId: "global-local-linker",
  storageBucket: "global-local-linker.firebasestorage.app",
  messagingSenderId: "533626297462",
  appId: "1:533626297462:web:e272ac851c16d462785357",
  measurementId: "G-HGK964BEBM"
};

let app: FirebaseApp | undefined;
let db: Firestore | undefined;
let auth: Auth | undefined;
const googleProvider = new GoogleAuthProvider();

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  
  if (app) {
    db = getFirestore(app);
    auth = getAuth(app);
    console.log("[GLORY System] Infrastructure Link: ESTABLISHED");
  }
} catch (error) {
  console.error("[GLORY System] Infrastructure Critical Error:", error);
  // 앱이 멈추지 않도록 무시하지만 로그는 남김
}

export { app, db, auth, googleProvider };
