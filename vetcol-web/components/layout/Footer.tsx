import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const services = [
    { name: 'Consultas', href: '#servicios' },
    { name: 'Vacunación', href: '#servicios' },
    { name: 'Cirugías', href: '#servicios' },
    { name: 'Ecografías', href: '#servicios' },
    { name: 'Laboratorio', href: '#servicios' },
  ];

  const contactInfo = [
    { icon: <MapPin size={18} className="text-cyan-500" />, text: 'Av. Rivadavia 1234, Rafael Castillo' },
    { icon: <Phone size={18} className="text-cyan-500" />, text: '11 3793-5448' },
    { icon: <Mail size={18} className="text-cyan-500" />, text: 'info@veterinariavetcol.com' },
    { icon: <Clock size={18} className="text-cyan-500" />, text: 'Lun a Sáb: 9:00 - 19:00 hs' },
  ];

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-cyan-500 p-2 rounded-full">
                <MapPin size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold">Veterinaria VetCol</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Cuidado veterinario profesional para tus mascotas en Rafael Castillo. Atención personalizada y de calidad para el bienestar de tu mejor amigo.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="#servicios" className="text-gray-400 hover:text-white transition-colors">Servicios</Link></li>
              <li><Link href="#nosotros" className="text-gray-400 hover:text-white transition-colors">Sobre Nosotros</Link></li>
              <li><Link href="#testimonios" className="text-gray-400 hover:text-white transition-colors">Testimonios</Link></li>
              <li><Link href="#contacto" className="text-gray-400 hover:text-white transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Nuestros Servicios</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index}>
                  <Link href={service.href} className="text-gray-400 hover:text-white transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Información de contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-3">
              {contactInfo.map((item, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="mt-0.5">{item.icon}</span>
                  <span className="text-gray-400">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Derechos de autor */}
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-gray-500 text-sm">
          <p>© {currentYear} Veterinaria VetCol. Todos los derechos reservados.</p>
          <div className="mt-2">
            <Link href="/politica-privacidad" className="hover:text-white transition-colors">
              Política de Privacidad
            </Link>
            <span className="mx-2">•</span>
            <Link href="/terminos-servicio" className="hover:text-white transition-colors">
              Términos de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
