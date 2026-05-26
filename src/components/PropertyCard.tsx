import { Link } from 'react-router-dom';
import { Bed, Bath, Square, ArrowUpRight } from 'lucide-react';
import { CBFProperty, formatPrice } from '@/lib/cbf';

interface PropertyCardProps {
  property: CBFProperty;
  variant?: 'default' | 'compact';
}

const PropertyCard = ({ property, variant = 'default' }: PropertyCardProps) => {
  const image = property.imagenes_propiedades?.[0]?.image_url ?? 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=800&auto=format&fit=crop';
  const badge = property.id_tipo_accion === 2 ? 'Renta' : 'Venta';
  const location = [property.colonia, property.direccion].filter(Boolean).join(' • ') || '';

  if (variant === 'compact') {
    return (
      <Link
        to={`/properties/${property.id}`}
        className="group block backdrop-blur-xl bg-white/40 border border-white/40 hover:border-[#B23B44]/20 rounded-3xl overflow-hidden shadow-[0_15px_30px_rgba(47,59,84,0.05)] hover:shadow-[0_25px_40px_rgba(47,59,84,0.12)] transition-all duration-500 hover:scale-[1.01]"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-t-[1.5rem]">
          <img src={image} alt={property.nombre} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2F3B54]/40 to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="px-3.5 py-1.5 bg-[#2F3B54] text-[#FAF8F5] text-xs font-sans font-semibold rounded-full uppercase tracking-wider shadow">
              {badge}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <span className="text-[#FAF8F5] font-sans font-bold text-xl drop-shadow">
              {formatPrice(property.precio)}
            </span>
          </div>
        </div>
        <div className="p-5">
          <h3 className="font-serif text-lg font-bold text-[#2F3B54] group-hover:text-[#B23B44] transition-colors mb-1.5 truncate">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs text-[#2F3B54]/60 mb-4 truncate">{location}</p>
          <div className="flex gap-4 text-xs text-[#2F3B54]/70 border-t border-[#2F3B54]/10 pt-3">
            {property.habitaciones != null && (
              <span className="flex items-center gap-1">
                <Bed className="w-3.5 h-3.5 text-[#B23B44]" />
                {property.habitaciones} Rec.
              </span>
            )}
            {property.banios != null && (
              <span className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-[#B23B44]" />
                {property.banios} Bañ.
              </span>
            )}
            {property.area != null && (
              <span className="flex items-center gap-1">
                <Square className="w-3.5 h-3.5 text-[#B23B44]" />
                {property.area}m²
              </span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/properties/${property.id}`}
      className="min-w-[85vw] md:min-w-[40vw] group cursor-pointer snap-center block backdrop-blur-xl bg-white/40 border border-white/50 hover:border-[#B23B44]/25 p-5 rounded-[2.5rem] shadow-[0_15px_35px_rgba(47,59,84,0.06)] hover:shadow-[0_25px_45px_rgba(47,59,84,0.12)] transition-all duration-500 hover:scale-[1.01]"
    >
      <div className="relative aspect-[16/10] mb-5 overflow-hidden rounded-[1.75rem]">
        <img src={image} alt={property.nombre} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute top-5 left-5">
          <span className="px-4 py-1.5 bg-[#2F3B54] text-[#FAF8F5] text-xs font-sans font-semibold rounded-full uppercase tracking-wider shadow-lg">
            {badge}
          </span>
        </div>
        <div className="absolute bottom-5 right-5 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow">
          <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
        </div>
      </div>
      <div className="flex justify-between items-start px-2">
        <div>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2F3B54] mb-2 group-hover:text-[#B23B44] transition-colors leading-tight">
            {property.nombre}
          </h3>
          <p className="font-sans text-xs sm:text-sm text-[#2F3B54]/60">
            {location}{property.area ? ` • ${property.area}m²` : ''}
          </p>
        </div>
        <span className="font-sans font-extrabold text-lg sm:text-xl text-[#B23B44] whitespace-nowrap ml-4 leading-none pt-1">
          {formatPrice(property.precio)}
        </span>
      </div>
    </Link>
  );
};

export default PropertyCard;
