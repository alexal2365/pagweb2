import { Check, ArrowRight, Layers, Target, GitBranch } from 'lucide-react';

const arquitecturaLineaBase = [
  'Auditoría web y branding completa',
  'Benchmarking de 3 competidores directos',
  'Perfil psicográfico del cliente ideal',
  'Mapa de palabras clave de alta intención',
  'Análisis de velocidad y SEO técnico',
  'Evaluación de usabilidad actual',
];

const arquitecturaDestino = [
  'Business Model Canvas personalizado',
  'Definición de propuesta de valor única',
  'Customer Journey optimizado',
  'Sistema de captación automatizado',
  'CRM con flujos de seguimiento',
  'IA conversacional según el nivel contratado',
];

const pasosMetodologia = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Evaluamos tu arquitectura de línea base actual. Identificamos fortalezas, debilidades y oportunidades de mejora.',
    icon: Layers,
  },
  {
    number: '02',
    title: 'Diseño',
    description: 'Diseñamos tu arquitectura de destino. Cada componente tiene un propósito claro y medible.',
    icon: Target,
  },
  {
    number: '03',
    title: 'Implementación',
    description: 'Construimos con trazabilidad total. Cada entregable pasa por revisión antes de llegar a ti.',
    icon: GitBranch,
  },
  {
    number: '04',
    title: 'Optimización',
    description: 'Medimos, aprendemos y mejoramos. La arquitectura evoluciona con tu negocio.',
    icon: ArrowRight,
  },
];

export function Metodologia() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-3xl">
              <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                Nuestra Metodología
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-sphaera-dark mt-4 mb-6">
                De la Línea Base al{' '}
                <span className="text-gradient-gold">Destino</span>
              </h1>
              <p className="text-lg text-sphaera-gray leading-relaxed">
                Nuestra metodología ordena tu presencia digital, tus procesos comerciales y tus 
                herramientas de captación. Cada transformación comienza con un diagnóstico claro y 
                termina con un sistema medible que reduce trabajo manual.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Arquitectura Comparison */}
      <section className="py-16 lg:py-24 bg-sphaera-light/30">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mb-6">
                Arquitectura de Línea Base vs. Destino
              </h2>
              <p className="text-sphaera-gray">
                Entendemos dónde estás hoy para diseñar dónde quieres estar mañana.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Línea Base */}
              <div className="bg-white rounded-3xl p-8 lg:p-10 border border-sphaera-dark/5">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-sphaera-light flex items-center justify-center">
                    <Layers className="w-6 h-6 text-sphaera-gray" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-sphaera-dark">
                      Arquitectura de Línea Base
                    </h3>
                    <p className="text-sm text-sphaera-gray">Dónde estás hoy</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {arquitecturaLineaBase.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sphaera-light flex items-center justify-center mt-0.5 flex-shrink-0">
                        <Check className="w-3 h-3 text-sphaera-gray" />
                      </div>
                      <span className="text-sphaera-dark">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Destino */}
              <div className="bg-sphaera-dark rounded-3xl p-8 lg:p-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-sphaera-gold/20 flex items-center justify-center">
                    <Target className="w-6 h-6 text-sphaera-gold" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      Arquitectura de Destino
                    </h3>
                    <p className="text-sm text-white/60">Dónde quieres estar</p>
                  </div>
                </div>

                <ul className="space-y-4">
                  {arquitecturaDestino.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sphaera-gold/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <Check className="w-3 h-3 text-sphaera-gold" />
                      </div>
                      <span className="text-white/90">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 lg:py-24">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                Proceso
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mt-4 mb-6">
                Cómo trabajamos
              </h2>
              <p className="text-sphaera-gray">
                Un proceso estructurado que garantiza resultados predecibles y medibles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pasosMetodologia.map((paso, index) => (
                <div
                  key={index}
                  className="group relative p-8 bg-white rounded-2xl border border-sphaera-dark/5 hover:border-sphaera-gold/30 hover:shadow-soft transition-all duration-500"
                >
                  {/* Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-sphaera-gold flex items-center justify-center text-white font-bold text-lg">
                    {paso.number}
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-sphaera-light flex items-center justify-center mb-6 group-hover:bg-sphaera-gold/10 transition-colors">
                    <paso.icon className="w-6 h-6 text-sphaera-gold" />
                  </div>

                  <h3 className="text-lg font-semibold text-sphaera-dark mb-3">
                    {paso.title}
                  </h3>
                  <p className="text-sm text-sphaera-gray leading-relaxed">
                    {paso.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section className="py-16 lg:py-24 bg-sphaera-dark">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                Principios de IA
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mt-4 mb-6">
                Gobernanza de IA
              </h2>
              <p className="text-white/60">
                Principios formales para usar IA con control humano, trazabilidad y criterio comercial.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  code: 'P-07',
                  title: 'Human Override',
                  description: 'El humano siempre puede recuperar el control. Ninguna decisión de la IA es irreversible.',
                },
                {
                  code: 'P-08',
                  title: 'Auditoría Total',
                  description: 'Toda decisión de la IA es auditable: log con confianza, criterio y timestamp.',
                },
                {
                  code: 'P-09',
                  title: 'Derivación Esperada',
                  description: 'La derivación es un resultado esperado, no un fallo. La IA sabe cuándo ceder.',
                },
                {
                  code: 'P-10',
                  title: 'Gestión de Sesgo',
                  description: 'El sesgo del modelo es un riesgo operativo. Monitoreo activo y corrección continua.',
                },
                {
                  code: 'P-11',
                  title: 'Juicio Humano',
                  description: 'La IA no reemplaza el juicio humano en decisiones de alto valor.',
                },
                {
                  code: 'P-12',
                  title: 'Degradación Controlada',
                  description: 'Protocolo de degradación automático ante falla del servicio de IA.',
                },
              ].map((principle, index) => (
                <div
                  key={index}
                  className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-sphaera-gold/30 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-sphaera-gold/20 rounded-full text-xs font-medium text-sphaera-gold">
                      {principle.code}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
