"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import ModalX from "../ui/ModalX";

export default function LoginFormModal() {
  const {
    login: loginAccount,
    loginModalOpen,
    closeLoginModal,
  } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await loginAccount({ email, password });
      setEmail("");
      setPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ModalX
      open={loginModalOpen}
      onOpenChange={(open) => {
        if (!open) closeLoginModal();
      }}
      title="Welcome Back"
      description="Login to your SSTORE account."
      className="max-w-6xl p-5"
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div>
          <label
            htmlFor="modal-email"
            className="mb-1 block text-sm font-medium"
          >
            Email Address
          </label>
          <input
            id="modal-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
            disabled={loading}
            className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-black disabled:bg-gray-100"
          />
        </div>

        <div>
          <label
            htmlFor="modal-password"
            className="mb-1 block text-sm font-medium"
          >
            Password
          </label>
          <input
            id="modal-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            disabled={loading}
            className="w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-black disabled:bg-gray-100"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-black py-3 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            onClick={closeLoginModal}
            className="font-medium text-black underline"
          >
            Register
          </Link>
        </p>
      </form>
    </ModalX>
  );
}
