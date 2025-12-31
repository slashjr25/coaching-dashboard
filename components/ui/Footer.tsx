

export default function Footer() {
  return (
    <footer className="w-full bg-slate-900 text-white px-6 py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-16 items-start">

        {/* === KOLOM KIRI === */}
        <main className="flex flex-col gap-16">

          {/* Slogan & CTA */}
          <section className="flex flex-col gap-8 max-w-xl">
            <h1 className="text-4xl md:text-5xl font-lora font-light leading-tight">
              Tak hanya belajar,
              <br />
              tetapi membentuk cara berpikir.
            </h1>

          </section>
        </main>

        {/* === DIVIDER === */}
        <div className="hidden md:block w-1 bg-white/10 self-stretch"></div>

        {/* === KOLOM KANAN === */}
        <main className="flex flex-col gap-12 max-w-xl">

          <section>
            <h2 className="font-lora text-2xl mb-6">
              Tentang Kami
            </h2>
            <p className="text-white leading-relaxed">
              Belajar adalah proses yang tak terpisahkan dari kehidupan,
              namun tidak semua individu memiliki pendekatan yang tepat
              untuk belajar secara efektif dan berkesinambungan. Metode ini
              dikembangkan untuk mendorong peran aktif, tanggung jawab, dan
              cara berpikir melalui pembelajaran yang terstruktur dan
              kolaboratif.
            </p>
          </section>

          <section className="text-sm text-white/60">
            <p>© 2025 Coaching Hirarki</p>
            <p className="mt-2">
              Moh Rizki Afandi
            </p>
          </section>
        </main>

      </div>
    </footer>
  );
}
