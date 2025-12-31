interface SnippetCardProps {
  title: string;
  description: string;
}

export default function SnippetCard({ title, description }: SnippetCardProps) {
  return (
    // Wrapper utama dengan rotasi ringan dan warna kertas off-white (bg-amber-50)
    <div className="relative w-full max-w-sm mx-auto my-6">

        {/* --- Layer Bayangan / Kertas Kedua (Untuk Efek Kedalaman) --- */}
        {/* Diletakkan di belakang, diputar lebih jauh untuk ilusi tumpukan */}
        <div 
            className="absolute inset-0 bg-yellow-100/70 border border-amber-200 
                       rounded-lg transform rotate-[-2.5deg] -z-10 shadow-lg"
            aria-hidden="true" 
        />

        {/* --- Kartu Utama (Kertas Teratas) --- */}
        <div 
            className="bg-amber-50 shadow-xl p-6 relative rounded-lg 
                       border-t-4 border-indigo-500/80 transform rotate-[1.5deg] transition-transform 
                       hover:shadow-2xl hover:rotate-0 duration-300 z-10"
        >
            {/* Judul: Tetap menggunakan font serif untuk konsistensi branding */}
            <h3 className="font-serif text-2xl font-bold text-slate-900 mb-3">
              {title}
            </h3>
            
            {/* Deskripsi: Font lebih kecil dan santai */}
            <p className="text-base text-slate-700 leading-relaxed">
              {description}
            </p>
        </div>
        
    </div>
  );
}
