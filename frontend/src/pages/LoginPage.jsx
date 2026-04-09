import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function LoginPage({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", form);
      const token = res.data.data.token;
      localStorage.setItem("token", token);

      toast.success("Login successful");

      onLogin();
    } catch {
      setError("Invalid username or password.");
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-blue-100 to-indigo-100 px-4">
      {/* Card */}
      <div className="w-full max-w-sm sm:max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-8 animate-fadeIn">
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2 flex items-center justify-center gap-2">
          <span>🎓</span>
          <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
            Student Management
          </span>
        </h1>

        <p className="text-center text-gray-500 text-sm sm:text-base mb-6">
          Sign in to your account
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm sm:text-base focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm sm:text-base focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
          />

          {error && (
            <div className="text-red-500 text-sm text-center bg-red-50 py-2 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2.5 rounded-xl hover:bg-indigo-700 active:scale-95 transition font-medium"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-xs text-gray-400 text-center mt-5">
          Default: <span className="font-medium">Admin / Admin@123</span>
        </p>
      </div>
    </div>
  );
}
