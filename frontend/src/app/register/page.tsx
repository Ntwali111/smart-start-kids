"use client";

import { apiFetch } from "@/lib/api";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("child");
  const [result, setResult] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setResult("");

    try {
      const res = await apiFetch("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify({ fullName, email, password, role }),
      });

      const text = await res.text();
      let data: any = {};
      
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        setResult("Server returned an invalid response.");
        return;
      }
      if (!res.ok) {
        setResult(data.message || "Registration failed.");
        return;
      }

      router.push(
        data.user.role === "child" ? "/dashboard" : "/parent-dashboard"
      );
    } catch (error) {
      setResult("Something went wrong. Try again.");
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-yellow-100 to-pink-100 px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-pink-300 text-3xl shadow-md">
            🐷
          </div>
          <h1 className="text-3xl font-bold text-pink-700">
            Create Account
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Start your saving journey 💰
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <input
            className="w-full rounded-2xl border border-yellow-200 bg-yellow-50 px-4 py-3 text-gray-800 placeholder-gray-600 outline-none focus:ring-2 focus:ring-yellow-200"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />

          <input
            className="w-full rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-gray-800 placeholder-gray-600 outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="Email address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full rounded-2xl border border-pink-200 bg-pink-50 px-4 py-3 text-gray-800 placeholder-gray-600 outline-none focus:ring-2 focus:ring-pink-200"
            placeholder="Create password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <select
            className="w-full rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-gray-800 outline-none focus:ring-2 focus:ring-green-200"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="child">Child 👦</option>
            <option value="parent">Parent 👨‍👩‍👧</option>
            <option value="facilitator">Teacher 👩‍🏫</option>
          </select>

          <button className="w-full rounded-2xl bg-pink-600 py-3 font-semibold text-white hover:bg-pink-700">
            Create account 🎉
          </button>
        </form>

        {result && (
          <p className="mt-4 text-center text-sm text-red-600">{result}</p>
        )}

        <p className="mt-5 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-blue-600">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}