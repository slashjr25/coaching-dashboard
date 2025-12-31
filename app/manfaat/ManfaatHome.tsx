"use client";
import NobgCard from "../../components/ui/NobgCard";

export default function ManfaatSectionVerticalLadder() {
  return (
    <main className="py-24 md:py-32 min-h-max">
      <div className="max-w-7xl mx-auto px-6">
        {/* --- Header Utama: Fokus Konsep --- */}
        <header className="max-w-5xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-lora font-medium text-slate-900 leading-tight">
            Hasil yang tumbuh dari proses
          </h2>
        </header>

        {/* --- Grid Visual Asimetris --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-start">
          {/* Kolom Kiri (Tahapan Awal Proses) */}
          <div className="flex flex-col gap-10 lg:mt-24">
            <NobgCard
              borderColor="border-blue"
              numberColor="text-blue"
              number="01."
              title="Kepemimpinan"
              description="Peran Master Coach dan Coach dapat mengembangkan kemampuan memimpin, mengambil keputusan, dan mengevaluasi"
            />

            <NobgCard
              borderColor="border-yellow"
              padding="pl-4"
              numberColor="text-yellow"
              number="02."
              title="Kolaborasi"
              description="Interaksi antar peserta didik tidak bersifat pasif, melainkan terstruktur melalui peran yang saling melengkapi untuk mencapai tujuan pembelajaran yang sama"
            />
          </div>

          {/* Kolom Tengah (Visual Anchor) */}
          <div className="order-first lg:order-0 flex justify-center items-center h-full w-full relative">
            {/* Placeholder untuk Diagram Siklus / Visual (Inti Artistik) */}
            <div className="w-[350px] h-[350px] md:w-[450px] md:h-[450px] bg-white border-8 border-slate-100 rounded-full shadow-2xl flex items-center justify-center p-10">
              <p className="text-center text-xl font-bold text-slate-500 animate-pulse">
                [Image of Coaching Cycle Diagram] [Diagram Siklus Metode
                Pembelajaran]
              </p>
            </div>

            <div className="hidden lg:block absolute w-full h-full border border-dashed border-slate-300 rounded-full animate-spin-slow"></div>
          </div>

          {/* Kolom Kanan (Tahapan Akhir Proses) */}
          <div className="flex flex-col gap-10 lg:mt-24">
            <NobgCard
              borderColor="border-lavender"
              numberColor="text-lavender"
              number="03."
              title="Tanggung Jawab"
              description="Setiap peran membawa tanggung jawab yang nyata, sehingga peserta didik belajar memahami dampak dari kontribusinya terhadap proses belajar bersama"
              textAlign="right"
              borderPosition="right"
            />

            <NobgCard
              borderColor="border-green"
              numberColor="text-green"
              textAlign="right"
              number="04."
              title="Pemahaman Mendalam"
              description="Dengan pembelajaran yang terstruktur, peserta didik dapat memahami konsep secara lebih mendalam dan aplikatif"
              borderPosition="right"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
