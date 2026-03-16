import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#4E342E] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div>
            <div className="flex items-center mb-6">
              <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center">
                <span className="text-[#7CB342] font-oswald font-bold text-xl uppercase">B</span>
              </div>
            </div>
            <p className="font-open-sans text-gray-300 max-w-xs">
              Catering corporativo y eventos con diseño, sabor y puntualidad en Barcelona.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-oswald text-xl uppercase tracking-wide mb-6 text-[#AED581]">Contacto</h4>
            <ul className="space-y-4 font-open-sans text-gray-300">
              <li className="flex items-center gap-3">
                <MapPin size={20} className="text-[#7CB342]" />
                <span>Carrer del Bento 123, Barcelona</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-[#7CB342]" />
                <span>+34 93 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-[#7CB342]" />
                <span>hola@bentoexpress.cat</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-oswald text-xl uppercase tracking-wide mb-6 text-[#AED581]">Síguenos</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-3 rounded-sm hover:bg-[#7CB342] transition-colors">
                <Instagram size={24} />
              </a>
              <a href="#" className="bg-white/10 p-3 rounded-sm hover:bg-[#7CB342] transition-colors">
                <Facebook size={24} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 text-center font-open-sans text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Bento Express Catering. Todos los derechos reservados.</p>
        </div>

      </div>
    </footer>
  );
};