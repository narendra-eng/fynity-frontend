"use client";

import LoginCard from "@/components/auth/LoginCard";
import LoginForm from "@/components/auth/LoginForm";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <LoginCard>
        <LoginForm />
      </LoginCard>
    </main>
  );
}