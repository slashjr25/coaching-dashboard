import SidelineCard from "@/components/ui/SidelineCard";

export default function MetodePembelajaranPage() {
  return (
    <main className="absolute inset-0 -z-10 h-max w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]">
      {/* Hero Section */}
      <section className="w-full px-6 py-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[auto_1fr_1fr] gap-16 items-start">
          <div className="hidden md:block w-1 h-full bg-slate-300 mt-2"></div>

          <h1 className="text-4xl md:text-5xl font-lora leading-tight text-text max-w-sm">
            Metode Pembelajaran Berbasis Coaching
          </h1>

          <div className="flex flex-col gap-8 text-text text-lg leading-relaxed">
            <p>
              Metode pembelajaran ini menggunakan pendekatan{" "}
              <strong>Coaching Hierarchy</strong> yang terdiri dari tiga peran
              utama: <strong>Super Coach</strong> (Guru),{" "}
              <strong>Master Coach</strong> (Siswa Pilihan), dan{" "}
              <strong>Coach</strong> (Siswa Pendamping).
            </p>

            <p>
              Sistem ini dirancang untuk membangun kemandirian belajar, mengasah
              kemampuan kepemimpinan, serta menciptakan pembelajaran yang
              kolaboratif dan bertanggung jawab. Setiap peran memiliki tugas dan
              tanggung jawab yang berbeda dalam proses pembelajaran.
            </p>
          </div>
        </div>
      </section>

      {/* Hierarki Peran */}
      <section className="w-full px-6 py-10">
        <header className="max-w-5xl mx-auto text-center flex flex-col gap-12 items-center">
          <h1 className="text-3xl md:text-5xl font-lora leading-tight text-text max-w-lg">
            Hierarki Peran dalam Pembelajaran
          </h1>
        </header>

        {/* Super Coach */}
        <div className="max-w-5xl mx-auto mt-16">
          <div className="bg-navy/10 border-l-4 border-navy rounded-r-xl p-8 mb-8">
            <h2 className="text-2xl font-lora text-navy mb-4 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-navy text-white flex items-center justify-center text-lg font-bold">
                1
              </span>
              Super Coach (Guru)
            </h2>
            <p className="text-text text-lg leading-relaxed mb-4">
              Guru berperan sebagai Super Coach yang bertanggung jawab atas arah
              dan kualitas pembelajaran secara keseluruhan.
            </p>
            <ul className="list-disc list-inside text-text space-y-2">
              <li>
                Menentukan tema/topik pembelajaran (contoh: Routing di React)
              </li>
              <li>Memilih dan menunjuk siswa sebagai Master Coach</li>
              <li>
                Melakukan assessment langsung kepada Master Coach dengan level
                tertinggi
              </li>
              <li>Tidak terlibat dalam assessment siswa biasa maupun Coach</li>
            </ul>
          </div>

          {/* Master Coach */}
          <div className="bg-blue/10 border-l-4 border-blue rounded-r-xl p-8 mb-8">
            <h2 className="text-2xl font-lora text-blue mb-4 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-blue text-white flex items-center justify-center text-lg font-bold">
                2
              </span>
              Master Coach (Siswa Pilihan)
            </h2>
            <p className="text-text text-lg leading-relaxed mb-4">
              Master Coach adalah siswa yang dipilih oleh guru karena memiliki
              kemampuan di atas rata-rata. Posisi ini bersifat tetap selama
              periode pembelajaran.
            </p>
            <ul className="list-disc list-inside text-text space-y-2">
              <li>
                Mencari dan meriset materi pembelajaran sesuai tema yang
                diberikan Super Coach
              </li>
              <li>Menyusun materi pembelajaran secara sistematis</li>
              <li>Membuat presentasi (PPT) untuk penyampaian materi</li>
              <li>
                Menjelaskan materi kepada siswa lainnya (sebagai pengajar utama)
              </li>
              <li>Bertanggung jawab penuh atas ketertiban dan kondisi kelas</li>
              <li>
                Melakukan assessment kepada Coach dengan level yang lebih tinggi
              </li>
              <li>Bersama Coach, menilai dan meng-assessment siswa biasa</li>
            </ul>
          </div>

          {/* Coach */}
          <div className="bg-green/10 border-l-4 border-green rounded-r-xl p-8 mb-8">
            <h2 className="text-2xl font-lora text-green mb-4 flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-green text-white flex items-center justify-center text-lg font-bold">
                3
              </span>
              Coach (Siswa Pendamping)
            </h2>
            <p className="text-text text-lg leading-relaxed mb-4">
              Coach adalah siswa yang bertugas membantu Master Coach dalam
              proses pembelajaran. Posisi Coach berganti-ganti setiap
              materi/topik baru.
            </p>
            <ul className="list-disc list-inside text-text space-y-2">
              <li>
                Membantu Master Coach dalam penyampaian materi di hari
                pelaksanaan
              </li>
              <li>
                Bersama Master Coach, menilai dan meng-assessment siswa biasa
              </li>
              <li>
                Di-assessment oleh Master Coach dengan level yang lebih tinggi
                dari siswa biasa
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Alur Pembelajaran */}
      <section className="w-full px-6 py-20 bg-slate-50">
        <header className="max-w-5xl mx-auto text-center flex flex-col gap-8 items-center mb-16">
          <h1 className="text-3xl md:text-5xl font-lora leading-tight text-text">
            Alur Proses Pembelajaran
          </h1>
          <p className="text-text text-lg max-w-2xl">
            Berikut adalah tahapan proses pembelajaran dari persiapan hingga
            assessment akhir
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-300 hidden md:block"></div>

            {/* Step 1 */}
            <div className="flex gap-8 mb-12">
              <div className="hidden md:flex w-16 h-16 rounded-full bg-navy text-white items-center justify-center text-xl font-bold shrink-0 z-10">
                1
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md flex-1">
                <h3 className="text-xl font-semibold text-navy mb-2">
                  Penentuan Tema
                </h3>
                <p className="text-text">
                  Super Coach (Guru) menentukan tema pembelajaran untuk
                  pertemuan tersebut
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex gap-8 mb-12">
              <div className="hidden md:flex w-16 h-16 rounded-full bg-blue text-white items-center justify-center text-xl font-bold shrink-0 z-10">
                2
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md flex-1">
                <h3 className="text-xl font-semibold text-blue mb-2">
                  Persiapan Materi
                </h3>
                <p className="text-text">
                  Master Coach mencari, menyusun materi, dan membuat presentasi
                  (PPT)
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex gap-8 mb-12">
              <div className="hidden md:flex w-16 h-16 rounded-full bg-lavender text-white items-center justify-center text-xl font-bold shrink-0 z-10">
                3
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md flex-1">
                <h3 className="text-xl font-semibold text-lavender mb-2">
                  Penyampaian Materi
                </h3>
                <p className="text-text">
                  Master Coach menjelaskan materi dibantu oleh Coach kepada
                  seluruh siswa
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex gap-8 mb-12">
              <div className="hidden md:flex w-16 h-16 rounded-full bg-yellow text-text items-center justify-center text-xl font-bold shrink-0 z-10">
                4
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md flex-1">
                <h3 className="text-xl font-semibold text-yellow mb-2">
                  Assessment Siswa
                </h3>
                <p className="text-text">
                  Master Coach dan Coach melakukan assessment terhadap siswa
                  biasa
                </p>
              </div>
            </div>

            {/* Step 5 */}
            <div className="flex gap-8 mb-12">
              <div className="hidden md:flex w-16 h-16 rounded-full bg-green text-white items-center justify-center text-xl font-bold shrink-0 z-10">
                5
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md flex-1">
                <h3 className="text-xl font-semibold text-green mb-2">
                  Assessment Coach
                </h3>
                <p className="text-text">
                  Master Coach meng-assessment Coach dengan level yang lebih
                  tinggi
                </p>
              </div>
            </div>

            {/* Step 6 */}
            <div className="flex gap-8">
              <div className="hidden md:flex w-16 h-16 rounded-full bg-navy text-white items-center justify-center text-xl font-bold shrink-0 z-10">
                6
              </div>
              <div className="bg-white rounded-xl p-6 shadow-md flex-1">
                <h3 className="text-xl font-semibold text-navy mb-2">
                  Assessment Master Coach
                </h3>
                <p className="text-text">
                  Super Coach (Guru) meng-assessment Master Coach dengan level
                  tertinggi
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Level */}
      <section className="w-full px-6 py-20">
        <header className="max-w-5xl mx-auto text-center flex flex-col gap-8 items-center mb-12">
          <h1 className="text-3xl md:text-5xl font-lora leading-tight text-text">
            Tingkatan Assessment
          </h1>
        </header>

        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8">
          <SidelineCard
            title="Level Siswa"
            description="Assessment dasar untuk mengukur pemahaman materi yang telah disampaikan. Dinilai oleh Master Coach dan Coach."
            bgColor="bg-yellow"
            borderColor="border-yellow"
          />
          <SidelineCard
            title="Level Coach"
            description="Assessment dengan tingkat kesulitan lebih tinggi. Coach harus menunjukkan pemahaman mendalam tentang materi. Dinilai oleh Master Coach."
            position="right"
            bgColor="bg-green"
            borderColor="border-green"
          />
          <SidelineCard
            title="Level Master Coach"
            description="Assessment dengan level tertinggi. Master Coach harus menguasai materi secara komprehensif dan mampu menjelaskan dengan baik. Dinilai langsung oleh Super Coach (Guru)."
            position="left"
            bgColor="bg-navy"
            borderColor="border-navy"
          />
        </div>
      </section>
    </main>
  );
}
