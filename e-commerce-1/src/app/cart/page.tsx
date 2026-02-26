"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const ADMIN_PASSWORD = "12345"; // 👈 yahan apna password change karo

    if (password === ADMIN_PASSWORD) {
      localStorage.setItem("adminAuth", "true");
      router.push("/admin");
    } else {
      setError("Wrong Password!");
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-950 text-white">
      <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-2xl shadow-2xl w-96">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Admin Login
        </h1>

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 focus:outline-none mb-4"
        />

        {error && (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        )}

        <button
          onClick={handleLogin}
          className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-semibold hover:opacity-90 transition"
        >
          Login
        </button>
      </div>
    </main>
  );
}