import React, { useState } from 'react';
import { Heart, Phone, MapPin, Clock, Mail } from 'lucide-react';

export default function VetcolLanding() {
  const [activeService, setActiveService] = useState(null);

  const services = [
    { name: 'Consultas', icon: '🩺', desc: 'Atención médica integral' },
    { name: 'Vacunación', icon: '💉', desc: 'Protección preventiva' },
    { name: 'Cirugía', icon: '🏥', desc: 'Procedimientos especializados' },
    { name: 'Farmacia', icon: '💊', desc: 'Medicamentos veterinarios' },
    { name: 'Laboratorio', icon: '🔬', desc: 'Análisis clínicos' },
    { name: 'Ecografías', icon: '📡', desc: 'Diagnóstico por imagen' },
    { name: 'Cardiología', icon: '❤️', desc: 'Especialidad del corazón' },
    { name: 'Radiografías', icon: '🦴', desc: 'Estudios radiológicos' },
    { name: 'Acupuntura', icon: '🎯', desc: 'Medicina alternativa' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-[#1e4a5f] text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Heart className="text-cyan-400" size={32} fill="currentColor" />
            <div>
              <h1 className="text-2xl font-bold">VETERINARIA VETCOL</h1>
              <p className="text-cyan-300 text-sm">Cuidado profesional para tus mascotas</p>
            </div>
          </div>
          <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-2 rounded-full font-semibold transition">
            Agendar Cita
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1e4a5f] to-[#2d7a9e] text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-4">Tu mascota merece lo mejor</h2>
          <p className="text-xl text-cyan-200 mb-8">Atención veterinaria integral con tecnología de punta</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <Phone size={20} className="inline mr-2" />
              <span>11 3793-5448</span>
            </div>
            <div className="bg-white/10 backdrop-blur px-6 py-3 rounded-lg">
              <Clock size={20} className="inline mr-2" />
              <span>Lun-Sáb 9-19 hs</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#1e4a5f] text-center mb-12">
            Nuestros Servicios
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-cyan-400"
                onClick={() => setActiveService(idx === activeService ? null : idx)}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-[#1e4a5f] mb-2">{service.name}</h3>
                <p className="text-gray-600">{service.desc}</p>
                {activeService === idx && (
                  <div className="mt-4 pt-4 border-t border-cyan-200">
                    <button className="text-cyan-600 font-semibold hover:text-cyan-800">
                      Más información →
                    </button>
                  </div>
                )}
              </div>
            ))}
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
            <p className="text-cyan-300 text-sm">© 2025 Veterinaria Vetcol - Todos los derechos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
