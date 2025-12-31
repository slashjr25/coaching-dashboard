import { MoveRight, ArrowRight } from "lucide-react";
import Image from "next/image";

export default function HeroSectionType() {
  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-20">
      <section className="flex flex-col items-center justify-center w-full max-w-7xl mx-auto space-y-4 md:space-y-6">
        {/* Baris 1: Tak Hanya + Gambar + Belajar */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-6">
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-medium font-lora text-text tracking-tight">
            Tak Hanya
          </h1>

          <div className="relative w-16 h-12 sm:w-24 sm:h-16 md:w-32 md:h-24 lg:w-[150px] lg:h-[110px] rounded-full overflow-hidden -rotate-6 shadow-lg border-2 border-text">
            <Image
              src="/images/book.png"
              alt="book"
              fill
              className="object-cover"
            />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-medium font-lora text-text tracking-tight">
            Belajar,
          </h1>
        </div>

        {/* Baris 2: Tapi Membentuk */}
        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-medium font-lora text-text tracking-tight text-center">
          Tapi Membentuk
        </h1>

        {/* Baris 3: Panah + Cara Berpikir */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
          <div className="hidden md:flex bg-text text-white rounded-full p-2 md:p-4 animate-pulse">
            <MoveRight className="w-8 h-8 md:w-16 md:h-16" />
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-medium font-lora text-text italic tracking-tight text-center">
            Cara Berpikir
          </h1>
        </div>

        {/* Subtitle */}
        <p className="text-lg md:text-2xl mt-8 max-w-2xl text-center text-slate-600 leading-relaxed font-light">
          Belajar dengan pendekatan yang berfokus pada pengembangan potensi
          individu melalui proses kolaboratif antara{" "}
          <span className="font-semibold text-text">coach</span> dan{" "}
          <span className="font-semibold text-text">coachee</span>.
        </p>
      </section>
    </main>
  );
}
