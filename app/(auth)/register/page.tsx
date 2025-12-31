"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const getPasswordStrength = (pass: string) => {
    if (!pass) return 0;
    let strength = 0;
    if (pass.length >= 8) strength++;
    if (/[A-Z]/.test(pass)) strength++;
    if (/[0-9]/.test(pass)) strength++;
    if (/[^A-Za-z0-9]/.test(pass)) strength++;
    return strength;
  };

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password minimal harus 8 karakter.");
      return;
    }

    setIsPending(true);
    setError("");

    try {
      const result = await signUp.email({
        email,
        name,
        password,
      });

      if (result.error) {
        setError(result.error.message || "Gagal membuat akun");
      } else {
        setSuccess(true);
      }
    } catch {
      setError("Terjadi kesalahan tak terduga");
    } finally {
      setIsPending(false);
    }
  };

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background p-4 font-sans">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl shadow-gray-400/50 p-8 md:p-10 border border-gray-100 text-center animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-100 shadow-inner">
            <Mail className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-3xl font-lora font-medium text-emerald-900 mb-3">
            Verifikasi Email
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Pendaftaran berhasil! Kami telah mengirimkan tautan verifikasi ke:
            <br />
            <strong className="text-emerald-700 block mt-2 font-mono text-sm">
              {email}
            </strong>
            <br />
            Silakan klik tautan tersebut untuk mengaktifkan akun Anda.
          </p>
          <div className="space-y-4">
            <button
              onClick={() => router.push("/login")}
              className="w-full py-3.5 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
            >
              Kembali ke Login
            </button>
            <p className="text-xs text-gray-500">
              Belum menerima email? Cek folder Spam.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4 font-sans">
      <div className="w-full max-w-md">
        <Link
          href="/login"
          className="inline-flex items-center text-sm text-gray-500 hover:text-emerald-600 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
          Kembali ke Login
        </Link>

        <main className="bg-white rounded-xl shadow-2xl shadow-gray-400 p-8 md:p-10 border border-gray-100">
          <header className="text-center mb-10">
            <div className="w-16 h-16 bg-white border border-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
              <User className="w-7 h-7 text-emerald-600" />
            </div>
            <h1 className="text-3xl font-lora font-medium text-text mb-2">
              Daftar Akun
            </h1>
            <p className="text-gray-500 text-sm">
              Bergabunglah untuk memulai transformasi
            </p>

            {error && (
              <div className="mt-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg animate-in slide-in-from-top-2 duration-200">
                {error}
              </div>
            )}
          </header>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-gray-50 focus:bg-white"
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-gray-50 focus:bg-white"
                  placeholder="nama@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5 ml-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-gray-50 focus:bg-white"
                  placeholder="Min. 8 karakter"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1 h-1.5 w-full">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`flex-1 rounded-full transition-colors duration-500 ${
                          i <= strength
                            ? i <= 2
                              ? "bg-orange-400"
                              : "bg-emerald-500"
                            : "bg-gray-100"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium">
                    {strength <= 1 && "Sangat Lemah"}
                    {strength === 2 && "Cukup Aman"}
                    {strength === 3 && "Kuat"}
                    {strength === 4 && "Sangat Kuat"}
                  </p>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-emerald-600 text-white py-3.5 rounded-lg font-semibold hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-100 mt-4"
            >
              {isPending ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin h-5 w-5 mr-3 text-white"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Sedang Mendaftar...
                </span>
              ) : (
                "Daftar Sekarang"
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500">
            Sudah memiliki akun?{" "}
            <Link
              href="/login"
              className="text-emerald-600 hover:text-emerald-700 font-semibold transition-colors"
            >
              Masuk di sini
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
}
