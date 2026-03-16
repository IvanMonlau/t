import React from 'react';
import { motion } from 'motion/react';
import { Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRESET_PACKS } from '../data';

interface PacksSectionProps {
  onSelectPack: (packId: string) => void;
}

export const PacksSection = ({ onSelectPack }: PacksSectionProps) => {
  return (
    <section className="py-20 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-oswald text-4xl md:text-5xl font-bold text-[#4E342E] mb-4 uppercase">
            Packs <span className="text-[#7CB342]">Listos para llevar</span>
          </h2>
          <div className="w-24 h-1 bg-[#7CB342] mx-auto mb-6" />
          <p className="font-open-sans text-[#4E342E]/70 max-w-2xl mx-auto text-lg">
            Soluciones completas diseñadas por nuestros expertos. La forma más rápida de organizar tu evento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRESET_PACKS.map((pack, index) => (
            <motion.div
              key={pack.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-sm shadow-lg border-t-4 border-[#7CB342] overflow-hidden flex flex-col h-full hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="relative h-48">
                <img 
                  src={pack.image} 
                  alt={pack.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 bg-[#4E342E] text-white px-3 py-1 font-oswald text-sm flex items-center gap-2 rounded-sm shadow-md">
                  <Users size={16} />
                  {pack.guests} Pax
                </div>
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="font-oswald text-2xl font-bold text-[#4E342E] mb-2">{pack.title}</h3>
                <div className="text-3xl font-oswald font-bold text-[#7CB342] mb-6">{pack.price}€</div>
                
                <ul className="space-y-3 mb-8 flex-grow">
                   <li className="flex items-start gap-2 text-[#4E342E]/80 font-open-sans text-sm">
                      <CheckCircle2 size={18} className="text-[#7CB342] min-w-[18px] mt-0.5" />
                      <span>Selección equilibrada de salado y dulce</span>
                   </li>
                   <li className="flex items-start gap-2 text-[#4E342E]/80 font-open-sans text-sm">
                      <CheckCircle2 size={18} className="text-[#7CB342] min-w-[18px] mt-0.5" />
                      <span>Bebidas incluidas</span>
                   </li>
                   <li className="flex items-start gap-2 text-[#4E342E]/80 font-open-sans text-sm">
                      <CheckCircle2 size={18} className="text-[#7CB342] min-w-[18px] mt-0.5" />
                      <span>Menaje ecológico incluido</span>
                   </li>
                </ul>

                <button 
                  onClick={() => onSelectPack(pack.id)}
                  className="w-full bg-[#4E342E] text-white py-3 font-oswald font-bold uppercase tracking-wider hover:bg-[#7CB342] transition-colors flex items-center justify-center gap-2 group"
                >
                  Pedir Este Pack
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
