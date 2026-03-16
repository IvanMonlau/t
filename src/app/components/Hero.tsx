import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero = ({ onStartOrder }: { onStartOrder?: () => void }) => {
  return (
    <div className="relative bg-[#FAF9F6] overflow-hidden">
      {/* Background Pattern or Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#AED581]/10 skew-x-12 transform origin-top-right" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="z-10"
          >
            <span className="font-oswald text-[#7CB342] text-xl tracking-widest uppercase mb-4 block font-bold">
              Catering en Barcelona
            </span>
            <h1 className="font-oswald text-5xl md:text-7xl font-bold text-[#4E342E] leading-[0.95] mb-6">
              SABOR <br/>
              ARTESANAL, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7CB342] to-[#558B2F]">
                SERVICIO EXPRESS
              </span>
            </h1>
            <p className="font-open-sans text-[#4E342E]/80 text-lg mb-8 max-w-lg leading-relaxed">
              Elevamos tu evento con nuestra gastronomía de diseño. Ingredientes frescos, presentación impecable y entrega puntual en toda Barcelona.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onStartOrder}
                className="inline-flex items-center gap-2 bg-[#7CB342] text-white px-8 py-4 font-oswald font-bold text-xl uppercase tracking-wider rounded-sm shadow-[0_6px_0_#558B2F] hover:shadow-[0_3px_0_#558B2F] hover:translate-y-[3px] transition-all active:shadow-none active:translate-y-[6px]"
              >
                Hacer Pedido
                <ArrowRight size={24} />
              </button>
              <a 
                href="#menu"
                className="inline-flex items-center gap-2 border-2 border-[#4E342E] text-[#4E342E] px-8 py-4 font-oswald font-bold text-xl uppercase tracking-wider rounded-sm hover:bg-[#4E342E] hover:text-white transition-all"
              >
                Ver Menú
              </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <div className="relative">
              {/* Decorative Square 'Bento' behind */}
              <div className="absolute -top-4 -left-4 w-full h-full border-4 border-[#AED581] rounded-sm z-0" />
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-[#7CB342] rounded-sm z-0" />
              
              <img 
                src="https://images.unsplash.com/photo-1618255361046-ef2b21557863?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwY2F0ZXJpbmclMjBmb29kJTIwc3ByZWFkJTIwY2FuYXBlc3xlbnwxfHx8fDE3NzA3MzQ3NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                alt="Bento Express Catering" 
                className="relative z-10 w-full h-[500px] object-cover rounded-sm shadow-2xl"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};