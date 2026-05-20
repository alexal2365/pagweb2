import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const footerLinks = {
  navegacion: [
    { name: 'Inicio', path: '/' },
    { name: 'Metodología', path: '/metodologia' },
    { name: 'Servicios', path: '/servicios' },
    { name: 'Quienes Somos', path: '/quienes-somos' },
    { name: 'Contacto', path: '/contacto' },
  ],
  servicios: [
    { name: 'Starter', path: '/servicios' },
    { name: 'Growth', path: '/servicios' },
    { name: 'Pro', path: '/servicios' },
    { name: 'Elite', path: '/servicios' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-sphaera-dark text-white">
      <div className="section-padding py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-6">
                <span className="text-2xl font-bold tracking-tight">
                  SPHAE<span className="text-sphaera-gold">R</span>A
                </span>
              </Link>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Transformación digital con arquitectura enterprise. 
                Construimos sistemas que trabajan solos.
              </p>
              <div className="flex items-center gap-4">
                <a
                  href="https://www.linkedin.com/in/alexander-alcivar-b73b43180"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sphaera-gold transition-colors"
                  aria-label="LinkedIn Alexander"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://www.linkedin.com/in/pilyquizhpe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sphaera-gold transition-colors"
                  aria-label="LinkedIn Pilar"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">
                Navegación
              </h3>
              <ul className="space-y-3">
                {footerLinks.navegacion.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">
                Servicios
              </h3>
              <ul className="space-y-3">
                {footerLinks.servicios.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-white/60 hover:text-white text-sm transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-6">
                Contacto
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="mailto:contacto@sphaeratech.io"
                    className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors"
                  >
                    <Mail size={16} className="text-sphaera-gold" />
                    contacto@sphaeratech.io
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+593998148405"
                    className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors"
                  >
                    <Phone size={16} className="text-sphaera-gold" />
                    +593 99 814 8405
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+593961739500"
                    className="flex items-center gap-3 text-white/60 hover:text-white text-sm transition-colors"
                  >
                    <Phone size={16} className="text-sphaera-gold" />
                    +593 96 173 9500
                  </a>
                </li>
                <li className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin size={16} className="text-sphaera-gold mt-0.5" />
                  Quito, Ecuador
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} SPHAERA LABS. Todos los derechos reservados.
            </p>
            <p className="text-white/40 text-sm">
              Un ecosistema de <span className="text-sphaera-gold">SPHAERA Technologies</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
