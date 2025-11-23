// seedUser.js

import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, doc, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "test",
  authDomain: "test",
  projectId: "test",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
connectAuthEmulator(auth, "http://127.0.0.1:9099");

const db = getFirestore(app);
connectFirestoreEmulator(db, "127.0.0.1", 8080);

async function seed() {
    const email = "salesperson@test.com";
    const password = "password123";

    try {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        const uid = userCred.user.uid;

        // create profile inside Firestore
        await setDoc(doc(db, "users", uid), {
            name: "Sales Person",
            role: "salesperson",
            email: email,
        });

        console.log("Seed user created:", email);
        console.log("Password:", password);
    } catch (err) {
        console.error("Error seeding user:", err);
    }
}

seed();
