import { Check, X, Sparkles, ArrowRight, Cpu, Zap, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

const planes = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$297',
    description: 'Tu negocio existe. Ahora que te encuentren.',
    message: 'Velocidad + simplicidad + resultado visible',
    icon: Sparkles,
    color: 'gray',
    features: {
      included: [
        'Auditoría web + SEO técnico',
        'Benchmarking 3 competidores',
        'Buyer persona + mapa keywords',
        'BMC + Identidad de negocio',
        'Landing page completa',
        'RRSS + 10 plantillas + copy',
        'WhatsApp Business',
        'Consultoría 2h',
      ],
      excluded: [
        'Web 5 páginas',
        'CRM + Agendamiento',
        'Chatbot IA',
        'Automatización N8N',
        'SDI™',
      ],
    },
    cta: 'Comenzar con Starter',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '$497',
    description: 'De que te encuentren a que te elijan.',
    message: 'Automatización + captación + profesionalismo',
    icon: Zap,
    color: 'turquoise',
    popular: true,
    features: {
      included: [
        'Todo lo de Starter',
        'Web 5 páginas responsiva',
        'Customer Journey',
        'CRO + A/B Testing',
        'CRM + Agendamiento',
        'Segmentación inteligente',
        'Consultoría 4h',
      ],
      excluded: [
        'Automatización completa N8N',
        'WhatsApp Business API',
        'Chatbot IA +',
        'SDI™',
      ],
    },
    cta: 'Elegir Growth',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$797',
    description: 'Tu negocio trabaja aunque tú no estés.',
    message: 'Escala operativa + eficiencia + independencia',
    icon: Cpu,
    color: 'gold',
    features: {
      included: [
        'Todo lo de Growth',
        'Automatización completa N8N',
        'CRM + flujos',
        'Chatbot IA +',
        'WhatsApp Business API',
        'Flujos de nurturing',
        'Arquitectura documentada',
        'Capacitación 2h',
      ],
      excluded: [
        'SDI™',
        'Consultoría dedicada',
        'Soporte 30 días',
      ],
    },
    cta: 'Elegir Pro',
  },
  {
    id: 'elite',
    name: 'Elite',
    price: '$1,500',
    description: 'No comprás herramientas. Comprás resultados.',
    message: 'Transformación + acceso + garantía',
    icon: Crown,
    color: 'gold',
    featured: true,
    features: {
      included: [
        'Todo lo de Pro',
        'SDI™ — Agente IA Demanda',
        'Consultoría senior dedicada',
        'Identidad de marca completa',
        'Soporte 30 días post-entrega',
        'Canal privado de comunicación',
        'Reporte ejecutivo mensual',
        'Acceso directo a Alexander',
      ],
      excluded: [],
    },
    cta: 'Agendar consulta Elite',
  },
];

const nivelesEvolucion = [
  {
    number: '01',
    name: 'Estructuración',
    description: 'Presencia digital profesional con fundamentos sólidos.',
    plan: 'Starter',
    caracteristicas: ['Landing page', 'SEO básico', 'Redes sociales'],
  },
  {
    number: '02',
    name: 'Automatización',
    description: 'CRM, agendamiento y seguimiento para convertir mejor.',
    plan: 'Growth',
    caracteristicas: ['CRM', 'Agendamiento', 'Segmentación'],
  },
  {
    number: '03',
    name: 'Inteligencia',
    description: 'Operaciones completamente automatizadas e integradas.',
    plan: 'Pro',
    caracteristicas: ['N8N', 'WhatsApp API', 'Nurturing'],
  },
  {
    number: '04',
    name: 'IA Avanzada',
    description: 'SDI™ y acompañamiento senior para gestionar demanda de alto valor.',
    plan: 'Elite',
    caracteristicas: ['SDI™', 'Supervisión IA', 'Acompañamiento'],
  },
];

export function Servicios() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                Catálogo de Servicios
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-sphaera-dark mt-4 mb-6">
                Instalación de{' '}
                <span className="text-gradient-gold">Capacidades</span>
              </h1>
              <p className="text-lg text-sphaera-gray leading-relaxed">
                Cuatro niveles de transformación digital, desde la presencia básica 
                hasta la inteligencia artificial gestionando tu demanda 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 lg:py-24 bg-sphaera-light/30">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              {planes.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative bg-white rounded-3xl p-6 lg:p-8 border transition-all duration-500 ${
                    plan.featured
                      ? 'border-sphaera-gold shadow-glow xl:scale-105 xl:-my-4'
                      : plan.popular
                      ? 'border-sphaera-turquoise/50 shadow-soft'
                      : 'border-sphaera-dark/5 hover:border-sphaera-dark/10'
                  }`}
                >
                  {/* Badges */}
                  {plan.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-sphaera-gold rounded-full text-xs font-medium text-white">
                      Recomendado
                    </div>
                  )}
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-sphaera-turquoise rounded-full text-xs font-medium text-white">
                      Más Popular
                    </div>
                  )}

                  {/* Header */}
                  <div className="mb-6">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${
                      plan.color === 'gold' ? 'bg-sphaera-gold/10' : 
                      plan.color === 'turquoise' ? 'bg-sphaera-turquoise/10' : 
                      'bg-sphaera-light'
                    }`}>
                      <plan.icon className={`w-5 h-5 ${
                        plan.color === 'gold' ? 'text-sphaera-gold' : 
                        plan.color === 'turquoise' ? 'text-sphaera-turquoise' : 
                        'text-sphaera-gray'
                      }`} />
                    </div>
                    <h3 className="text-xl font-semibold text-sphaera-dark mb-1">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-3xl font-bold text-sphaera-dark">
                        {plan.price}
                      </span>
                    </div>
                    <p className="text-sm text-sphaera-gray italic">
                      "{plan.description}"
                    </p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {plan.features.included.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Check className="w-4 h-4 text-sphaera-gold mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-sphaera-dark">{feature}</span>
                      </div>
                    ))}
                    {plan.features.excluded.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-3 opacity-40">
                        <X className="w-4 h-4 text-sphaera-gray mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-sphaera-gray">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link
                    to="/contacto"
                    className={`block w-full text-center py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                      plan.featured
                        ? 'bg-sphaera-gold text-white hover:bg-sphaera-gold/90'
                        : plan.popular
                        ? 'bg-sphaera-turquoise text-white hover:bg-sphaera-turquoise/90'
                        : 'bg-sphaera-dark text-white hover:bg-sphaera-dark/90'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Evolution Levels */}
      <section className="py-16 lg:py-24">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                Evolución
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mt-4 mb-6">
                Los 4 niveles de transformación
              </h2>
              <p className="text-sphaera-gray">
                Un camino claro desde tu presencia digital inicial hasta la inteligencia avanzada.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {nivelesEvolucion.map((nivel, index) => (
                <div
                  key={index}
                  className="group relative p-8 bg-white rounded-2xl border border-sphaera-dark/5 hover:border-sphaera-gold/30 hover:shadow-soft transition-all duration-500"
                >
                  {/* Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-sphaera-dark flex items-center justify-center text-white font-bold text-lg">
                    {nivel.number}
                  </div>

                  <div className="mb-4">
                    <span className="text-xs font-medium text-sphaera-gold uppercase tracking-wider">
                      Plan {nivel.plan}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-sphaera-dark mb-3">
                    {nivel.name}
                  </h3>
                  <p className="text-sm text-sphaera-gray leading-relaxed mb-6">
                    {nivel.description}
                  </p>

                  <div className="space-y-2">
                    {nivel.caracteristicas.map((caracteristica, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-sphaera-gold" />
                        <span className="text-xs text-sphaera-gray">{caracteristica}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Retainers Section */}
      <section className="py-16 lg:py-24 bg-sphaera-dark">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                  Retainers
                </span>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mt-4 mb-6">
                  Soporte continuo para tu crecimiento
                </h2>
                <p className="text-white/60 leading-relaxed mb-8">
                  Después de la implementación, ofrecemos planes de retainer que garantizan 
                  el mantenimiento, la optimización y el soporte continuo de tu infraestructura digital.
                </p>

                <div className="space-y-4">
                  {[
                    { plan: 'Starter', retainer: '$67/mes', desc: 'Mantenimiento landing + RRSS' },
                    { plan: 'Growth', retainer: '$97/mes', desc: 'Gestión CRM + reportes' },
                    { plan: 'Pro', retainer: '$157/mes', desc: 'Supervisión automatizaciones' },
                    { plan: 'Elite', retainer: '$297/mes', desc: 'Sesión estratégica mensual' },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10"
                    >
                      <div>
                        <span className="text-white font-medium">{item.plan}</span>
                        <span className="text-white/40 text-sm ml-2">{item.desc}</span>
                      </div>
                      <span className="text-sphaera-gold font-semibold">{item.retainer}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-sphaera-gold/20 to-sphaera-turquoise/20 border border-white/10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-5xl font-bold text-white mb-2">
                      +Valor
                    </div>
                    <div className="text-white/60 mb-6">Más captación, seguimiento y conversión</div>
                    <div className="text-sm text-white/40">
                      Un sistema que ordena tu operación comercial
                      <br />
                      y libera tiempo para vender mejor
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24">
        <div className="section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mb-6">
              ¿No sabes qué plan elegir?
            </h2>
            <p className="text-lg text-sphaera-gray mb-10 max-w-2xl mx-auto">
              Agenda una consulta gratuita y te ayudamos a identificar el nivel 
              de transformación adecuado para tu negocio.
            </p>
            <Link
              to="/contacto"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 text-base font-medium text-white bg-sphaera-dark rounded-full hover:bg-sphaera-dark/90 transition-all duration-300 hover:shadow-elevated"
            >
              Agendar consulta gratuita
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
