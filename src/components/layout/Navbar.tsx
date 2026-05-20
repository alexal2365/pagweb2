import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Inicio', path: '/' },
  { name: 'Metodología', path: '/metodologia' },
  { name: 'Servicios', path: '/servicios' },
  { name: 'Quienes Somos', path: '/quienes-somos' },
  { name: 'Contacto', path: '/contacto' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-apple ${
        isScrolled
          ? 'glass-effect border-b border-border/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="section-padding">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-xl lg:text-2xl font-bold tracking-tight text-sphaera-dark transition-colors">
              SPHAE<span className="text-sphaera-gold">R</span>A
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-all duration-300 relative group ${
                  location.pathname === link.path
                    ? 'text-sphaera-dark'
                    : 'text-sphaera-gray hover:text-sphaera-dark'
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-sphaera-gold transition-all duration-300 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-sphaera-dark rounded-full hover:bg-sphaera-dark/90 transition-all duration-300 hover:shadow-elevated"
            >
              Inicia tu diagnóstico
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-sphaera-dark hover:bg-sphaera-light rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-apple ${
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-1 bg-white/95 backdrop-blur-lg rounded-2xl mt-2 shadow-soft">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-sphaera-gold bg-sphaera-light/50'
                    : 'text-sphaera-gray hover:text-sphaera-dark hover:bg-sphaera-light/30'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="px-4 pt-2">
              <Link
                to="/contacto"
                className="block w-full text-center px-5 py-3 text-sm font-medium text-white bg-sphaera-dark rounded-full hover:bg-sphaera-dark/90 transition-colors"
              >
                Inicia tu diagnóstico
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
