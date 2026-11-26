import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { auth, googleProvider } from "../../../config/firebase.js";

export async function loginWithEmail(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

export async function loginWithGoogle() {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export function logout() {
  return signOut(auth);
}

export function observeAuthState(onChange, onError) {
  return onAuthStateChanged(auth, onChange, onError);
}

export async function getCurrentIdToken() {
  return auth.currentUser ? auth.currentUser.getIdToken() : null;
}
