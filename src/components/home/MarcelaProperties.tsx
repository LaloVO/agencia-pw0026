import { Link } from 'react-router-dom';
import PropertyCard from '@/components/PropertyCard';
import { useProperties } from '@/hooks/useProperties';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const SkeletonCard = () => (
  <div className="min-w-[85vw] md:min-w-[40vw] animate-pulse snap-center backdrop-blur-xl bg-white/20 border border-white/30 p-5 rounded-[2.5rem]">
    <div className="aspect-[16/10] mb-5 rounded-[1.75rem] bg-[#2F3B54]/5" />
    <div className="h-6 bg-[#2F3B54]/10 rounded w-3/4 mb-3" />
    <div className="h-4 bg-[#2F3B54]/5 rounded w-1/2" />
  </div>
);

const MarcelaProperties = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { properties, isLoading } = useProperties({ limit: 6 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="propiedades" ref={sectionRef} className="py-24 bg-[#FAF8F5]">
      <div className="px-6 md:px-12 mb-16 flex justify-between items-end max-w-7xl mx-auto w-full">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#B23B44] font-semibold font-sans">
            Catálogo Boutique
          </span>
          <h2
            className={`font-serif text-3xl md:text-5xl text-[#2F3B54] mt-2 leading-tight transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            Propiedades exclusivas
          </h2>
        </div>
        <Link
          to="/mapa"
          className={`hidden md:flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B23B44] hover:text-[#2F3B54] transition-all duration-300 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span>Ver todo el inventario</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Horizontal Carousel */}
      <div className="flex overflow-x-auto gap-8 px-6 md:px-12 pb-10 snap-x hide-scrollbar max-w-[100vw]">
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => <SkeletonCard key={i} />)
          : properties.map((property, index) => (
              <div
                key={property.id}
                className={`transition-all duration-1000 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <PropertyCard property={property} />
              </div>
            ))}
      </div>

      <div className="px-6 md:hidden mt-8 text-center">
        <Link
          to="/mapa"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest bg-[#B23B44] text-[#FAF8F5] px-6 py-3 rounded-full hover:bg-[#2F3B54] transition-all duration-300 shadow"
        >
          <span>Ver todo el inventario</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export default MarcelaProperties;
