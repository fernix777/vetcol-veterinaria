import Link from 'next/link';
import { Heart, Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Inicio', href: '/' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Testimonios', href: '#testimonios' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <header className="bg-[#1e4a5f] text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Heart className="text-cyan-400" size={32} fill="currentColor" />
            <div>
              <h1 className="text-xl md:text-2xl font-bold">VETERINARIA VETCOL</h1>
              <p className="text-cyan-300 text-xs md:text-sm">Cuidado profesional para tus mascotas</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-white hover:text-cyan-300 transition-colors font-medium"
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:+541137935448"
              className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-full font-semibold text-sm md:text-base flex items-center space-x-2 transition-colors"
            >
              <Phone size={16} />
              <span>11 3793-5448</span>
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4">
            <div className="flex flex-col space-y-3 mt-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 text-white hover:bg-white/10 rounded-md transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="tel:+541137935448"
                className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-md font-medium text-center flex items-center justify-center space-x-2"
              >
                <Phone size={16} />
                <span>Llamar ahora</span>
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
