type Essential = {
  background: string;
  bgTop: string;
  title: string;
  description: string;
};

export default function SmallCard(isi: Essential) {
  return (
    <main
      className={`
        relative group
        max-w-sm w-full min-h-52 
        rounded-2xl flex flex-col overflow-hidden 
        shadow-lg hover:shadow-2xl 
        transition-all duration-500 ease-out
        hover:scale-105 hover:-translate-y-2
        ${isi.background}
        before:absolute before:inset-0 
        before:bg-linear-to-br before:from-white/10 before:to-transparent 
        before:opacity-0 before:transition-opacity before:duration-500
        hover:before:opacity-100
      `}
    >
      {/* Decorative Corner Accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-full transform translate-x-8 -translate-y-8 group-hover:translate-x-6 group-hover:-translate-y-6 transition-transform duration-500"></div>
      
      {/* --- Bagian Atas (Header) --- */}
      <div
        className={`
          relative z-10
          ${isi.bgTop} 
          px-6 py-4 font-lora 
          shadow-lg shadow-black/20
          border-b-2 border-white/10
        `}
      >
        {/* Glow Effect Line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        
        <h1 className="text-2xl font-bold text-white tracking-tight drop-shadow-lg">
          {isi.title}
        </h1>
      </div>
      
      {/* --- Bagian Bawah (Body) --- */}
      <div className="relative z-10 flex-1 px-6 py-5 flex flex-col">
        <h2 className="text-white text-base font-normal leading-relaxed flex-1">
          {isi.description}
        </h2>
      </div>
      
      {/* Aksen Footer dengan Gradient */}
      <div className="relative h-1 w-full bg-linear-to-r from-transparent via-white/30 to-transparent mt-auto">
        <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/60 to-white/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
      </div>

      {/* Subtle Dots Pattern Overlay */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
        backgroundSize: '20px 20px'
      }}></div>
    </main>
  );
}