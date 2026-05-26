import { useEffect, useRef, useState } from 'react';
import { Home, FileCheck, Hammer, BadgePercent } from 'lucide-react';

interface ServiceItem {
  icon: React.ElementType;
  num: string;
  title: string;
  desc: string;
  color: string;
}

const MarcelaServices = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  const services: ServiceItem[] = [
    {
      icon: Home,
      num: '01',
      title: 'Compra, Venta y Renta',
      desc: 'Asesoría y mediación profesional en operaciones inmobiliarias residenciales y comerciales en Coahuila. Garantizamos transacciones rápidas, seguras y transparentes.',
      color: 'bg-indigo-500/10 text-indigo-600',
    },
    {
      icon: FileCheck,
      num: '02',
      title: 'Gestoría de Trámites Oficiales',
      desc: 'Gestionamos y avanzamos trámites de crédito Infonavit, FOVISSSTE y bancarios. Guiamos a las familias en cada paso del proceso de forma clara e integral, totalmente gratis.',
      color: 'bg-rose-500/10 text-rose-600',
    },
    {
      icon: Hammer,
      num: '03',
      title: 'Flipping & Inversión',
      desc: 'Especialistas en la adquisición de viviendas vandalizadas o deterioradas, su renovación completa de alta calidad y posterior comercialización para generar rendimientos excepcionales.',
      color: 'bg-amber-500/10 text-amber-600',
    },
    {
      icon: BadgePercent,
      num: '04',
      title: 'Valuación Profesional',
      desc: 'Realizamos análisis de mercado y valuación de inmuebles para determinar el precio comercial exacto. Vende o renta al valor justo maximizando tu rentabilidad.',
      color: 'bg-teal-500/10 text-teal-600',
    },
  ];

  return (
    <section id="servicios" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-[#2F3B54]/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-[#B23B44]/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B23B44] font-semibold font-sans">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#2F3B54] mt-3 leading-tight">
            Asesoría integral adaptada a tus necesidades
          </h2>
          <div className="w-16 h-1 bg-[#B23B44]/80 mx-auto mt-6 rounded-full" />
        </div>

        {/* Bento-like Grid of Services */}
        <div
          ref={ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative backdrop-blur-xl bg-white/40 border border-white/60 p-8 rounded-[2rem] shadow-[0_15px_35px_-10px_rgba(47,59,84,0.06)] hover:shadow-[0_25px_50px_-12px_rgba(47,59,84,0.12)] hover:bg-white/70 hover:scale-[1.03] transition-all duration-500 flex flex-col justify-between h-[350px] overflow-hidden"
              >
                {/* Background light gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-[#FAF8F5]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-4 rounded-2xl ${service.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-inner`}>
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-4xl font-serif text-[#2F3B54]/10 select-none transition-colors duration-500 group-hover:text-[#B23B44]/15">
                      {service.num}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-[#2F3B54] mb-4 group-hover:text-[#B23B44] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#2F3B54]/75 leading-relaxed font-sans font-light">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#B23B44] uppercase tracking-wider group-hover:translate-x-1.5 transition-transform duration-300 cursor-pointer">
                  <span>Saber más</span>
                  <span className="text-lg leading-none">→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MarcelaServices;
