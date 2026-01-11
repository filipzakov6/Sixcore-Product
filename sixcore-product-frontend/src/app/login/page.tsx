"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem("token", data.token);

      window.dispatchEvent(new Event("auth-change"));
      router.push("/feed");
    } catch (err: any) {
      alert(err.message || "Login failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 p-6 rounded shadow-md w-full max-w-xs space-y-4"
      >
        <h1 className="text-2xl font-bold text-center text-gray-900 dark:text-gray-100">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full rounded
                    text-gray-900 dark:text-gray-100
                    bg-white dark:bg-gray-700 
                    border-gray-300 dark:border-gray-600
                    placeholder-gray-500 dark:placeholder-gray-300
                  "
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full rounded
                    text-gray-900 dark:text-gray-100
                    bg-white dark:bg-gray-700 
                    border-gray-300 dark:border-gray-600
                    placeholder-gray-500 dark:placeholder-gray-300
                  "
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="bg-black dark:bg-blue-600 text-white w-full py-2 rounded hover:bg-gray-800 dark:hover:bg-blue-500"
        >
          Login
        </button>

        <p
          className="text-center text-blue-600 dark:text-blue-400 cursor-pointer text-sm"
          onClick={() => router.push("/register")}
        >
          Don’t have an account? Register
        </p>
      </form>
    </div>
  );
}