import SidelineCard from "@/components/ui/SidelineCard";

export default function MetodeHome() {
  return (
    <section className="py-24 md:py-32 min-h-max">
      <div className="max-w-7xl mx-auto px-6">
        {/* --- Header Utama --- */}
        <header className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-7xl font-lora font-medium text-slate-900 leading-tight">
            Pengetahuan dibangun, bukan diberikan
          </h2>
        </header>

        {/* --- Kontainer Vertical Ladder --- */}
        <div className="relative max-w-4xl mx-auto">
          {/* Spine Vertikal dan Panah Penanda */}
          {/* Garis Vertikal Utama */}
          <div className="absolute left-1/2 w-1 h-full bg-orange transform -translate-x-1/2 hidden md:block"></div>

          <div className="flex flex-col md:gap-18 gap-5">
            <SidelineCard
              number="01"
              title="Penentuan Arah"
              description="Super Coach menetapkan tema dan tujuan pembelajaran kepada Master Coach"
              position="right"
              bgColor="bg-blue"
              borderColor="border-blue"
              hasNumber = {true}
              hasGrid = {true}
            />
            <SidelineCard
              number="02"
              title="Konstruksi Pengetahuan"
              description="Master Coach menyusun dan mengembangkan materi pembelajaran secara mandiri berdasarkan tema yang ditetapkan"
              position="left"
              bgColor="bg-yellow"
              borderColor="border-yellow"
              hasNumber = {true}
              hasGrid = {true}
            />
            <SidelineCard
              number="03"
              title="Eksplorasi"
              description="Materi disampaikan dan didiskusikan bersama secara kolaboratif"
              position="right"
              bgColor="bg-lavender"
              borderColor="border-lavender"
              hasNumber = {true}
              hasGrid = {true}
            />
            <SidelineCard
              number="04"
              title="Assessment"
              description="Bertujuan untuk mengukur kompetensi siswa dalam berbagai aspek"
              position="left"
              bgColor="bg-green"
              borderColor="border-green"
              hasNumber = {true}
              hasGrid = {true}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
