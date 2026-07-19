import { ReactNode } from "react";

interface LoginCardProps {
  children: ReactNode;
}

export default function LoginCard({
  children,
}: LoginCardProps) {
  return (
    <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-xl border border-gray-100">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Fynity Portal
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Operations & Client Success Portal
        </p>
      </div>

      {children}
    </div>
  );
}