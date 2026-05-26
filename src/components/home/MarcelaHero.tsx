import { Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MarcelaHero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/mapa?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/mapa');
    }
  };

  return (
    <header className="relative w-full h-screen overflow-hidden flex flex-col justify-center items-start px-6 md:px-16 lg:px-24">
      {/* Background Image with Parallax and Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-[120%] bg-cover bg-center transition-transform duration-700 ease-out"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2570&auto=format&fit=crop')`,
            transform: `translateY(${scrollY * 0.3}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#2F3B54]/90 via-[#2F3B54]/60 to-transparent" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-5xl text-left mt-12">
        <div className="mb-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#FAF8F5]/95 text-xs font-sans uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-[#B23B44] animate-pulse"></span>
          Boutique Real Estate & Gestoría
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-[#FAF8F5] leading-[1.1] mb-6 tracking-tight drop-shadow-xl">
          <span
            className={`block transition-all duration-1000 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            Seguimos trabajando
          </span>
          <span
            className={`block italic font-light text-[#FAF8F5]/90 transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`}
          >
            por tus sueños.
          </span>
        </h1>

        <p
          className={`font-sans text-base sm:text-lg lg:text-xl text-[#FAF8F5]/85 max-w-2xl mb-10 leading-relaxed drop-shadow transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          Encuentra tu hogar ideal o impulsa tus inversiones en Ramos Arizpe y Saltillo. Asesoría integral y gestoría de trámites oficiales sin costo.
        </p>

        {/* Search Bar - Floating Capsule */}
        <form
          onSubmit={handleSearch}
          className={`w-full max-w-2xl bg-white/20 backdrop-blur-xl border border-white/30 p-2 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-row items-center gap-2 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          <div className="flex-1 flex items-center bg-[#FAF8F5]/95 backdrop-blur-md rounded-full px-5 py-3 border border-white/50">
            <Search className="w-5 h-5 text-[#2F3B54]/60 mr-2.5 flex-shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="¿Qué zona o tipo de propiedad buscas?"
              className="bg-transparent w-full outline-none text-[#2F3B54] placeholder-[#2F3B54]/50 font-sans text-sm md:text-base border-none p-0 focus:ring-0 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-6 sm:px-8 py-3 rounded-full bg-[#B23B44] text-[#FAF8F5] font-sans font-medium uppercase text-xs tracking-wider hover:bg-[#B23B44]/90 hover:scale-105 active:scale-95 transition-all duration-300 flex-shrink-0 shadow-lg"
          >
            Buscar
          </button>
        </form>
      </div>

      {/* Decorative Wave/Bottom Shadow */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FAF8F5] to-transparent pointer-events-none z-10" />
    </header>
  );
};

export default MarcelaHero;
