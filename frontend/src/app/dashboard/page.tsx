"use client";

import AppNav from "@/components/AppNav";
import { apiFetch } from "@/lib/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [lessonsCompleted, setLessonsCompleted] = useState(0);
  const [averageQuizScore, setAverageQuizScore] = useState(0);
  const [goalsCount, setGoalsCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void (async () => {
      try {
        // 🔐 Check logged-in user
        const meRes = await apiFetch("/api/auth/me");

        if (!meRes.ok) {
          router.push("/login"); // redirect if not logged in
          return;
        }

        const me = await meRes.json();
        setName(me.user.fullName);

        // 📊 Get progress
        const progressRes = await apiFetch("/api/progress");

        if (progressRes.ok) {
          const progress = await progressRes.json();
          setLessonsCompleted(progress.lessonsCompleted ?? 0);
          setAverageQuizScore(progress.averageQuizScore ?? 0);
          setGoalsCount(progress.goals?.length ?? 0);
        }
      } catch (error) {
        console.error(error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    })();
  }, [router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center text-lg">
        Loading your dashboard...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-pink-100 to-yellow-100 px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <AppNav />

        <h1 className="mb-6 text-3xl font-bold text-blue-700">
          Welcome {name} 👋
        </h1>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-white p-5 shadow-md text-center">
            📚
            <p className="mt-2 font-semibold">Lessons Completed</p>
            <p className="text-2xl font-bold text-blue-600">
              {lessonsCompleted}
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-md text-center">
            🧠
            <p className="mt-2 font-semibold">Quiz Score</p>
            <p className="text-2xl font-bold text-pink-600">
              {averageQuizScore}%
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-md text-center">
            🎯
            <p className="mt-2 font-semibold">Savings Goals</p>
            <p className="text-2xl font-bold text-green-600">
              {goalsCount}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}