import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Shield, TrendingUp, Cpu } from 'lucide-react';

const stats = [
  { value: '$80K+', label: 'Proyectado 2026' },
  { value: '4', label: 'Niveles de Servicio' },
  { value: '24/7', label: 'Sistemas disponibles' },
  { value: '3+', label: 'Años de Experiencia' },
];

const features = [
  {
    icon: Cpu,
    title: 'Arquitectura TOGAF 10',
    description: 'Diseño deliberado con principios formales de arquitectura enterprise.',
  },
  {
    icon: Zap,
    title: 'IA como Socio',
    description: 'Inteligencia artificial que amplifica el juicio humano, no lo reemplaza.',
  },
  {
    icon: Shield,
    title: 'Trazabilidad Total',
    description: 'Cada decisión, acción y resultado es auditable y medible.',
  },
  {
    icon: TrendingUp,
    title: 'Escalabilidad Real',
    description: 'Diseñamos pensando en el negocio que quieres ser, no solo en el que eres.',
  },
];

export function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-sphaera-light/50" />
        
        {/* Decorative elements */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-sphaera-gold/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-sphaera-turquoise/5 rounded-full blur-3xl" />
        
        <div className="relative section-padding w-full">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-sphaera-light rounded-full mb-8 animate-slide-up">
                <span className="w-2 h-2 bg-sphaera-gold rounded-full animate-pulse" />
                <span className="text-xs font-medium text-sphaera-gray">
                  Ecosistema SPHAERA · Arquitectura Enterprise
                </span>
              </div>
              
              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-sphaera-dark mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                Construimos{' '}
                <span className="text-gradient-gold">sistemas</span>
                <br />
                que trabajan solos
              </h1>
              
              {/* Subheadline */}
              <p className="text-lg sm:text-xl text-sphaera-gray leading-relaxed mb-10 max-w-2xl animate-slide-up" style={{ animationDelay: '0.2s' }}>
                No creamos páginas que se ven bien. Creamos infraestructura digital 
                de alto rendimiento con estrategia, automatización e inteligencia artificial.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <Link
                  to="/contacto"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-sphaera-dark rounded-full hover:bg-sphaera-dark/90 transition-all duration-300 hover:shadow-elevated hover:translate-y-[-2px]"
                >
                  Inicia tu diagnóstico
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/servicios"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-sphaera-dark bg-white border border-sphaera-dark/10 rounded-full hover:bg-sphaera-light transition-all duration-300"
                >
                  Explorar servicios
                </Link>
              </div>
            </div>
            
            {/* Stats */}
            <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-3xl lg:text-4xl font-bold text-sphaera-dark mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-sphaera-gray">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 lg:py-32 bg-sphaera-light/30">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                Nuestros Principios
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mt-4 mb-6">
                Arquitectura sobre improvisación
              </h2>
              <p className="text-sphaera-gray leading-relaxed">
                Cada solución que entregamos tiene un diseño deliberado. 
                Nada se construye sin un plano.
              </p>
            </div>
            
            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group p-8 bg-white rounded-2xl border border-sphaera-dark/5 hover:border-sphaera-gold/30 hover:shadow-soft transition-all duration-500"
                >
                  <div className="w-12 h-12 rounded-xl bg-sphaera-light flex items-center justify-center mb-6 group-hover:bg-sphaera-gold/10 transition-colors">
                    <feature.icon className="w-6 h-6 text-sphaera-gold" />
                  </div>
                  <h3 className="text-lg font-semibold text-sphaera-dark mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-sphaera-gray leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="py-24 lg:py-32">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Content */}
              <div>
                <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                  El Ecosistema
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mt-4 mb-6">
                  Dos entidades, un propósito
                </h2>
                <p className="text-sphaera-gray leading-relaxed mb-8">
                  Sphaera no es una sola empresa. Es un ecosistema con arquitectura deliberada: 
                  una empresa madre de nivel enterprise y un brazo comercial de implementación 
                  que lleva esa tecnología a cualquier tamaño de negocio.
                </p>
                
                <div className="space-y-6">
                  <div className="p-6 bg-sphaera-light/50 rounded-2xl border-l-4 border-sphaera-gold">
                    <h3 className="text-lg font-semibold text-sphaera-dark mb-2">
                      Sphaera Technologies
                    </h3>
                    <p className="text-sm text-sphaera-gray">
                      Empresa madre. Arquitectura enterprise, TOGAF 10, SDI™ (Demand Intelligence). 
                      Clientes corporativos y medianas empresas.
                    </p>
                  </div>
                  
                  <div className="p-6 bg-sphaera-light/50 rounded-2xl border-l-4 border-sphaera-turquoise">
                    <h3 className="text-lg font-semibold text-sphaera-dark mb-2">
                      Sphaera Labs
                    </h3>
                    <p className="text-sm text-sphaera-gray">
                      Brazo comercial y de implementación. Transforma negocios locales y pymes 
                      con IA, automatización y presencia digital.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Visual */}
              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-sphaera-light to-white border border-sphaera-dark/5 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl lg:text-8xl font-bold text-sphaera-dark mb-4">
                      SPHAE<span className="text-sphaera-gold">R</span>A
                    </div>
                    <div className="text-sphaera-gray text-lg">
                      Ecosistema de Transformación Digital
                    </div>
                  </div>
                </div>
                
                {/* Floating badges */}
                <div className="absolute -top-4 -right-4 px-4 py-2 bg-white rounded-full shadow-soft text-sm font-medium text-sphaera-dark">
                  TOGAF 10
                </div>
                <div className="absolute -bottom-4 -left-4 px-4 py-2 bg-sphaera-gold rounded-full shadow-soft text-sm font-medium text-white">
                  SDI™
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-sphaera-dark">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">
              ¿Listo para transformar tu negocio?
            </h2>
            <p className="text-lg text-white/60 mb-10 max-w-2xl mx-auto">
              Inicia tu diagnóstico asistido por IA y descubre qué nivel de transformación 
              digital es el adecuado para tu negocio.
            </p>
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 text-base font-medium text-sphaera-dark bg-sphaera-gold rounded-full hover:bg-sphaera-gold/90 transition-all duration-300 hover:shadow-glow"
            >
              Agendar diagnóstico gratuito
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
