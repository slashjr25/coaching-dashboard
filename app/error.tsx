"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw, Home } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error ke console atau service monitoring (seperti Sentry)
    console.error("Application Error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(circle_at_top_right,#fef2f2,transparent_50%),radial-gradient(circle_at_bottom_left,#f8fafc,transparent_50%)]" />

      <div className="max-w-md w-full text-center relative">
        {/* Animated Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            duration: 0.6,
          }}
          className="w-24 h-24 bg-red-50 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-red-100 shadow-xl shadow-red-500/10"
        >
          <AlertCircle className="w-12 h-12 text-red-600" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h2 className="text-3xl font-lora font-bold text-slate-900 mb-4">
            Terjadi Kesalahan Sistem
          </h2>
          <p className="text-slate-600 mb-10 leading-relaxed px-4">
            Mohon maaf, terjadi kendala teknis saat memproses permintaan Anda.
            Kami telah mencatat masalah ini untuk segera diperiksa.
          </p>

          {process.env.NODE_ENV === "development" && (
            <div className="mb-8 p-4 bg-slate-900 text-left rounded-xl overflow-x-auto border border-slate-800 shadow-2xl">
              <p className="text-red-400 font-mono text-xs mb-2 uppercase tracking-widest font-bold">
                Debug Info:
              </p>
              <code className="text-slate-300 font-mono text-sm leading-tight block truncate whitespace-pre italic">
                {error.message || "Unknown error occurred"}
              </code>
            </div>
          )}
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <button
            onClick={() => reset()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 shadow-lg shadow-slate-200 transition-all active:scale-95 border border-transparent"
          >
            <RefreshCw className="w-4 h-4" />
            Coba Lagi
          </button>

          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-medium hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <Home className="w-4 h-4" />
            Ke Beranda
          </Link>
        </motion.div>

        <p className="mt-12 text-sm text-slate-400 font-medium tracking-widest uppercase">
          Technical Support Team
        </p>
      </div>
    </div>
  );
}
