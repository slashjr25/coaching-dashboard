"use client";
import { BookOpen } from "lucide-react";
import { motion, useSpring, useScroll } from "motion/react";
import ListUrl from "./ListUrl"; // Asumsi ListUrl adalah komponen navigasi Anda
import Button from "@/components/ui/button-custom"; // Asumsi Button adalah komponen Tombol
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navigasi() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function - penting untuk mengembalikan state saat component unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* 1. Scroll Indicator (Jadikan Z-index tertinggi) */}
      <motion.div
        id="scroll-indicator"
        style={{
          scaleX,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          originX: 0,
          // Mengganti warna ke biru Tailwind standar agar konsisten
          background: "rgb(59, 130, 246)", // Tailwind blue-500
          zIndex: 60,
        }}
      />

      {/* 2. Full-Screen Menu Overlay (Z-index lebih rendah dari Menu Button) */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900 text-white transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Konten Menu: Dibuat Center & Bold */}
        <section className="h-full flex flex-col items-center justify-center text-center gap-8 md:gap-10">
          <ListUrl
            href="prinsip"
            label="Prinsip"
            onClick={toggleMenu}
            className="text-4xl md:text-5xl font-bold tracking-tight hover:text-blue-400 transition-colors"
          />
          <ListUrl
            href="metode-pembelajaran"
            label="Metode Pembelajaran"
            onClick={toggleMenu}
            className="text-4xl md:text-5xl font-bold tracking-tight hover:text-blue-400 transition-colors"
          />
          <ListUrl
            href="manfaat"
            label="Manfaat"
            onClick={toggleMenu}
            className="text-4xl md:text-5xl font-bold tracking-tight hover:text-blue-400 transition-colors"
          />
          <ListUrl
            href="/"
            label="Home"
            onClick={toggleMenu}
            className="text-4xl md:text-5xl font-bold tracking-tight hover:text-blue-400 transition-colors"
          />
        </section>
      </div>

      {/* 3. Main Navigation Bar (Z-index 50) */}
      <nav className="fixed w-full z-50 top-0 left-0 bg-white/95 backdrop-blur-md shadow-md/5">
        {/* Kontainer Sentral: Membatasi lebar agar konten tidak menempel ke pinggir */}
        <div className="flex w-full max-w-7xl mx-auto items-center justify-between px-6 py-4">
          {/* Logo / Brand (Kiri) */}
          <section className="flex gap-3 items center hover:cursor-pointer hover:scale-105 transition- duration-200">
            <BookOpen className="h-7 w-7" />
            <h1 className="text-lg text-navy font-semibold">
              Coaching Hirarki
            </h1>
          </section>

          {/* Action & Menu Button Group (Kanan) */}
          <section className="flex items-center gap-4">
            <Button title="Masuk" href="/login"/>

            {/* Tombol Menu Toggle (Premium Capsule Style) */}
            <button
              onClick={toggleMenu}
              className={`
                relative flex items-center justify-center gap-3 px-6 py-3 rounded-full transition-all duration-300 ease-out shadow-md shadow-slate-900 hover:-translate-y-0.5 active:translate-y-0 hover:cursor-pointer 
                ${
                  isOpen
                    ? "bg-slate-900 text-white hover:bg-slate-800"
                    : "bg-white text-slate-900 ring-2 ring-slate-800"
                }
              `}
            >
              <div
                className={`transition-transform duration-300 ${
                  isOpen ? "rotate-90" : "rotate-0"
                }`}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </div>
              <span className="font-semibold text-sm tracking-wide uppercase">
                {isOpen ? "Close" : "Menu"}
              </span>
            </button>
          </section>
        </div>
      </nav>
    </>
  );
}
