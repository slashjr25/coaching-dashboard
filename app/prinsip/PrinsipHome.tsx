import SmallCard from "@/components/ui/SmallCard";

export default function PrinsipHome() {
  return (
    <main className="min-h-max w-full px-6 py-20 lg:py-32 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* === Kiri: Konten Teks (Dibuat lebih rapi) === */}
        <section className="order-2 lg:order-1 max-w-full lg:max-w-none">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-medium font-lora text-slate-900 leading-tight">
            Arah yang membimbing setiap peran
          </h1>
          <h2 className="text-lg md:text-xl my-7 text-slate-700 leading-relaxed">
            Setiap individu memiliki peran dalam proses pembelajaran. Peran
            tersebut dibimbing oleh prinsip yang menekankan **tanggung jawab**,
            **kolaborasi**, serta **akuntabilitas**. Dengan memahami perannya,
            setiap individu dapat berkontribusi secara tepat dan mengembangkan
            kompetensinya secara berkelanjutan.
          </h2>
        </section>

        {/* === Kanan: Kartu Prinsip (Artistik Stacked Hierarchy) === */}
        <section className="order-1 lg:order-2 w-full flex justify-center lg:justify-end">
          {/* Kontainer Vertikal untuk Tumpukan Kartu */}
          <div className="relative w-full max-w-sm md:max-w-md flex flex-col items-center">
            {/* 1. Super Coach (Paling Atas - Warna Kontras/Mewah) */}
            <div className="relative z-4 w-11/12 transform hover:scale-[1.03] transition-transform duration-300">
              <SmallCard
                background="bg-blue-600" // Warna tertinggi
                title="Super Coach"
                description="Super Coach memberikan arahan serta evaluasi mendalam kepada Master Coach."
                bgTop="bg-blue"
              />
            </div>

            {/* 2. Master Coach (Tingkat Kedua - Sedikit tumpang tindih) */}
            <div className="relative z-3 w-full mt-[-30px] md:mt-[-50px] transform hover:scale-[1.03] -rotate-1 transition-transform duration-300 hover:z-4">
              <SmallCard
                background="bg-yellow-500"
                title="Master Coach"
                description="Mengajar materi dan melakukan assessment kepada Coach dan semua siswa."
                bgTop="bg-yellow"
              />
            </div>

            {/* 3. Regular Coach (Tingkat Ketiga - Sedikit tumpang tindih) */}
            <div className="relative z-2 w-11/12 mt-[-30px] md:mt-[-50px] transform hover:scale-[1.03] rotate-1 transition-transform duration-300 hover:z-3">
              <SmallCard
                background="bg-purple-400"
                title="Coach"
                description="Coach membantu Master Coach dalam mengajar serta membimbing siswa lain secara langsung."
                bgTop="bg-lavender"
              />
            </div>

            {/* 4. Coaching Hierarki (Paling Bawah - Konsep Dasar) */}
            <div className="relative z-1 w-full mt-[-30px] md:mt-[-50px] transform hover:scale-[1.03] transition-transform duration-300 hover:z-2">
              <SmallCard
                background="bg-green-600"
                title="Coaching Hirarki"
                description="Fondasi filosofis dan prinsip akuntabilitas yang mendasari seluruh struktur coaching."
                bgTop="bg-green"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
