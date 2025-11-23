// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";

// Firebase config (emulator)
const firebaseConfig = {
  apiKey: "fake-api-key-for-emulator",
  authDomain: "localhost",
  projectId: "salespro-226f8",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Connect to Firebase emulators
connectAuthEmulator(auth, "http://127.0.0.1:9099"); // Auth emulator
connectFirestoreEmulator(db, "127.0.0.1", 8080);    // Firestore emulator

// Simulate roles for users in emulator
export const addRoleToUser = async (user, role = "salesperson") => {
  user.role = role; // This simulates a custom claim for testing
  return user;
};

// Example usage for seeding users in emulator
// addRoleToUser({ uid: "abc123", email: "sales@salespro.com" }, "sales");
