"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeProvider";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [loggedIn, setLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    const updateLoginState = () => {
      const token = localStorage.getItem("token");
      setLoggedIn(!!token);
    };

    updateLoginState();
    window.addEventListener("auth-change", updateLoginState);

    return () => window.removeEventListener("auth-change", updateLoginState);
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    window.dispatchEvent(new Event("auth-change"));
    window.location.href = "/login";
  }

  if (loggedIn === null) {
    return <nav className="h-14 bg-white dark:bg-gray-900" />;
  }

  return (
    <nav className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="max-w-4xl mx-auto px-6 py-3 flex items-center justify-between">
        
        <div className="flex items-center gap-6">
          <Link href="/feed" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            Zweet
          </Link>

          {!loggedIn ? (
            <>
              <Link href="/login" className="hover:text-blue-600">Login</Link>
              <Link href="/register" className="hover:text-blue-600">Register</Link>
            </>
          ) : (
            <>
              <Link href="/feed" className="hover:text-blue-600">Home</Link>
              <Link href="/profile" className="hover:text-blue-600">Profile</Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-4">
          {loggedIn && (
            <button onClick={handleLogout} className="hover:text-red-500">
              Logout
            </button>
          )}

          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>

      </div>
    </nav>
  );
}