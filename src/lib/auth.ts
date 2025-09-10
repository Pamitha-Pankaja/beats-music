// src/lib/auth.ts
"use client";

import { auth, googleProvider } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  User,
} from "firebase/auth";

/** Email & password sign up (optionally set display name) */
export async function emailSignUp(
  email: string,
  password: string,
  displayName?: string
): Promise<User> {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) await updateProfile(cred.user, { displayName });
  return cred.user;
}

/** Google OAuth sign-in */
export function googleSignIn() {
  return signInWithPopup(auth, googleProvider);
}
