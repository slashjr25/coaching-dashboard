"use client";

import { useState } from "react";
import { forgetPassword } from "@/lib/auth-client";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPending(true);
    setError("");

    const { error } = await forgetPassword({
      email,
      redirectTo: "/reset-password",
    });

    if (error) {
      setError(error.message || "Terjadi kesalahan saat mengirim permintaan.");
    } else {
      setSuccess(true);
    }
    setIsPending(false);
  };

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 md:p-10 border border-gray-100 text-center animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-lora font-medium text-emerald-900 mb-2">
            Permintaan Terkirim
          </h2>
          <p className="text-gray-600 mb-8">
            Kami telah mengirimkan instruksi pengaturan ulang password ke:
            <br />
            <strong className="text-emerald-700 block mt-2">{email}</strong>
          </p>
          <Link
            href="/login"
            className="block w-full py-3.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
          >
            Kembali ke Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="w-full max-w-md">
        <Link
          href="/login"
          className="inline-flex items-center text-sm text-gray-500 hover:text-emerald-600 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          Kembali ke Login
        </Link>

        <main className="bg-white rounded-xl shadow-2xl shadow-gray-400 p-8 md:p-10 border border-gray-100">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-lora font-medium text-text mb-2">
              Lupa Password?
            </h1>
            <p className="text-gray-500 text-sm">
              Masukkan email Anda untuk menerima tautan pemulihan
            </p>

            {error && (
              <div className="mt-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg animate-shake">
                {error}
              </div>
            )}
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 invisible h-0">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-gray-50 focus:bg-white"
                  placeholder="Masukkan email terdaftar"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-emerald-600 text-white py-3.5 rounded-lg font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 disabled:opacity-50"
            >
              {isPending ? "Sedang Mengirim..." : "Kirim Tautan Reset"}
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
