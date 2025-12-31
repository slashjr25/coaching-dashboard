import SidelineCard from "@/components/ui/SidelineCard";

export default function ManfaatPage() {
  return (
    <main className="absolute inset-0 -z-10 h-max w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]">
      {/* Hero Section */}
      <section className="w-full px-6 py-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[auto_1fr_1fr] gap-16 items-start">
          <div className="hidden md:block w-1 h-full bg-slate-300 mt-2"></div>

          <h1 className="text-4xl md:text-5xl font-lora leading-tight text-text max-w-sm">
            Manfaat Metode Pembelajaran Coaching
          </h1>

          <div className="flex flex-col gap-8 text-text text-lg leading-relaxed">
            <p>
              Metode pembelajaran berbasis Coaching memberikan dampak positif
              yang signifikan bagi semua pihak yang terlibat, mulai dari siswa
              biasa, Coach, Master Coach, hingga Guru sebagai Super Coach.
            </p>

            <p>
              Pendekatan ini tidak hanya berfokus pada transfer ilmu, tetapi
              juga pada pengembangan karakter, kemampuan kepemimpinan, dan
              kemandirian belajar yang akan bermanfaat dalam jangka panjang.
            </p>
          </div>
        </div>
      </section>

      {/* Manfaat untuk Setiap Peran */}
      <section className="w-full px-6 py-10">
        <header className="max-w-5xl mx-auto text-center flex flex-col gap-8 items-center mb-16">
          <h1 className="text-3xl md:text-5xl font-lora leading-tight text-text">
            Manfaat untuk Setiap Peran
          </h1>
        </header>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Manfaat untuk Siswa */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <div className="w-14 h-14 rounded-full bg-yellow/20 flex items-center justify-center mb-6">
              <svg
                className="w-7 h-7 text-yellow"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-lora text-text mb-4">Untuk Siswa</h3>
            <ul className="space-y-3 text-text">
              <li className="flex gap-3">
                <span className="text-yellow">✓</span>
                <span>
                  Pembelajaran lebih relatable karena dijelaskan oleh teman
                  sebaya
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow">✓</span>
                <span>Suasana belajar lebih nyaman dan tidak kaku</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow">✓</span>
                <span>
                  Lebih berani bertanya karena gap usia yang tidak jauh
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow">✓</span>
                <span>
                  Termotivasi untuk meningkatkan kemampuan agar bisa menjadi
                  Coach
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow">✓</span>
                <span>
                  Mendapat perspektif baru dari cara penyampaian teman sejawat
                </span>
              </li>
            </ul>
          </div>

          {/* Manfaat untuk Coach */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <div className="w-14 h-14 rounded-full bg-green/20 flex items-center justify-center mb-6">
              <svg
                className="w-7 h-7 text-green"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-lora text-text mb-4">Untuk Coach</h3>
            <ul className="space-y-3 text-text">
              <li className="flex gap-3">
                <span className="text-green">✓</span>
                <span>Melatih kemampuan teamwork dan kolaborasi</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green">✓</span>
                <span>Belajar cara menyampaikan materi kepada orang lain</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green">✓</span>
                <span>Mengasah kemampuan menilai dan memberikan feedback</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green">✓</span>
                <span>Pengalaman sebagai pendamping pembelajaran</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green">✓</span>
                <span>Kesempatan untuk memahami materi lebih mendalam</span>
              </li>
            </ul>
          </div>

          {/* Manfaat untuk Master Coach */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <div className="w-14 h-14 rounded-full bg-blue/20 flex items-center justify-center mb-6">
              <svg
                className="w-7 h-7 text-blue"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-lora text-text mb-4">
              Untuk Master Coach
            </h3>
            <ul className="space-y-3 text-text">
              <li className="flex gap-3">
                <span className="text-blue">✓</span>
                <span>
                  Melatih kemampuan riset dan menyusun materi pembelajaran
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue">✓</span>
                <span>Mengembangkan skill kepemimpinan dan manajerial</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue">✓</span>
                <span>
                  Bertanggung jawab penuh atas kondisi dan ketertiban kelas
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue">✓</span>
                <span>
                  Kemampuan public speaking dan presentasi yang terasah
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue">✓</span>
                <span>
                  Pemahaman materi yang sangat mendalam karena harus mengajarkan
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue">✓</span>
                <span>
                  Belajar mengelola tim (Coach) dalam penyampaian materi
                </span>
              </li>
            </ul>
          </div>

          {/* Manfaat untuk Guru */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <div className="w-14 h-14 rounded-full bg-navy/20 flex items-center justify-center mb-6">
              <svg
                className="w-7 h-7 text-navy"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-lora text-text mb-4">
              Untuk Guru (Super Coach)
            </h3>
            <ul className="space-y-3 text-text">
              <li className="flex gap-3">
                <span className="text-navy">✓</span>
                <span>Fokus pada pengawasan dan pembimbingan level tinggi</span>
              </li>
              <li className="flex gap-3">
                <span className="text-navy">✓</span>
                <span>
                  Dapat melihat potensi kepemimpinan siswa secara langsung
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-navy">✓</span>
                <span>Evaluasi kemampuan Master Coach secara mendalam</span>
              </li>
              <li className="flex gap-3">
                <span className="text-navy">✓</span>
                <span>Membentuk kader-kader pemimpin di dalam kelas</span>
              </li>
              <li className="flex gap-3">
                <span className="text-navy">✓</span>
                <span>Pembelajaran berjalan lebih dinamis dan interaktif</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Manfaat Umum */}
      <section className="w-full px-6 py-20 bg-slate-50">
        <header className="max-w-5xl mx-auto text-center flex flex-col gap-8 items-center mb-12">
          <h1 className="text-3xl md:text-5xl font-lora leading-tight text-text">
            Manfaat Umum Metode Coaching
          </h1>
          <p className="text-text text-lg max-w-2xl">
            Dampak positif yang dirasakan secara keseluruhan dalam proses
            pembelajaran
          </p>
        </header>

        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8">
          <SidelineCard
            title="Kemandirian Belajar"
            description="Siswa terlatih untuk mencari, menyusun, dan memahami materi secara mandiri tanpa bergantung sepenuhnya pada guru."
            bgColor="bg-blue"
            borderColor="border-blue"
          />
          <SidelineCard
            title="Kolaborasi Tim"
            description="Pembelajaran menjadi proses kolaboratif antara Master Coach, Coach, dan siswa yang saling mendukung satu sama lain."
            position="right"
            bgColor="bg-green"
            borderColor="border-green"
          />
          <SidelineCard
            title="Kepemimpinan"
            description="Sistem ini secara alami membentuk jiwa kepemimpinan pada Master Coach dan Coach melalui tanggung jawab yang diberikan."
            position="left"
            bgColor="bg-yellow"
            borderColor="border-yellow"
          />
          <SidelineCard
            title="Tanggung Jawab"
            description="Setiap peran memiliki tanggung jawab yang jelas, melatih siswa untuk bertanggung jawab atas tugas yang diamanahkan."
            position="right"
            bgColor="bg-lavender"
            borderColor="border-lavender"
          />
          <SidelineCard
            title="Pembelajaran Peer-to-Peer"
            description="Materi yang disampaikan oleh teman sebaya lebih mudah diterima dan menciptakan suasana belajar yang lebih santai."
            position="left"
            bgColor="bg-navy"
            borderColor="border-navy"
          />
          <SidelineCard
            title="Assessment Berjenjang"
            description="Sistem penilaian yang berjenjang memastikan setiap tingkatan memiliki standar dan tantangan yang sesuai dengan perannya."
            position="right"
            bgColor="bg-blue"
            borderColor="border-blue"
          />
        </div>
      </section>

      {/* Dampak Jangka Panjang */}
      <section className="w-full px-6 py-28">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-16">
          <div className="text-center max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-lora text-text mb-6">
              Dampak Jangka Panjang
            </h1>
            <p className="text-lg text-text/80 leading-relaxed">
              Keterampilan yang didapat dari metode coaching tidak hanya
              bermanfaat dalam konteks pembelajaran, tetapi juga akan menjadi
              bekal berharga di dunia kerja dan kehidupan sehari-hari.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {[
              {
                icon: "🎯",
                title: "Problem Solving",
                desc: "Kemampuan menganalisis dan menyelesaikan masalah secara sistematis",
              },
              {
                icon: "🗣️",
                title: "Komunikasi",
                desc: "Skill komunikasi dan public speaking yang terasah",
              },
              {
                icon: "👥",
                title: "Leadership",
                desc: "Jiwa kepemimpinan dan kemampuan mengelola tim",
              },
              {
                icon: "📊",
                title: "Manajemen",
                desc: "Kemampuan mengatur waktu, materi, dan sumber daya",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 shadow-md border border-slate-100 text-center hover:shadow-lg transition"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-semibold text-text mb-2">
                  {item.title}
                </h3>
                <p className="text-text/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
