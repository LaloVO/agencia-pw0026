import { useSiteUser } from '@/hooks/useSiteUser';
import { MessageSquare, Mail, Phone, Calendar } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const MarcelaProfile = () => {
  const { user } = useSiteUser();
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const advisorName = user?.nombre_usuario || 'Marcela Gámez';
  const advisorEmail = user?.email_usuario || 'contacto@inmobiliariaintegral.com';
  const advisorPhone = user?.telefono_usuario || '8442791434';
  const advisorImage = user?.imagen_perfil_usuario || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop';

  // Format WhatsApp Link
  const cleanedPhone = advisorPhone.replace(/\D/g, '');
  const finalPhone = cleanedPhone.startsWith('52') ? cleanedPhone : `52${cleanedPhone}`;
  const whatsappMsg = encodeURIComponent('Hola Marcela, vi tu sitio web y me gustaría recibir asesoría inmobiliaria.');
  const whatsappUrl = `https://wa.me/${finalPhone}?text=${whatsappMsg}`;

  return (
    <section id="perfil" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      {/* Abstract Design Elements */}
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-[#B23B44]/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-[#2F3B54]/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {/* LEFT: Portrait Image with Overlapping Accents */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Soft decorative background block */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#2F3B54]/10 to-[#B23B44]/10 rounded-[3rem] transform -rotate-3 scale-95 opacity-70 blur-sm pointer-events-none" />
            
            {/* The circular elegant portrait */}
            <div className="w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] md:w-[400px] md:h-[400px] rounded-full border-[8px] border-[#FAF8F5] bg-white shadow-[0_20px_50px_rgba(47,59,84,0.12)] overflow-hidden relative group">
              <img
                src={advisorImage}
                alt={advisorName}
                className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
              />
              
              {/* Floating Stamp badge */}
              <div className="absolute bottom-6 right-6 bg-[#B23B44] text-[#FAF8F5] p-3.5 rounded-full shadow-lg border border-white/20 animate-bounce">
                <Calendar className="w-5 h-5 stroke-[2]" />
              </div>
            </div>
          </div>

          {/* RIGHT: Content, Bio and CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <span className="text-xs uppercase tracking-widest text-[#B23B44] font-semibold font-sans mb-3">
              Asesor Inmobiliario Oficial
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#2F3B54] mb-2 leading-tight">
              {advisorName}
            </h2>
            <p className="text-sm font-sans font-medium text-[#2F3B54]/60 uppercase tracking-widest mb-6">
              Saltillo & Ramos Arizpe
            </p>

            {/* Custom Bio in Spanish */}
            <div className="w-12 h-1 bg-[#B23B44]/80 mb-6 rounded-full" />
            <p className="text-base text-[#2F3B54]/85 leading-relaxed font-sans font-light mb-8 max-w-xl">
              Especialista en la gestión integral de trámites y créditos habitacionales (Infonavit y bancarios) y en proyectos de flipping inmobiliario en Coahuila. Comprometida en guiar y proteger los sueños de cada familia coahuilense para que obtengan su patrimonio de forma totalmente transparente y segura. Mi misión es convertir tus metas de vivienda o inversión en una realidad libre de contratiempos.
            </p>

            {/* Quick Contact Info Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 w-full max-w-md">
              <div className="flex items-center gap-3 py-2 px-4 rounded-full bg-white/50 border border-white/80 shadow-sm">
                <Phone className="w-4 h-4 text-[#B23B44] flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-[#2F3B54]/80 font-sans">{advisorPhone}</span>
              </div>
              <div className="flex items-center gap-3 py-2 px-4 rounded-full bg-white/50 border border-white/80 shadow-sm truncate">
                <Mail className="w-4 h-4 text-[#B23B44] flex-shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-[#2F3B54]/80 font-sans truncate">{advisorEmail}</span>
              </div>
            </div>

            {/* WhatsApp CTA Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-full bg-[#B23B44] text-[#FAF8F5] px-8 py-4 font-sans font-bold uppercase text-xs tracking-widest shadow-[0_15px_30px_rgba(178,59,68,0.25)] hover:bg-[#2F3B54] hover:shadow-[0_15px_30px_rgba(47,59,84,0.25)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2.5"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Platicar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarcelaProfile;
