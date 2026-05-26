import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useSiteUser } from '@/hooks/useSiteUser';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MarcelaHero from '@/components/home/MarcelaHero';
import MarcelaServices from '@/components/home/MarcelaServices';
import MarcelaDivision from '@/components/home/MarcelaDivision';
import MarcelaProperties from '@/components/home/MarcelaProperties';
import MarcelaProfile from '@/components/home/MarcelaProfile';

const Index = () => {
  const { site } = useSiteUser();
  const location = useLocation();

  useEffect(() => {
    // Scroll to hash on load or route changes
    if (location.hash) {
      const elementId = location.hash.replace('#', '');
      const element = document.getElementById(elementId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const siteTitle = site?.site_name || 'Inmobiliaria Integral';

  return (
    <>
      <Helmet>
        <title>{`${siteTitle} | Asesoría Inmobiliaria Profesional Saltillo & Ramos Arizpe`}</title>
        <meta
          name="description"
          content={`Descubre propiedades en venta y renta en Coahuila con ${siteTitle}. Expertos en gestoría de trámites Infonavit y flipping inmobiliario.`}
        />
      </Helmet>

      <Navbar />

      <main id="inicio">
        <MarcelaHero />
        <MarcelaServices />
        <MarcelaDivision />
        <MarcelaProperties />
        <MarcelaProfile />
      </main>

      <Footer />
    </>
  );
};

export default Index;
