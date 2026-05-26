import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useSiteUser } from '@/hooks/useSiteUser';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const { site } = useSiteUser();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (hash: string) => {
    setIsMobileMenuOpen(false);
    if (isHomePage) {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(`/#${hash}`);
    }
  };

  const navLinks = [
    { label: 'Inicio', hash: 'inicio', isHash: true },
    { label: 'Servicios', hash: 'servicios', isHash: true },
    { label: 'Mapa', href: '/mapa', isHash: false },
    { label: 'Nosotros', hash: 'perfil', isHash: true },
  ];

  return (
    <>
      <nav
        className={`z-50 transition-all duration-500 ${
          isScrolled
            ? 'fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl rounded-full bg-white/40 backdrop-blur-xl border border-white/40 shadow-[0_10px_40px_rgba(47,59,84,0.12)] px-6 py-3 flex justify-between items-center'
            : 'fixed top-0 left-0 w-full bg-transparent px-6 py-6 md:px-12 flex justify-between items-center'
        }`}
      >
        {/* Brand Logo */}
        <Link
          to="/"
          className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#2F3B54] z-50 flex items-center gap-1.5"
        >
          <span className="w-3.5 h-3.5 rounded-full bg-[#B23B44] inline-block shadow"></span>
          <span>{site?.site_name || 'Inmobiliaria Integral'}</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-7 text-xs uppercase tracking-widest font-sans font-bold text-[#2F3B54]/90">
            {navLinks.map((link, idx) =>
              link.isHash ? (
                <button
                  key={idx}
                  onClick={() => handleNavClick(link.hash!)}
                  className="hover:text-[#B23B44] transition-colors bg-transparent border-none cursor-pointer p-0 uppercase tracking-widest text-xs font-bold"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={idx}
                  to={link.href!}
                  className="hover:text-[#B23B44] transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA Header Button */}
          <Link
            to="/solicita-inmueble"
            className="group rounded-full bg-[#B23B44] text-[#FAF8F5] px-5 py-2.5 font-sans font-semibold uppercase text-[10px] tracking-wider hover:bg-[#2F3B54] hover:scale-105 active:scale-95 transition-all duration-300 shadow flex items-center gap-1.5"
          >
            <span>Buscar Hogar</span>
            <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden z-50 p-2 rounded-full hover:bg-white/10 text-[#2F3B54]"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Glassmorphic Overlay Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-white/60 backdrop-blur-2xl z-40 flex flex-col items-center justify-center gap-8 animate-fade-in">
          <div className="flex flex-col items-center gap-8 text-center">
            {navLinks.map((link, idx) =>
              link.isHash ? (
                <button
                  key={idx}
                  onClick={() => handleNavClick(link.hash!)}
                  className="font-serif text-3xl font-bold text-[#2F3B54] hover:text-[#B23B44] transition-colors"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={idx}
                  to={link.href!}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-3xl font-bold text-[#2F3B54] hover:text-[#B23B44] transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
            
            <Link
              to="/solicita-inmueble"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-6 rounded-full bg-[#B23B44] text-[#FAF8F5] px-8 py-3.5 font-sans font-bold uppercase text-xs tracking-widest shadow-lg hover:bg-[#2F3B54] transition-all duration-300"
            >
              Buscar Hogar
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
