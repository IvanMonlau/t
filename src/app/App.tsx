import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuGrid } from './components/MenuGrid';
import { PacksSection } from './components/PacksSection';
import { Footer } from './components/Footer';
import { Configurator } from './components/Configurator';
import { PRESET_PACKS } from './data';
import { ArrowRight, Settings } from 'lucide-react';

export default function App() {
  const [showConfigurator, setShowConfigurator] = useState(false);
  const [initialGuests, setInitialGuests] = useState(20);

  const handleOpenConfigurator = (guests: number = 20) => {
    setInitialGuests(guests);
    setShowConfigurator(true);
  };

  const handlePackSelect = (packId: string) => {
    const pack = PRESET_PACKS.find(p => p.id === packId);
    if (pack) {
      handleOpenConfigurator(pack.guests);
    }
  };

  // Listen for custom event from Header
  useEffect(() => {
    const handleEvent = () => handleOpenConfigurator(20);
    document.addEventListener('openConfigurator', handleEvent);
    return () => document.removeEventListener('openConfigurator', handleEvent);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-[#4E342E]">
      <Header />
      <main>
        <div className="relative">
             <Hero onStartOrder={() => handleOpenConfigurator(20)} />
        </div>
        
        <PacksSection onSelectPack={handlePackSelect} />
        
        <MenuGrid />
        
        {/* Replacement for OrderForm: CTA to Configurator */}
        <section className="py-24 bg-[#4E342E] relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
             <h2 className="font-oswald text-4xl md:text-6xl text-white mb-6 uppercase">
               ¿Buscas algo <span className="text-[#AED581]">único</span>?
             </h2>
             <p className="font-open-sans text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
               Personaliza cada detalle de tu catering con nuestro configurador interactivo. 
               Elige platos, bebidas y servicios extra en minutos.
             </p>
             
             <button 
               onClick={() => handleOpenConfigurator(20)}
               className="group inline-flex items-center gap-3 bg-[#7CB342] text-white px-10 py-5 font-oswald text-2xl font-bold uppercase tracking-wider rounded-sm shadow-[0_6px_0_#558B2F] hover:shadow-[0_3px_0_#558B2F] hover:translate-y-[3px] transition-all active:shadow-none active:translate-y-[6px]"
             >
               <Settings className="animate-spin-slow" />
               Configurar Catering
               <ArrowRight className="group-hover:translate-x-1 transition-transform" />
             </button>
          </div>
        </section>

      </main>
      <Footer />

      {showConfigurator && (
        <Configurator 
          initialGuests={initialGuests} 
          onClose={() => setShowConfigurator(false)} 
        />
      )}
    </div>
  );
}
