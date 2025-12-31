"use client";

import Link from "next/link";
import { FileSearch, Home } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[radial-gradient(circle_at_top_right,#ecfdf5,transparent_50%),radial-gradient(circle_at_bottom_left,#f0fdf4,transparent_50%)]" />

      <div className="max-w-md w-full text-center relative">
        {/* Animated Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            duration: 0.6,
          }}
          className="w-24 h-24 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-emerald-100 shadow-xl shadow-emerald-500/10"
        >
          <FileSearch className="w-12 h-12 text-emerald-600" />
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className="text-8xl font-black text-emerald-900/10 absolute -top-16 left-1/2 -translate-x-1/2 select-none pointer-events-none">
            404
          </h1>
          <h2 className="text-3xl font-lora font-bold text-text mb-4">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-gray-600 mb-10 leading-relaxed px-4">
            Maaf, halaman yang Anda cari tidak dapat ditemukan atau telah
            dipindahkan ke alamat lain.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          

          <Link
            href="/"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-medium hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all active:scale-95"
          >
            <Home className="w-4 h-4" />
            Ke Beranda
          </Link>
        </motion.div>

        <p className="mt-12 text-sm text-gray-400 font-medium tracking-widest uppercase">
          Coach Mastery System
        </p>
      </div>
    </div>
  );
}
