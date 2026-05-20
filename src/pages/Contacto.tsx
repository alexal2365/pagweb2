import { useState } from 'react';
import { ArrowRight, Check, Mail, Phone, MapPin, Sparkles, Calendar, Send } from 'lucide-react';

// Puestos de toma de decisiones
const decisionMakers = [
  'CEO',
  'Director',
  'Gerente General',
  'Gerente',
  'Dueño',
  'Fundador',
  'Socio',
  'Presidente',
  'VP',
  'C-Level',
];

// Todos los puestos
const allPositions = [
  ...decisionMakers,
  'Coordinador',
  'Analista',
  'Especialista',
  'Asistente',
  'Consultor',
  'Otro',
];

interface FormData {
  nombre: string;
  empresa: string;
  telefono: string;
  puesto: string;
}

interface FormErrors {
  nombre?: string;
  empresa?: string;
  telefono?: string;
  puesto?: string;
}

export function Contacto() {
  const [formData, setFormData] = useState<FormData>({
    nombre: '',
    empresa: '',
    telefono: '',
    puesto: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDecisionMaker, setIsDecisionMaker] = useState<boolean | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.empresa.trim()) {
      newErrors.empresa = 'La empresa es requerida';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    } else if (!/^\+?[\d\s-]{8,}$/.test(formData.telefono)) {
      newErrors.telefono = 'Ingresa un número válido';
    }

    if (!formData.puesto) {
      newErrors.puesto = 'Selecciona tu puesto';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // Check if decision maker
      const isDM = decisionMakers.some(
        (dm) => dm.toLowerCase() === formData.puesto.toLowerCase()
      );
      setIsDecisionMaker(isDM);
      setIsSubmitted(true);
    }
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  // Result view after submission
  if (isSubmitted) {
    return (
      <div className="animate-fade-in">
        <section className="pt-24 lg:pt-32 pb-16 min-h-[80vh] flex items-center">
          <div className="section-padding w-full">
            <div className="max-w-3xl mx-auto">
              {isDecisionMaker ? (
                // Decision Maker View - Coordinate meeting
                <div className="text-center animate-scale-in">
                  <div className="w-20 h-20 rounded-full bg-sphaera-gold/10 flex items-center justify-center mx-auto mb-8">
                    <Calendar className="w-10 h-10 text-sphaera-gold" />
                  </div>
                  <span className="inline-block px-4 py-1 bg-sphaera-gold/10 rounded-full text-sm font-medium text-sphaera-gold mb-6">
                    ¡Calificación exitosa!
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mb-4">
                    Bienvenido, {formData.nombre.split(' ')[0]}
                  </h2>
                  <p className="text-lg text-sphaera-gray mb-8 max-w-xl mx-auto">
                    Tu perfil califica para una consulta directa con nuestro equipo. 
                    Escríbenos y coordinamos el mejor horario para tu reunión estratégica.
                  </p>

                  {/* Meeting Coordination */}
                  <div className="bg-sphaera-light/50 rounded-3xl p-8 mb-8">
                    <div className="aspect-[4/3] bg-white rounded-2xl border border-sphaera-dark/5 flex flex-col items-center justify-center">
                      <Calendar className="w-16 h-16 text-sphaera-gold mb-4" />
                      <h3 className="text-xl font-semibold text-sphaera-dark mb-2">
                        Agenda tu reunión estratégica
                      </h3>
                      <p className="text-sphaera-gray text-center max-w-md px-8">
                        Comparte tu disponibilidad por WhatsApp y nuestro equipo confirmará 
                        el espacio más adecuado.
                      </p>
                      <a
                        href="https://wa.me/593998148405"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-sphaera-gold text-white rounded-full font-medium hover:bg-sphaera-gold/90 transition-colors"
                      >
                        <Send className="w-4 h-4" />
                        Coordinar por WhatsApp
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ nombre: '', empresa: '', telefono: '', puesto: '' });
                    }}
                    className="text-sphaera-gray hover:text-sphaera-dark transition-colors"
                  >
                    ← Volver al formulario
                  </button>
                </div>
              ) : (
                // Non-Decision Maker View
                <div className="text-center animate-scale-in">
                  <div className="w-20 h-20 rounded-full bg-sphaera-turquoise/10 flex items-center justify-center mx-auto mb-8">
                    <Send className="w-10 h-10 text-sphaera-turquoise" />
                  </div>
                  <span className="inline-block px-4 py-1 bg-sphaera-turquoise/10 rounded-full text-sm font-medium text-sphaera-turquoise mb-6">
                    Solicitud recibida
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold text-sphaera-dark mb-4">
                    Gracias, {formData.nombre.split(' ')[0]}
                  </h2>
                  <p className="text-lg text-sphaera-gray mb-8 max-w-xl mx-auto">
                    Hemos recibido tu solicitud y será revisada por nuestro equipo. 
                    Recibirás información al respecto pronto.
                  </p>

                  <div className="bg-sphaera-light/50 rounded-3xl p-8 mb-8 max-w-lg mx-auto">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                        <Check className="w-6 h-6 text-sphaera-turquoise" />
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-sphaera-dark">Solicitud enviada</p>
                        <p className="text-sm text-sphaera-gray">
                          Tiempo de respuesta: 24-48 horas
                        </p>
                      </div>
                    </div>
                    <div className="text-left text-sm text-sphaera-gray">
                      <p className="mb-2">Resumen de tu solicitud:</p>
                      <ul className="space-y-1">
                        <li>• {formData.nombre}</li>
                        <li>• {formData.empresa}</li>
                        <li>• {formData.puesto}</li>
                      </ul>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ nombre: '', empresa: '', telefono: '', puesto: '' });
                    }}
                    className="text-sphaera-gray hover:text-sphaera-dark transition-colors"
                  >
                    ← Enviar otra solicitud
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-sphaera-gold/10 rounded-full mb-8">
                <Sparkles className="w-4 h-4 text-sphaera-gold" />
                <span className="text-sm font-medium text-sphaera-gold">
                  SPHAERA ASSIST v1.1
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-sphaera-dark mb-6">
                Inicia tu{' '}
                <span className="text-gradient-gold">diagnóstico asistido por IA</span>
              </h1>
              <p className="text-lg text-sphaera-gray leading-relaxed">
                Responde unas preguntas rápidas y te orientamos hacia el plan más adecuado 
                para tu nivel de transformación digital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 lg:py-24 bg-sphaera-light/30">
        <div className="section-padding">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Form */}
              <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-soft">
                <h2 className="text-2xl font-bold text-sphaera-dark mb-2">
                  Completa tus datos
                </h2>
                <p className="text-sphaera-gray mb-8">
                  Usaremos esta información para hacer una precalificación inicial.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nombre */}
                  <div>
                    <label
                      htmlFor="nombre"
                      className="block text-sm font-medium text-sphaera-dark mb-2"
                    >
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      value={formData.nombre}
                      onChange={(e) => handleChange('nombre', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.nombre
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-sphaera-dark/10 focus:border-sphaera-gold'
                      } bg-white text-sphaera-dark placeholder-sphaera-gray/50 focus:outline-none focus:ring-2 focus:ring-sphaera-gold/20 transition-all`}
                      placeholder="Tu nombre"
                    />
                    {errors.nombre && (
                      <p className="mt-1 text-sm text-red-500">{errors.nombre}</p>
                    )}
                  </div>

                  {/* Empresa */}
                  <div>
                    <label
                      htmlFor="empresa"
                      className="block text-sm font-medium text-sphaera-dark mb-2"
                    >
                      Empresa
                    </label>
                    <input
                      type="text"
                      id="empresa"
                      value={formData.empresa}
                      onChange={(e) => handleChange('empresa', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.empresa
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-sphaera-dark/10 focus:border-sphaera-gold'
                      } bg-white text-sphaera-dark placeholder-sphaera-gray/50 focus:outline-none focus:ring-2 focus:ring-sphaera-gold/20 transition-all`}
                      placeholder="Nombre de tu empresa"
                    />
                    {errors.empresa && (
                      <p className="mt-1 text-sm text-red-500">{errors.empresa}</p>
                    )}
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label
                      htmlFor="telefono"
                      className="block text-sm font-medium text-sphaera-dark mb-2"
                    >
                      Número de celular
                    </label>
                    <input
                      type="tel"
                      id="telefono"
                      value={formData.telefono}
                      onChange={(e) => handleChange('telefono', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.telefono
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-sphaera-dark/10 focus:border-sphaera-gold'
                      } bg-white text-sphaera-dark placeholder-sphaera-gray/50 focus:outline-none focus:ring-2 focus:ring-sphaera-gold/20 transition-all`}
                      placeholder="+593 99 999 9999"
                    />
                    {errors.telefono && (
                      <p className="mt-1 text-sm text-red-500">{errors.telefono}</p>
                    )}
                  </div>

                  {/* Puesto */}
                  <div>
                    <label
                      htmlFor="puesto"
                      className="block text-sm font-medium text-sphaera-dark mb-2"
                    >
                      Puesto en la empresa
                    </label>
                    <select
                      id="puesto"
                      value={formData.puesto}
                      onChange={(e) => handleChange('puesto', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${
                        errors.puesto
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-sphaera-dark/10 focus:border-sphaera-gold'
                      } bg-white text-sphaera-dark focus:outline-none focus:ring-2 focus:ring-sphaera-gold/20 transition-all appearance-none`}
                    >
                      <option value="">Selecciona tu puesto</option>
                      <optgroup label="Toma de decisiones">
                        {decisionMakers.map((puesto) => (
                          <option key={puesto} value={puesto}>
                            {puesto}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Otros puestos">
                        {allPositions
                          .filter((p) => !decisionMakers.includes(p))
                          .map((puesto) => (
                            <option key={puesto} value={puesto}>
                              {puesto}
                            </option>
                          ))}
                      </optgroup>
                    </select>
                    {errors.puesto && (
                      <p className="mt-1 text-sm text-red-500">{errors.puesto}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white bg-sphaera-dark rounded-full hover:bg-sphaera-dark/90 transition-all duration-300 hover:shadow-elevated"
                  >
                    Evaluar mi perfil
                    <ArrowRight size={18} />
                  </button>
                </form>
              </div>

              {/* Contact Info */}
              <div className="lg:pl-8">
                <h3 className="text-xl font-bold text-sphaera-dark mb-6">
                  Información de contacto
                </h3>

                <div className="space-y-6 mb-10">
                  <a
                    href="mailto:contacto@sphaeratech.io"
                    className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:shadow-soft transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sphaera-gold/10 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-sphaera-gold" />
                    </div>
                    <div>
                      <p className="text-sm text-sphaera-gray">Email</p>
                      <p className="font-medium text-sphaera-dark">
                        contacto@sphaeratech.io
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+593998148405"
                    className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:shadow-soft transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sphaera-turquoise/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-sphaera-turquoise" />
                    </div>
                    <div>
                      <p className="text-sm text-sphaera-gray">Teléfono</p>
                      <p className="font-medium text-sphaera-dark">
                        +593 99 814 8405
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+593961739500"
                    className="flex items-center gap-4 p-4 bg-white rounded-2xl hover:shadow-soft transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sphaera-turquoise/10 flex items-center justify-center">
                      <Phone className="w-5 h-5 text-sphaera-turquoise" />
                    </div>
                    <div>
                      <p className="text-sm text-sphaera-gray">Teléfono</p>
                      <p className="font-medium text-sphaera-dark">
                        +593 96 173 9500
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 p-4 bg-white rounded-2xl">
                    <div className="w-12 h-12 rounded-xl bg-sphaera-violet/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-sphaera-violet" />
                    </div>
                    <div>
                      <p className="text-sm text-sphaera-gray">Ubicación</p>
                      <p className="font-medium text-sphaera-dark">
                        Quito, Ecuador
                      </p>
                    </div>
                  </div>
                </div>

                {/* How it works */}
                <div className="p-6 bg-sphaera-dark rounded-2xl">
                  <h4 className="text-lg font-semibold text-white mb-4">
                    ¿Cómo funciona?
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-sphaera-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium text-sphaera-gold">1</span>
                      </div>
                      <p className="text-sm text-white/70">
                        Completas el formulario con tus datos
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-sphaera-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium text-sphaera-gold">2</span>
                      </div>
                      <p className="text-sm text-white/70">
                        Hacemos una precalificación inicial de tu perfil
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-sphaera-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium text-sphaera-gold">3</span>
                      </div>
                      <p className="text-sm text-white/70">
                        Si calificas, agendas directamente una cita
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-sphaera-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-xs font-medium text-sphaera-gold">4</span>
                      </div>
                      <p className="text-sm text-white/70">
                        Si no, tu solicitud será revisada manualmente
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
