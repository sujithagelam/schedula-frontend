"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (event: React.FormEvent) => {
    event.preventDefault();

    // Temporary frontend login
    // Later this will be replaced with real authentication.
    if (email && password) {
      router.push("/patient");
    }
  };

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-8">
      <div className="flex min-h-[90vh] items-center justify-center">
        <div className="w-full max-w-md">

          {/* Logo */}
          <div className="mb-8 text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-xl bg-[var(--brand)] font-serif text-2xl text-white">
              S
            </div>

            <h1 className="mt-4 text-2xl font-semibold">
              Welcome to Schedula
            </h1>

            <p className="mt-2 text-sm text-[var(--muted)]">
              Sign in to book and manage your appointments.
            </p>
          </div>

          {/* Login Card */}
          <div className="rounded-xl border border-[var(--line)] bg-white p-6 shadow-sm sm:p-8">

            <form onSubmit={handleLogin} className="space-y-5">

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email address
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-lg border border-[var(--line)] px-4 py-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full rounded-lg border border-[var(--line)] px-4 py-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
              >
                Sign in
              </button>

            </form>

            <div className="mt-6 border-t border-[var(--line)] pt-5 text-center">
              <p className="text-sm text-[var(--muted)]">
                Don't have an account?
              </p>

              <button
                type="button"
                className="mt-1 text-sm font-semibold text-[var(--brand)]"
              >
                Create patient account
              </button>
            </div>

          </div>

        </div>
      </div>
    </main>
  );
}