// src/components/auth/RegisterForm.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { emailSignUp, googleSignIn } from "@/lib/auth";

export default function RegisterForm() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleEmailRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      await emailSignUp(email, password, displayName);
      router.push("/"); // go to home after success (change if needed)
    } catch (e: any) {
      setErr(e?.message ?? "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setErr("");
    setLoading(true);
    try {
      await googleSignIn();
      router.push("/");
    } catch (e: any) {
      setErr(e?.message ?? "Google sign-in failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-4 p-6 rounded-2xl bg-neutral-900 text-white">
      <h1 className="text-2xl font-semibold">Create your account</h1>

      <form onSubmit={handleEmailRegister} className="space-y-3">
        <input
          className="w-full rounded-lg bg-neutral-800 p-3 outline-none"
          placeholder="Display name (optional)"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
        />
        <input
          className="w-full rounded-lg bg-neutral-800 p-3 outline-none"
          placeholder="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full rounded-lg bg-neutral-800 p-3 outline-none"
          placeholder="Password (min 6 chars)"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {err && <p className="text-red-400 text-sm">{err}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg p-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50"
        >
          {loading ? "Creating..." : "Create account"}
        </button>
      </form>

      <div className="h-px bg-neutral-700" />

      <button
        onClick={handleGoogle}
        disabled={loading}
        className="w-full rounded-lg p-3 bg-neutral-800 hover:bg-neutral-700 disabled:opacity-50"
      >
        Continue with Google
      </button>

      <p className="text-sm text-neutral-400">
        Already have an account?{" "}
        <a href="/login" className="text-cyan-400 hover:underline">
          Log in
        </a>
      </p>
    </div>
  );
}
