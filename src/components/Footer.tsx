import { Link } from 'react-router-dom';
import { useSiteUser } from '@/hooks/useSiteUser';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const { site, user } = useSiteUser();
  const brandName = site?.site_name || 'Inmobiliaria Integral';
  const phone = user?.telefono_usuario || '8442791434';
  const email = user?.email_usuario || 'contacto@inmobiliariaintegral.com';

  return (
    <footer className="bg-[#181512] text-[#FAF8F5]/80 pt-20 pb-10 px-6 md:px-12 border-t border-white/5 relative overflow-hidden">
      {/* Decorative Blur stamp */}
      <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#B23B44]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          {/* Brand Col */}
          <div className="md:col-span-5 flex flex-col items-start">
            <Link to="/" className="font-serif text-2xl font-bold tracking-tight text-[#FAF8F5] mb-5 flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#B23B44] inline-block shadow"></span>
              <span>{brandName}</span>
            </Link>
            <p className="font-sans text-sm text-[#FAF8F5]/65 max-w-sm leading-relaxed mb-6">
              Servicios inmobiliarios premium de compra, venta y renta en Coahuila. Especialistas en gestoría de créditos habitacionales Infonavit y flipping de inversión.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-widest text-[#FAF8F5] font-bold font-sans mb-5">
              Navegación
            </h4>
            <ul className="flex flex-col gap-3.5 text-sm font-sans font-light">
              <li>
                <Link to="/" className="hover:text-[#B23B44] transition-colors">Inicio</Link>
              </li>
              <li>
                <Link to="/mapa" className="hover:text-[#B23B44] transition-colors">Explorar Mapa</Link>
              </li>
              <li>
                <Link to="/solicita-inmueble" className="hover:text-[#B23B44] transition-colors">Buscar Hogar</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4">
            <h4 className="text-xs uppercase tracking-widest text-[#FAF8F5] font-bold font-sans mb-5">
              Contacto
            </h4>
            <ul className="flex flex-col gap-4 text-sm font-sans font-light text-[#FAF8F5]/75">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#B23B44] flex-shrink-0" />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#B23B44] flex-shrink-0" />
                <span className="truncate">{email}</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#B23B44] flex-shrink-0" />
                <span>Saltillo & Ramos Arizpe, Coahuila</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 text-[10px] text-[#FAF8F5]/40 uppercase tracking-widest flex flex-col sm:flex-row justify-between gap-4 font-sans font-semibold">
          <span>© {new Date().getFullYear()} {brandName}. Todos los derechos reservados.</span>
          <span>Desarrollado con Estilo Boutique & CBF</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
