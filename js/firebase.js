import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

const firebaseConfig = {
apiKey: "AIzaSyCe3uoo80hyx-IAMOtmyP7FhY726JqMhWk",
authDomain: "mgm-tuturial.firebaseapp.com",
projectId: "mgm-tuturial",
storageBucket: "mgm-tuturial.firebasestorage.app",
messagingSenderId: "51935293942",
appId: "1:51935293942:web:19063aadddc6fabe6c97d7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);