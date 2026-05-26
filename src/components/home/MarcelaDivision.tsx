import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const MarcelaDivision = () => {
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null);
  const navigate = useNavigate();

  // Dynamic clip-paths based on hover state
  const getLeftClipPath = () => {
    if (hoveredSide === 'left') return 'polygon(0 0, 68% 0, 48% 100%, 0 100%)';
    if (hoveredSide === 'right') return 'polygon(0 0, 52% 0, 32% 100%, 0 100%)';
    return 'polygon(0 0, 60% 0, 40% 100%, 0 100%)';
  };

  const getRightClipPath = () => {
    if (hoveredSide === 'left') return 'polygon(68% 0, 100% 0, 100% 100%, 48% 100%)';
    if (hoveredSide === 'right') return 'polygon(52% 0, 100% 0, 100% 100%, 32% 100%)';
    return 'polygon(60% 0, 100% 0, 100% 100%, 40% 100%)';
  };

  return (
    <section id="masaroca" className="relative w-full h-[600px] bg-[#FAF8F5] overflow-hidden select-none hidden md:block">
      {/* LEFT PANEL: Buyers / Renters */}
      <div
        className="absolute inset-0 w-full h-full transition-all duration-700 ease-out-quint cursor-pointer"
        style={{
          clipPath: getLeftClipPath(),
          zIndex: hoveredSide === 'left' ? 2 : 1,
        }}
        onMouseEnter={() => setHoveredSide('left')}
        onMouseLeave={() => setHoveredSide(null)}
        onClick={() => navigate('/mapa')}
      >
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2560&auto=format&fit=crop')`,
            transform: hoveredSide === 'left' ? 'scale(1.05)' : 'scale(1)',
          }}
        />
        <div className="absolute inset-0 bg-[#2F3B54]/75 mix-blend-multiply" />
        
        {/* Content Left */}
        <div className="absolute inset-y-0 left-0 w-[45%] flex flex-col justify-center pl-16 lg:pl-24 text-white z-10">
          <span className="text-xs uppercase tracking-widest text-[#B23B44] font-semibold mb-3 font-sans">
            Comprar o Rentar
          </span>
          <h3 className="text-3xl lg:text-5xl font-serif font-bold leading-tight mb-4 text-[#FAF8F5]">
            Encuentra tu próximo hogar
          </h3>
          <p className="text-sm text-[#FAF8F5]/80 font-sans font-light mb-8 max-w-sm">
            Explora nuestro catálogo de propiedades residenciales y comerciales en Ramos Arizpe y Saltillo.
          </p>
          <button className="self-start group rounded-full border border-white/50 bg-white/10 hover:bg-[#B23B44] hover:border-transparent px-6 py-3 text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center gap-2">
            Ver Catálogo
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: Sellers / Investors */}
      <div
        className="absolute inset-0 w-full h-full transition-all duration-700 ease-out-quint cursor-pointer"
        style={{
          clipPath: getRightClipPath(),
          zIndex: hoveredSide === 'right' ? 2 : 1,
        }}
        onMouseEnter={() => setHoveredSide('right')}
        onMouseLeave={() => setHoveredSide(null)}
        onClick={() => navigate('/solicita-inmueble')}
      >
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2689&auto=format&fit=crop')`,
            transform: hoveredSide === 'right' ? 'scale(1.05)' : 'scale(1)',
          }}
        />
        <div className="absolute inset-0 bg-[#181512]/80 mix-blend-multiply" />

        {/* Content Right */}
        <div className="absolute inset-y-0 right-0 w-[45%] flex flex-col justify-center pr-16 lg:pr-24 text-white z-10 text-right items-end">
          <span className="text-xs uppercase tracking-widest text-[#B23B44] font-semibold mb-3 font-sans">
            Vender o Traspasar
          </span>
          <h3 className="text-3xl lg:text-5xl font-serif font-bold leading-tight mb-4 text-[#FAF8F5]">
            Maximiza el valor de tu propiedad
          </h3>
          <p className="text-sm text-[#FAF8F5]/80 font-sans font-light mb-8 max-w-sm">
            Vende rápido con asesoría integral, remodelación flipping o gestoría legal y de Infonavit experta.
          </p>
          <button className="group rounded-full border border-white/50 bg-white/10 hover:bg-[#B23B44] hover:border-transparent px-6 py-3 text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex flex-row-reverse items-center gap-2">
            Iniciar Trámite
            <ChevronRight className="w-4 h-4 group-hover:-translate-x-1 rotate-180 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default MarcelaDivision;
