import { Linkedin, Award, Briefcase, GraduationCap } from 'lucide-react';
import alexanderPhoto from '../assets/alexander.png';
import pilarPhoto from '../assets/pilar.png';

const teamMembers = [
  {
    name: 'Alexander Alcivar',
    role: 'CEO · Chief Executive Officer',
    focus: 'Arquitectura Técnica · Automatización Inteligente · Visión Sistémica',
    quote: 'Construir sistemas que operen con precisión quirúrgica es el verdadero arte de la transformación digital.',
    linkedin: 'https://www.linkedin.com/in/alexander-alcivar-b73b43180',
    image: alexanderPhoto,
    color: 'gold',
    expertise: [
      'Arquitectura Web & eCommerce',
      'Automatización con N8N',
      'Chatbots IA & WhatsApp API',
      'SDI™ Implementation',
      'TOGAF 10 Principles',
    ],
    education: [
      'Digital Business - UDLA',
      'Harvard Manage Mentor - Gestión de Proyectos',
      'IoT - Cisco Networking Academy',
      'Business Analysis - Coursera',
    ],
    experience: [
      {
        role: 'Cofundador y CEO',
        company: 'Sphaera Labs',
        period: '2024 - Presente',
        description: 'Dirección estratégica y comercial de Sphaera Labs, impulsando soluciones de transformación digital, automatización inteligente e IA aplicada a negocios.',
      },
      {
        role: 'Fundador & Director',
        company: 'Darksense',
        period: '2022 - 2024',
        description: 'Diseño y lanzamiento de tiendas online con sistemas integrados de ventas, logística y sitios web personalizados.',
      },
    ],
  },
  {
    name: 'Pilar Quizhpe',
    role: 'Founder',
    focus: 'Liderazgo Estratégico · Visión de Negocio · Reordenar Estructuras',
    quote: 'La verdadera transformación no es adoptar tecnología, es reordenar estructuras para que la tecnología tenga dónde impactar.',
    linkedin: 'https://www.linkedin.com/in/pilyquizhpe/',
    image: pilarPhoto,
    color: 'turquoise',
    expertise: [
      'Estrategia de Data & IA',
      'Diagnóstico de Madurez Organizacional',
      'Revenue Systems Design',
      'Enterprise Architecture (TOGAF)',
      'Delivery Management',
    ],
    education: [
      'MBA - Universidad Carlos III de Madrid',
      'Máster en Fintech - OBS Business School',
      'Ingeniería en Sistemas - ESPOCH',
      'Executive Program Business Agility - ESADE',
    ],
    certifications: [
      'PSM I - Scrum.org',
      'ICP-ACC - Agile Coaching',
      'ICP-ATF - Agile Facilitation',
    ],
    experience: [
      {
        role: 'Founder & AI Business Transformation Leader',
        company: 'SPHAERA CORP',
        period: '2023 - Presente',
        description: 'Diseño y operación del modelo de negocio y operativo de SPHAERA. Desarrollo de metodología propia para diagnosticar madurez organizacional en Data e IA.',
      },
      {
        role: 'Delivery Manager - BI & Big Data',
        company: 'Telefónica Ecuador',
        period: '2020 - 2023',
        description: 'Rediseño del modelo operativo de gestión de requerimientos. Reducción del lead time de 45 a 18 días (-60%).',
      },
      {
        role: 'Delivery Manager - Proyectos TI',
        company: 'Seguros del Pichincha',
        period: '2017 - 2020',
        description: 'Recuperación de proyecto con 3 meses de retraso. Implementación de Scrum para entregas incrementales.',
      },
      {
        role: 'Gerente de Proyectos',
        company: 'Diners Club del Ecuador',
        period: '2013 - 2017',
        description: 'Automatización de KPIs y gestión de portafolio de iniciativas estratégicas incluyendo billetera digital.',
      },
      {
        role: 'Project Manager',
        company: 'Banco Pichincha / TCS',
        period: '2008 - 2013',
        description: 'Dirección de programas tecnológicos con hasta 80 personas involucradas. Proyectos de banca electrónica y seguridad.',
      },
    ],
  },
];

export function QuienesSomos() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                Los Arquitectos
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-sphaera-dark mt-4 mb-6">
                Quienes <span className="text-gradient-gold">Somos</span>
              </h1>
              <p className="text-lg text-sphaera-gray leading-relaxed">
                Detrás de cada sistema hay criterio, experiencia y responsabilidad. 
                Somos el equipo que diseña y ejecuta la transformación digital de tu negocio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 lg:py-24 bg-sphaera-light/30">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="space-y-24">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Photo/Visual */}
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="relative">
                      <div
                        className={`aspect-[4/5] rounded-3xl overflow-hidden ${
                          member.color === 'gold'
                            ? 'bg-gradient-to-br from-sphaera-gold/10 to-sphaera-gold/5'
                            : 'bg-gradient-to-br from-sphaera-turquoise/10 to-sphaera-turquoise/5'
                        } border border-sphaera-dark/5 flex items-center justify-center`}
                      >
                        {member.image ? (
                          <img
                            src={member.image}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="text-center p-8">
                            <div
                              className={`w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center ${
                                member.color === 'gold'
                                  ? 'bg-sphaera-gold/20'
                                  : 'bg-sphaera-turquoise/20'
                              }`}
                            >
                              <span
                                className={`text-4xl font-bold ${
                                  member.color === 'gold'
                                    ? 'text-sphaera-gold'
                                    : 'text-sphaera-turquoise'
                                }`}
                              >
                                {member.name.charAt(0)}
                              </span>
                            </div>
                            <p className="text-sphaera-gray text-sm">
                              Foto profesional
                              <br />
                              próximamente
                            </p>
                          </div>
                        )}
                      </div>

                      {/* LinkedIn Badge */}
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`absolute -bottom-4 ${
                          index % 2 === 1 ? '-left-4' : '-right-4'
                        } w-14 h-14 rounded-full bg-white shadow-elevated flex items-center justify-center hover:scale-110 transition-transform`}
                      >
                        <Linkedin
                          className={`w-6 h-6 ${
                            member.color === 'gold'
                              ? 'text-sphaera-gold'
                              : 'text-sphaera-turquoise'
                          }`}
                        />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="mb-6">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-4 ${
                          member.color === 'gold'
                            ? 'bg-sphaera-gold/10 text-sphaera-gold'
                            : 'bg-sphaera-turquoise/10 text-sphaera-turquoise'
                        }`}
                      >
                        {member.role}
                      </span>
                      <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mb-2">
                        {member.name}
                      </h2>
                      <p className="text-sphaera-gray">{member.focus}</p>
                    </div>

                    {/* Quote */}
                    <blockquote
                      className={`text-lg lg:text-xl italic leading-relaxed mb-8 pl-6 border-l-4 ${
                        member.color === 'gold'
                          ? 'border-sphaera-gold'
                          : 'border-sphaera-turquoise'
                      }`}
                    >
                      "{member.quote}"
                    </blockquote>

                    {/* Expertise */}
                    <div className="mb-8">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-sphaera-dark mb-4 flex items-center gap-2">
                        <Award className="w-4 h-4" />
                        Expertise
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {member.expertise.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 bg-white rounded-full text-sm text-sphaera-dark border border-sphaera-dark/5"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Education */}
                    <div className="mb-8">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-sphaera-dark mb-4 flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        Educación
                      </h3>
                      <ul className="space-y-2">
                        {member.education.map((edu, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-sphaera-gray flex items-start gap-2"
                          >
                            <div
                              className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${
                                member.color === 'gold'
                                  ? 'bg-sphaera-gold'
                                  : 'bg-sphaera-turquoise'
                              }`}
                            />
                            {edu}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Certifications (Pilar only) */}
                    {member.certifications && (
                      <div className="mb-8">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-sphaera-dark mb-4 flex items-center gap-2">
                          <Award className="w-4 h-4" />
                          Certificaciones
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {member.certifications.map((cert, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1.5 bg-sphaera-turquoise/10 rounded-full text-sm text-sphaera-turquoise"
                            >
                              {cert}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Experience */}
                    {index === 0 && (
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-sphaera-dark mb-4 flex items-center gap-2">
                          <Briefcase className="w-4 h-4" />
                          Experiencia
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {member.experience.map((exp, idx) => (
                            <div
                              key={idx}
                              className="p-4 bg-white rounded-xl border border-sphaera-dark/5 h-full"
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                                <span className="font-medium text-sphaera-dark">
                                  {exp.role}
                                </span>
                                <span className="text-xs text-sphaera-gray">
                                  {exp.period}
                                </span>
                              </div>
                              <div className="text-sm text-sphaera-turquoise mb-2">
                                {exp.company}
                              </div>
                              <p className="text-sm text-sphaera-gray">
                                {exp.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {index === 1 && (
                    <div className="lg:col-span-2 lg:order-3 -mt-4">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-sphaera-dark mb-4 flex items-center gap-2">
                        <Briefcase className="w-4 h-4" />
                        Experiencia
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {member.experience.map((exp, idx) => (
                          <div
                            key={idx}
                            className="p-4 bg-white rounded-xl border border-sphaera-dark/5 h-full"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                              <span className="font-medium text-sphaera-dark">
                                {exp.role}
                              </span>
                              <span className="text-xs text-sphaera-gray">
                                {exp.period}
                              </span>
                            </div>
                            <div className="text-sm text-sphaera-turquoise mb-2">
                              {exp.company}
                            </div>
                            <p className="text-sm text-sphaera-gray">
                              {exp.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-sm font-medium text-sphaera-gold uppercase tracking-wider">
                Nuestros Valores
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mt-4 mb-6">
                Lo que nos define
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Arquitectura sobre improvisación',
                  description:
                    'Cada solución que entregamos tiene un diseño deliberado. Nada se construye sin un plano.',
                },
                {
                  title: 'IA como socio, no como sustituto',
                  description:
                    'La inteligencia artificial amplifica al humano. El juicio humano decide donde la IA lleva la data.',
                },
                {
                  title: 'Resultado antes que proceso',
                  description:
                    'Al cliente no le importa cómo lo hacemos. Le importa qué cambia en su negocio.',
                },
                {
                  title: 'Escalabilidad desde el día uno',
                  description:
                    'Diseñamos pensando en el negocio que el cliente quiere ser, no solo en el que es hoy.',
                },
                {
                  title: 'Trazabilidad total',
                  description:
                    'Toda decisión, acción y resultado debe ser auditable. Sin trazabilidad no hay mejora posible.',
                },
                {
                  title: 'Fe como fundamento',
                  description:
                    'Operamos desde un marco ético sólido. La ambición tiene propósito y límites claros.',
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="p-8 bg-white rounded-2xl border border-sphaera-dark/5 hover:border-sphaera-gold/30 hover:shadow-soft transition-all duration-500"
                >
                  <h3 className="text-lg font-semibold text-sphaera-dark mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm text-sphaera-gray leading-relaxed">
                    {value.description}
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
