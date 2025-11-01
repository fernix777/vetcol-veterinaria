'use client';

import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Phone, MapPin, Clock, Mail, Facebook, Instagram, Check } from 'lucide-react';

type ChatMessage = {
  sender: 'bot' | 'user';
  text: string;
};

type AppointmentData = {
  name: string;
  pet: string;
  service: string;
  date: string;
  phone: string;
  email: string;
};

type HeroSlide = {
  title: string;
  description: string;
  badge: string;
  image: string;
};

type Service = {
  name: string;
  icon: string;
  desc: string;
  tag: string;
  features: string[];
};

type ContactFormData = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const chatPrompts = [
  { key: 'name' as const, question: '¿Cómo te llamás?' },
  {
    key: 'pet' as const,
    question: '¿Cómo se llama tu mascota y qué tipo de animal es?',
  },
  {
    key: 'service' as const,
    question: '¿Qué servicio necesitás (consulta, vacunación, cirugía, etc.)?',
  },
  {
    key: 'date' as const,
    question: '¿Qué día y horario preferís para la cita?',
  },
  {
    key: 'phone' as const,
    question: '¿Nos dejás un teléfono de contacto?',
  },
  {
    key: 'email' as const,
    question: '¿Cuál es tu correo electrónico?',
  },
];

export default function VetcolLanding() {
  const [activeService, setActiveService] = useState<number | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: '¡Hola! Soy VetiBot. Estoy acá para ayudarte a reservar una cita. ¿Empezamos?',
    },
  ]);
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [appointmentData, setAppointmentData] = useState<AppointmentData>({
    name: '',
    pet: '',
    service: '',
    date: '',
    phone: '',
    email: '',
  });
  const [userInput, setUserInput] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [contactData, setContactData] = useState<ContactFormData>({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [isContactSubmitting, setIsContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  const currentPrompt = chatPrompts[currentPromptIndex];

  const heroSlides: HeroSlide[] = [
    {
      title: 'Cuidado integral para tu mascota',
      description: 'Consultas, vacunación, diagnóstico por imágenes y especialistas en un solo lugar.',
      badge: 'Consulta general',
      image:
        'https://images.unsplash.com/photo-1553322394-b48535e843cd?auto=format&fit=crop&w=1600&q=80',
    },
    {
      title: 'Tecnología de punta',
      description: 'Laboratorio propio y equipamiento moderno para obtener resultados precisos y rápidos.',
      badge: 'Diagnóstico avanzado',
      image:
        'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1600&q=80',
    },
    {
      title: 'Cuidamos a cada especie',
      description: 'Un equipo apasionado que acompaña a perros, gatos y animales exóticos con dedicación.',
      badge: 'Atención personalizada',
      image:
        'https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&w=1600&q=80',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const activeSlide = heroSlides[currentSlide];

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handleSelectSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handleContactChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setContactData((prev) => ({ ...prev, [name]: value }));
  };

  const resetContactForm = () => {
    setContactData({ name: '', phone: '', email: '', service: '', message: '' });
  };

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsContactSubmitting(true);
    setContactError(null);
    setContactSuccess(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(contactData),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(errorBody?.error || 'No pudimos enviar tu consulta');
      }

      setContactSuccess(true);
      resetContactForm();
    } catch (error) {
      setContactError(error instanceof Error ? error.message : 'Ocurrió un error inesperado');
    } finally {
      setIsContactSubmitting(false);
    }
  };

  const handleUserSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!userInput.trim()) {
      return;
    }

    setChatMessages((prev) => [...prev, { sender: 'user', text: userInput.trim() }]);

    const nextData = { ...appointmentData, [currentPrompt.key]: userInput.trim() } as AppointmentData;
    setAppointmentData(nextData);
    setUserInput('');

    if (currentPromptIndex < chatPrompts.length - 1) {
      const nextIndex = currentPromptIndex + 1;
      setCurrentPromptIndex(nextIndex);
      const nextPrompt = chatPrompts[nextIndex];
      setTimeout(() => {
        setChatMessages((prev) => [...prev, { sender: 'bot', text: nextPrompt.question }]);
      }, 400);
    } else {
      setCurrentPromptIndex(chatPrompts.length);
      setIsSubmitting(true);
      setSubmissionError(null);
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            sender: 'bot',
            text: `¡Perfecto ${nextData.name}! Registré la cita para ${nextData.pet} (${nextData.service}) el ${nextData.date}.`,
          },
          {
            sender: 'bot',
            text: `Te vamos a contactar al ${nextData.phone} o al correo ${nextData.email} para confirmar el turno. ¡Gracias por elegirnos!`,
          },
        ]);
      }, 400);

      fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(nextData),
      })
        .then(async (response) => {
          if (!response.ok) {
            const errorBody = await response.json().catch(() => ({}));
            throw new Error(errorBody?.error || 'No se pudo enviar la solicitud');
          }
          setSubmissionSuccess(true);
          setChatMessages((prev) => [
            ...prev,
            {
              sender: 'bot',
              text: 'Envié tu información a nuestro equipo. Te responderemos a la brevedad. 🐾',
            },
          ]);
        })
        .catch((error: unknown) => {
          setSubmissionError(error instanceof Error ? error.message : 'Ocurrió un problema inesperado');
          setChatMessages((prev) => [
            ...prev,
            {
              sender: 'bot',
              text: 'Hubo un inconveniente al enviar tu solicitud. Podés volver a intentar o escribirnos por WhatsApp.',
            },
          ]);
        })
        .finally(() => {
          setIsSubmitting(false);
        });
    }
  };

  const handleStartChat = () => {
    setShowChat(true);
    setChatMessages([
      {
        sender: 'bot',
        text: '¡Hola! Soy VetiBot. Estoy acá para ayudarte a reservar una cita. ¿Cómo te llamás?',
      },
    ]);
    setCurrentPromptIndex(0);
    setAppointmentData({ name: '', pet: '', service: '', date: '', phone: '', email: '' });
    setUserInput('');
    setSubmissionSuccess(false);
    setSubmissionError(null);
    setIsSubmitting(false);
  };

  const services: Service[] = [
    {
      name: 'Consultas generales',
      icon: '🩺',
      desc: 'Evaluaciones completas para detectar y prevenir problemas de salud.',
      tag: 'Control integral',
      features: ['Historia clínica digital', 'Chequeo físico completo', 'Plan de salud personalizado'],
    },
    {
      name: 'Vacunación y desparasitación',
      icon: '💉',
      desc: 'Protección preventiva adaptada a la edad y hábitos de tu mascota.',
      tag: 'Prevención',
      features: ['Calendario de vacunas actualizado', 'Desparasitación interna y externa', 'Recordatorios automáticos por correo'],
    },
    {
      name: 'Cirugías y procedimientos',
      icon: '🏥',
      desc: 'Quirófano equipado para cirugías de tejidos blandos y ortopedia.',
      tag: 'Alta complejidad',
      features: ['Anestesia monitoreada', 'Internación postoperatoria', 'Seguimiento posquirúrgico'],
    },
    {
      name: 'Farmacia veterinaria',
      icon: '💊',
      desc: 'Medicamentos autorizados y asesoramiento profesional en un mismo lugar.',
      tag: 'Disponibilidad inmediata',
      features: ['Medicamentos recetados', 'Suplementos y nutracéuticos', 'Entrega programada'],
    },
    {
      name: 'Laboratorio y análisis',
      icon: '🔬',
      desc: 'Resultados rápidos para apoyar diagnósticos precisos.',
      tag: 'Resultados 24 hs',
      features: ['Hematología y bioquímica', 'Perfil hormonal', 'Pruebas específicas por especie'],
    },
    {
      name: 'Diagnóstico por imágenes',
      icon: '📡',
      desc: 'Tecnología de ecografía y radiografía para evaluar en profundidad.',
      tag: 'Imagenología',
      features: ['Ecografías abdominales y cardiológicas', 'Radiografías digitales', 'Interpretación experta'],
    },
    {
      name: 'Cardiología veterinaria',
      icon: '❤️',
      desc: 'Seguimiento y tratamiento para patologías cardiovasculares.',
      tag: 'Especialidad',
      features: ['Electrocardiogramas', 'Ecocardiogramas', 'Tratamientos personalizados'],
    },
    {
      name: 'Radiología avanzada',
      icon: '🦴',
      desc: 'Estudios radiológicos para traumatismos y control ortopédico.',
      tag: 'Ortopedia',
      features: ['Radiografías seriadas', 'Evaluación de displasia', 'Informe con recomendaciones'],
    },
    {
      name: 'Terapias complementarias',
      icon: '🎯',
      desc: 'Tratamientos integrativos para mejorar la calidad de vida.',
      tag: 'Bienestar',
      features: ['Sesiones de acupuntura', 'Rehabilitación física', 'Planes combinados con medicina tradicional'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#1e4a5f] text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Logo de Veterinaria Vetcol"
              className="h-20 w-20 rounded-full object-cover"
            />
            <div>
              <h1 className="text-2xl font-bold">VETERINARIA VETCOL</h1>
              <p className="text-cyan-300 text-sm">Cuidado profesional para tus mascotas</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-2 rounded-full font-semibold transition"
              onClick={handleStartChat}
            >
              Agendar Cita
            </button>
            <div className="flex items-center gap-3 text-white">
              <a
                href="https://www.facebook.com/vetcol.veterinaria"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-cyan-200 transition"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.instagram.com/vetcol.veterinaria/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-cyan-200 transition"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="mailto:vetcol.veterinaria@gmail.com"
                aria-label="Enviar correo"
                className="hover:text-cyan-200 transition"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Chatbot modal */}
      {showChat && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-[#1e4a5f] text-white px-6 py-4 flex justify-between items-center">
              <div>
                <h2 className="text-lg font-semibold">VetiBot</h2>
                <p className="text-sm text-cyan-200">Asistente virtual de turnos</p>
              </div>
              <button
                onClick={() => setShowChat(false)}
                className="text-white/80 hover:text-white transition"
                aria-label="Cerrar chatbot"
              >
                ✕
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto px-6 py-4 space-y-4 bg-gray-50">
              {chatMessages.map((message, index) => (
                <div
                  key={`${message.sender}-${index}`}
                  className={`flex ${
                    message.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm shadow-sm ${
                      message.sender === 'user'
                        ? 'bg-cyan-500 text-white rounded-br-none'
                        : 'bg-white text-gray-700 rounded-bl-none'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>
            {currentPrompt && (
              <form onSubmit={handleUserSubmit} className="border-t border-gray-200 bg-white px-4 py-3">
                <label htmlFor="chat-input" className="sr-only">
                  Respuesta para el chatbot
                </label>
                <div className="flex items-center gap-3">
                  <input
                    id="chat-input"
                    type="text"
                    value={userInput}
                    onChange={(event) => setUserInput(event.target.value)}
                    placeholder={currentPrompt.question}
                    className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
                  />
                  <button
                    type="submit"
                    className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-full text-sm font-medium transition"
                  >
                    Enviar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative text-white">
        <div
          className="relative overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(30, 74, 95, 0.92), rgba(45, 122, 158, 0.6)), url(${activeSlide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/10" aria-hidden="true"></div>
          <div className="relative max-w-6xl mx-auto px-4 lg:px-6 py-20 md:py-28">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-2/3 text-center md:text-left">
                <span className="inline-flex items-center gap-2 bg-white/10 border border-white/30 px-4 py-1.5 rounded-full text-sm font-medium tracking-wide uppercase mb-6">
                  <span className="h-2 w-2 rounded-full bg-cyan-300"></span>
                  {activeSlide.badge}
                </span>
                <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">{activeSlide.title}</h2>
                <p className="text-lg md:text-xl text-cyan-100 mb-8 md:max-w-xl">
                  {activeSlide.description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={handleStartChat}
                    className="inline-flex items-center justify-center bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-full font-semibold transition shadow-lg shadow-cyan-600/30"
                  >
                    Agendar con VetiBot
                  </button>
                  <a
                    href="tel:1137935448"
                    className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-semibold transition"
                  >
                    <Phone size={18} className="mr-2" /> Llamar ahora
                  </a>
                </div>
                <div className="mt-10 flex flex-wrap gap-4 text-sm text-cyan-100">
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                    <Phone size={16} /> 11 3793-5448
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                    <Clock size={16} /> Lun-Sáb 9-19 hs
                  </div>
                  <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full">
                    <MapPin size={16} /> Carlos Casares 572
                  </div>
                </div>
              </div>
              <div className="md:w-1/3 hidden md:flex justify-center">
                <div className="bg-white/10 border border-white/20 backdrop-blur-md rounded-3xl px-6 py-6 text-center max-w-xs">
                  <p className="text-sm uppercase tracking-wide text-cyan-200 mb-3">Especialistas</p>
                  <p className="text-3xl font-bold mb-3">+15 años</p>
                  <p className="text-sm text-cyan-100">Cuidando mascotas con dedicación y tecnología de vanguardia.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 md:px-8">
            <button
              onClick={handlePrevSlide}
              aria-label="Slide anterior"
              className="hidden sm:inline-flex items-center justify-center h-12 w-12 rounded-full bg-black/30 hover:bg-black/40 transition"
            >
              ‹
            </button>
            <button
              onClick={handleNextSlide}
              aria-label="Slide siguiente"
              className="hidden sm:inline-flex items-center justify-center h-12 w-12 rounded-full bg-black/30 hover:bg-black/40 transition"
            >
              ›
            </button>
          </div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 lg:px-6 -mt-8">
          <div className="flex items-center justify-center gap-2">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.title}
                onClick={() => handleSelectSlide(index)}
                className={`h-3 rounded-full transition-all ${
                  currentSlide === index ? 'w-10 bg-cyan-400' : 'w-3 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Ver banner ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-[#1e4a5f] mb-4">Nuestros Servicios</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Un equipo multidisciplinario y equipamiento de última generación para acompañar la salud de tus mascotas en cada etapa.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, idx) => {
              const isActive = activeService === idx;
              return (
                <div
                  key={service.name}
                  className={`group relative rounded-2xl border border-transparent bg-gradient-to-br from-white to-cyan-50/60 p-[1px] transition-transform duration-300 hover:-translate-y-2 hover:border-cyan-200 ${
                    isActive ? 'shadow-2xl shadow-cyan-100/70 border-cyan-200' : 'shadow-lg'
                  }`}
                  onClick={() => setActiveService(isActive ? null : idx)}
                >
                  <div className="h-full rounded-2xl bg-white p-6">
                    <div className="flex items-start justify-between mb-5">
                      <div className="flex items-center justify-center h-14 w-14 text-3xl rounded-full bg-cyan-50 text-cyan-600">
                        {service.icon}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full">
                        <span className="h-2 w-2 rounded-full bg-cyan-500"></span>
                        {service.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#1e4a5f] mb-2">{service.name}</h3>
                    <p className="text-gray-600 mb-5">{service.desc}</p>
                    <div className="flex items-center justify-between text-sm text-cyan-700">
                      <span className="font-semibold">Ver detalles</span>
                      <span className="text-lg">{isActive ? '−' : '＋'}</span>
                    </div>

                    {isActive && (
                      <div className="mt-6 rounded-2xl border border-cyan-100 bg-cyan-50/60 p-5 text-left">
                        <p className="text-sm font-semibold text-cyan-800 mb-4">Incluye:</p>
                        <ul className="space-y-3">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2 text-sm text-cyan-900">
                              <Check className="h-4 w-4 mt-0.5 text-cyan-600" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                        <button
                          onClick={(event) => {
                            event.stopPropagation();
                            handleStartChat();
                          }}
                          className="mt-5 inline-flex items-center justify-center rounded-full border border-cyan-500 px-4 py-2 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-500 hover:text-white"
                        >
                          Agendar este servicio
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl shadow-xl border border-white">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1e4a5f]/10 to-transparent z-10 mix-blend-multiply" />
            <iframe
              title="Ubicación de Veterinaria Vetcol"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.240892825006!2d-58.61015802390336!3d-34.64868335982406!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcc75ff9f7323d%3A0x9a87fe10c25f81a3!2sCarlos%20Casares%20572%2C%20B1753IKL%20Rafael%20Castillo%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1730410932003!5m2!1ses-419!2sar"
              className="relative z-0 h-[420px] w-full"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            <div className="absolute bottom-6 left-6 z-20 rounded-2xl bg-white/90 backdrop-blur px-5 py-4 shadow-lg">
              <p className="text-sm font-semibold text-[#1e4a5f]">Estamos en</p>
              <p className="font-bold text-[#1e4a5f]">Carlos Casares 572</p>
              <p className="text-sm text-gray-600">Rafael Castillo, Buenos Aires</p>
            </div>
          </div>

          <div className="rounded-3xl bg-white shadow-xl border border-gray-100 p-8">
            <h3 className="text-2xl font-bold text-[#1e4a5f] mb-2">Contáctanos</h3>
            <p className="text-gray-600 mb-6">
              Dejanos tu consulta y nuestro equipo se comunicará con vos a la brevedad.
            </p>
            {contactSuccess && (
              <div className="mb-4 rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                ¡Gracias! Recibimos tu mensaje y te responderemos pronto.
              </div>
            )}
            {contactError && (
              <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {contactError}
              </div>
            )}
            <form className="space-y-4" onSubmit={handleContactSubmit}>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-semibold text-[#1e4a5f] mb-1">
                    Nombre y apellido
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={contactData.name}
                    onChange={handleContactChange}
                    disabled={isContactSubmitting}
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200"
                    placeholder="Ej: Ana Martínez"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#1e4a5f] mb-1">
                    Teléfono
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={contactData.phone}
                    onChange={handleContactChange}
                    disabled={isContactSubmitting}
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200"
                    placeholder="Ej: 11 3793-5448"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-semibold text-[#1e4a5f] mb-1">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={contactData.email}
                    onChange={handleContactChange}
                    disabled={isContactSubmitting}
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200"
                    placeholder="Ej: contacto@vetcol.com"
                  />
                </div>
                <div>
                  <label htmlFor="contact-service" className="block text-sm font-semibold text-[#1e4a5f] mb-1">
                    Servicio de interés
                  </label>
                  <select
                    id="contact-service"
                    name="service"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200"
                    value={contactData.service}
                    onChange={handleContactChange}
                    disabled={isContactSubmitting}
                  >
                    <option value="" disabled>
                      Seleccioná una opción
                    </option>
                    {services.map((service) => (
                      <option key={service.name} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-semibold text-[#1e4a5f] mb-1">
                  Consulta
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={contactData.message}
                  onChange={handleContactChange}
                  disabled={isContactSubmitting}
                  className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-200"
                  placeholder="Contanos cómo podemos ayudarte"
                ></textarea>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-gray-500">
                  Al enviar aceptás nuestra política de privacidad y el contacto por los datos provistos.
                </p>
                <button
                  type="submit"
                  disabled={isContactSubmitting}
                  className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isContactSubmitting ? 'Enviando...' : 'Enviar consulta'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cyan-500 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">¿Listo para cuidar a tu mascota?</h2>
          <p className="text-xl mb-8">Agenda tu consulta hoy mismo</p>
          <button className="bg-[#1e4a5f] hover:bg-[#2d7a9e] px-8 py-4 rounded-full text-lg font-bold transition shadow-lg">
            Contactar Ahora
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1e4a5f] text-white py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div>
              <MapPin size={20} className="inline mr-2 text-cyan-400" />
              <span>Carlos Casares 572, Rafael Castillo</span>
            </div>
            <div>
              <Phone size={20} className="inline mr-2 text-cyan-400" />
              <span>11 3793-5448</span>
            </div>
            <div>
              <Mail size={20} className="inline mr-2 text-cyan-400" />
              <span>vetcol.veterinaria@gmail.com</span>
            </div>
          </div>
          <div className="text-center border-t border-cyan-700 pt-4">
            <p className="text-cyan-300 text-sm"> 2025 Veterinaria Vetcol - Todos los derechos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}