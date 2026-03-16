import React from 'react';
import { Menu } from 'lucide-react';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#AED581]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <div className="h-16 w-16 bg-[#7CB342] rounded-full flex items-center justify-center">
                <span className="text-white font-oswald font-bold text-xl uppercase">B</span>
              </div>
            </a>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            <a href="#menu" className="font-oswald text-[#4E342E] hover:text-[#7CB342] transition-colors text-lg uppercase tracking-wide">
              Menú
            </a>
            <a href="#about" className="font-oswald text-[#4E342E] hover:text-[#7CB342] transition-colors text-lg uppercase tracking-wide">
              Nosotros
            </a>
            <a href="#contact" className="font-oswald text-[#4E342E] hover:text-[#7CB342] transition-colors text-lg uppercase tracking-wide">
              Contacto
            </a>
            <button 
              onClick={() => document.dispatchEvent(new CustomEvent('openConfigurator'))}
              className="bg-[#7CB342] text-white px-6 py-2 font-oswald font-bold uppercase tracking-wider rounded-sm shadow-[0_4px_0_#558B2F] hover:shadow-[0_2px_0_#558B2F] hover:translate-y-[2px] transition-all active:shadow-none active:translate-y-[4px]"
            >
              Pedir Ahora
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <button className="text-[#4E342E]">
              <Menu size={28} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};