import SidelineCard from "@/components/ui/SidelineCard";

export default function PrinsipPage() {
  return (
    <main className="absolute inset-0 -z-10 h-max w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]">
      <section className="w-full px-6 py-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[auto_1fr_1fr] gap-16 items-start">
          <div className="hidden md:block w-1 h-full bg-slate-300 mt-2"></div>

          <h1 className="text-4xl md:text-5xl font-lora leading-tight text-text max-w-sm">
            Mengapa Coaching Menjadi Pilihan Dalam Proses Belajar
          </h1>

          <div className="flex flex-col gap-8 text-text text-lg leading-relaxed">
            <p>
              Coaching dalam pembelajaran adalah pendekatan yang berfokus pada
              pengembangan potensi individu melalui proses kolaboratif antara
              Coach dan Coachee (individu yang dibimbing).
            </p>

            <p>
              Prinsip prinsip utama dalama Coaching meliputi kesadaran, tanggung
              jawab, dan percaya diri. Kesadaran mengacu pada pemahaman diri
              Coachee mengenai situasi, perasaan, dan perilaku mereka. Tanggung
              jawab berarti Coachee mengambil alih kendali atas tindakan dan
              keputusan mereka. Percaya diri adalah keyakinan Coachee terhadap
              kemampuan mereka untuk mencapai tujuan yang ditetapkan.Dengan
              menerapkan prinsip-prinsip ini, Coaching dapat menjadi alat yang
              efektif dalam meningkatkan kualitas pembelajaran dan pengembangan
              individu dalam konteks pendidikan.
            </p>
            <p>
              Dengan menerapkan prinsip-prinsip ini, Coaching dapat menjadi alat
              yang efektif dalam meningkatkan kualitas pembelajaran dan
              pengembangan individu dalam konteks pendidikan.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full px-6 py-10">
        <header className="max-w-5xl mx-auto text-center flex flex-col gap-12 items-center">
          <h1 className="text-3xl md:text-5xl font-lora leading-tight text-text max-w-md">
            Peran guru sebagai Super Coach
          </h1>
          <p className="text-text text-lg leading-relaxed">
            Guru sebagai Super Coach membimbing, menginspirasi, dan
            memfasilitasi perkembangan peserta didik. Super Coach juga menuntut
            guru untuk jadi pendengar yahg aktif dan responsif terhadap
            kebutuhan serta pemikiran siswa. Guru harus mampu memberikan
            pertanyaan yang menantang agar siswa dapat berpikir lebih kritis dan
            analitis, sekaligus mendukung mereka dalam mengeksplorasi berbagai
            perspektif sebelum mencapai kesimpulan
          </p>
        </header>
        <div className="max-w-5xl mx-auto justify-center flex flex-wrap gap-10 mt-10">
          <SidelineCard
            title="Kecerdasan emosional"
            description="guru harus mampu memahami kondisi emosional dan psikologis siswa agar bisa memeberikan bimbingan yag tepat"
            bgColor="bg-blue"
            borderColor="border-blue"
          />
          <SidelineCard
            title="Mendengar aktif"
            description="Mendengar dengan empati dan tanpa menghakimi adalah kunci utama dalam membangun hubungan positif dengan peserta didik"
            position="right"
            bgColor="bg-yellow"
            borderColor="border-yellow"
          />
          <SidelineCard
            title="Pertanyaan reflektif"
            description="Mendengar dengan empati dan tanpa menghakimi adalah kunci utama dalam membangun hubungan positif dengan peserta didik"
            position="left"
            bgColor="bg-lavender"
            borderColor="border-lavender"
          />
          <SidelineCard
            title="Memeberikan umpan balik"
            description="umpan balik yang diberikan harus bersifat membangun, spesifik, dan mendorong pertumbuhan"
            position="right"
            bgColor="bg-green"
            borderColor="border-green"
          />
          <SidelineCard
            title="Fokus pada individu"
            description="guru harus mampu untuk mengidentifikasi kelebihan siswa dan membangun kepercayaan diri mereka"
            position="left"
            bgColor="bg-navy"
            borderColor="border-navy"
          />
        </div>
      </section>
      <section className="w-full px-6 py-28">
  <div className="max-w-6xl mx-auto flex flex-col items-center gap-20">

    {/* Judul */}
    <div className="text-center max-w-2xl">
      <h1 className="text-4xl md:text-5xl font-lora text-text mb-6">
        Master Coach
      </h1>
      <p className="text-lg text-text/80 leading-relaxed">
        Master Coach berperan sebagai pusat pembelajaran yang menuntun proses
        berpikir, refleksi, dan pertumbuhan peserta didik. Perannya bukan
        sebagai sumber jawaban, melainkan sebagai penopang arah dan kualitas
        proses belajar.
      </p>
    </div>

    {/* Area Radial */}
    <div className="relative w-[420px] h-[420px] hidden md:flex items-center justify-center">

      {/* Lingkaran tengah */}
      <div className="
        absolute z-10
        w-48 h-48 rounded-full 
        bg-white border border-text/20 
        shadow-xl
        flex items-center justify-center text-center px-6
      ">
        <p className="text-text font-medium leading-snug">
          Pusat Peran <br /> Master Coach
        </p>
      </div>

      {/* Orbit ring */}
      <div className="absolute inset-0 rounded-full border border-dashed border-text/20"></div>

      {/* Node kompetensi */}
      {[
        { label: "Kompetensi\nAkademik", style: "top-0 left-1/2 -translate-x-1/2" },
        { label: "Keterampilan\nKomunikasi", style: "top-1/2 right-0 -translate-y-1/2" },
        { label: "Kepemimpinan\nManajerial", style: "bottom-0 left-1/2 -translate-x-1/2" },
        { label: "Kecerdasan\nEmosional", style: "top-1/2 left-0 -translate-y-1/2" },
      ].map((item, i) => (
        <div
          key={i}
          className={`absolute ${item.style} w-36`}
        >
          <div className="
            bg-white border border-text/10 
            rounded-xl px-4 py-3 
            text-center text-sm
            shadow-md
            hover:shadow-lg
            transition
          ">
            {item.label.split("\n").map((t, i) => (
              <span key={i} className="block">{t}</span>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Fallback mobile */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:hidden">
      {[
        "Kompetensi Akademik",
        "Keterampilan Komunikasi",
        "Kepemimpinan dan Manajerial",
        "Kecerdasan Emosional",
      ].map((item, i) => (
        <div key={i} className="border rounded-xl px-6 py-4 bg-white">
          {item}
        </div>
      ))}
    </div>

  </div>
</section>

    </main>
  );
}
