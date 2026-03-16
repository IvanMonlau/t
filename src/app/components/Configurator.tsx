import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Users, Filter, Info, ShoppingBag, Truck, Calendar, Clock, Check, X } from 'lucide-react';
import { MENU_ITEMS, MenuItem, Allergen } from '../data';
import { useForm } from 'react-hook-form';

type ConfiguratorProps = {
  initialGuests?: number;
  onClose: () => void;
};

type OrderItem = {
  item: MenuItem;
  quantity: number;
};

type LogisticsData = {
  date: string;
  time: string;
  setupService: boolean; // true = mount, false = delivery only
  cutlery: boolean;
  address: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

const STEPS = [
  { id: 1, title: 'Evento', icon: Users },
  { id: 2, title: 'Salado', icon: ShoppingBag },
  { id: 3, title: 'Dulce', icon: ShoppingBag },
  { id: 4, title: 'Bebidas', icon: ShoppingBag },
  { id: 5, title: 'Entrega', icon: Truck },
];

export const Configurator = ({ initialGuests = 20, onClose }: ConfiguratorProps) => {
  const [step, setStep] = useState(1);
  const [guests, setGuests] = useState(initialGuests);
  const [activeAllergenFilters, setActiveAllergenFilters] = useState<Allergen[]>([]);
  const [selectedItems, setSelectedItems] = useState<Record<string, number>>({});
  const [logistics, setLogistics] = useState<Partial<LogisticsData>>({
    setupService: false,
    cutlery: true
  });
  
  // Recommendations state
  const [recommendation, setRecommendation] = useState("Empezando a configurar...");

  // Calculations
  const getSelectedItemsList = (): OrderItem[] => {
    return Object.entries(selectedItems)
      .map(([id, quantity]) => {
        const item = MENU_ITEMS.find(i => i.id === id);
        return item ? { item, quantity } : null;
      })
      .filter((i): i is OrderItem => i !== null);
  };

  const totalPrice = getSelectedItemsList().reduce((acc, { item, quantity }) => acc + (item.price * quantity), 0);
  
  // Logic to determine catering type recommendation
  useEffect(() => {
    const list = getSelectedItemsList();
    if (list.length === 0) {
      setRecommendation("Añade platos para ver nuestra recomendación.");
      return;
    }
    
    const savoryCount = list.filter(i => i.item.category === 'savory').reduce((acc, i) => acc + i.quantity, 0);
    const sweetCount = list.filter(i => i.item.category === 'sweet').reduce((acc, i) => acc + i.quantity, 0);
    
    if (savoryCount > 0 && sweetCount === 0) setRecommendation("Parece un Lunch o Comida ligera.");
    else if (savoryCount === 0 && sweetCount > 0) setRecommendation("Perfecto para una Merienda o Desayuno dulce.");
    else if (savoryCount > 0 && sweetCount > 0) setRecommendation("Un Catering equilibrado, ideal para Coffee Break completo.");
    
  }, [selectedItems]);


  const handleAddItem = (id: string) => {
    setSelectedItems(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const handleRemoveItem = (id: string) => {
    setSelectedItems(prev => {
      const current = prev[id] || 0;
      if (current <= 1) {
        const { [id]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const toggleAllergen = (allergen: Allergen) => {
    setActiveAllergenFilters(prev => 
      prev.includes(allergen) 
        ? prev.filter(a => a !== allergen)
        : [...prev, allergen]
    );
  };

  const filteredItems = (category: 'savory' | 'sweet' | 'drink') => {
    return MENU_ITEMS.filter(item => {
      if (item.category !== category) return false;
      // If we have active filters, we only show items that DO NOT contain the allergen? 
      // Or items that are SAFE for that allergen? 
      // Usually "Gluten Free" filter means show items without gluten.
      // My data has `allergens` array listing what it CONTAINS.
      // So if I filter "gluten", I want items that DO NOT have "gluten" in their allergens list.
      
      if (activeAllergenFilters.length > 0) {
        const hasAllergen = item.allergens.some(a => activeAllergenFilters.includes(a));
        if (hasAllergen) return false;
      }
      return true;
    });
  };

  const nextStep = () => setStep(s => Math.min(s + 1, STEPS.length + 1));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const renderProductGrid = (category: 'savory' | 'sweet' | 'drink') => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredItems(category).map(item => {
        const quantity = selectedItems[item.id] || 0;
        return (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`border rounded-sm overflow-hidden flex flex-col transition-all ${quantity > 0 ? 'border-[#7CB342] bg-[#7CB342]/5' : 'border-gray-200 bg-white'}`}
          >
            <div className="relative h-40">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              {quantity > 0 && (
                <div className="absolute top-2 right-2 bg-[#7CB342] text-white w-8 h-8 flex items-center justify-center rounded-full font-bold shadow-md">
                  {quantity}
                </div>
              )}
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-oswald text-lg font-bold text-[#4E342E] leading-tight">{item.name}</h4>
                <span className="font-bold text-[#7CB342] whitespace-nowrap">{item.price}€</span>
              </div>
              <p className="text-sm text-gray-500 mb-4 flex-grow">{item.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                 {item.serves > 1 && (
                   <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full flex items-center gap-1">
                     <Users size={12} /> {item.serves} pax
                   </span>
                 )}
                 {item.allergens.map(a => (
                   <span key={a} className="text-xs border border-red-200 text-red-400 px-2 py-1 rounded-full uppercase">
                     {a}
                   </span>
                 ))}
              </div>

              <div className="flex items-center justify-between mt-auto">
                <button 
                  onClick={() => handleRemoveItem(item.id)}
                  disabled={quantity === 0}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 text-[#4E342E] hover:bg-gray-200 disabled:opacity-30 transition-colors font-bold text-xl"
                >
                  -
                </button>
                <span className="font-oswald text-xl w-8 text-center">{quantity}</span>
                <button 
                  onClick={() => handleAddItem(item.id)}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-[#4E342E] text-white hover:bg-[#5d4039] transition-colors font-bold text-xl shadow-md"
                >
                  +
                </button>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );

  return (
    <div className="fixed inset-0 z-[60] bg-white flex flex-col animate-in fade-in duration-300">
      {/* Header */}
      <header className="flex-none bg-white border-b border-gray-200 p-4 shadow-sm z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <X size={24} className="text-[#4E342E]" />
            </button>
            <h2 className="font-oswald text-2xl text-[#4E342E] uppercase hidden sm:block">Configurador de Catering</h2>
          </div>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-2 md:gap-4">
            {STEPS.map((s, idx) => (
              <div key={s.id} className="flex items-center">
                 <div 
                   className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold text-sm md:text-base transition-colors ${
                     step === s.id ? 'bg-[#7CB342] text-white shadow-md scale-110' : 
                     step > s.id ? 'bg-[#4E342E] text-white' : 'bg-gray-100 text-gray-400'
                   }`}
                 >
                   <s.icon size={16} />
                 </div>
                 {idx < STEPS.length - 1 && (
                   <div className={`w-4 md:w-8 h-1 mx-1 md:mx-2 rounded-full ${step > s.id ? 'bg-[#4E342E]' : 'bg-gray-100'}`} />
                 )}
              </div>
            ))}
          </div>

          <div className="text-right">
             <span className="block text-xs text-gray-400 uppercase tracking-wide">Total Estimado</span>
             <span className="block font-oswald text-xl md:text-2xl font-bold text-[#7CB342]">{totalPrice.toFixed(2)}€</span>
          </div>
        </div>
      </header>

      <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
        {/* Main Content Area */}
        <main className="flex-grow overflow-y-auto p-4 md:p-8 bg-[#FAF9F6]">
          <div className="max-w-5xl mx-auto">
            
            {/* Recommendation Banner */}
            {step > 1 && step < 6 && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#4E342E] text-white p-4 rounded-sm shadow-md mb-8 flex items-center gap-3"
              >
                <Info size={24} className="text-[#AED581]" />
                <div>
                  <p className="font-oswald uppercase text-[#AED581] text-sm">Estado de tu catering</p>
                  <p className="font-open-sans">{recommendation}</p>
                </div>
              </motion.div>
            )}

            {step === 1 && (
              <div className="max-w-xl mx-auto space-y-8 py-10">
                <div className="text-center">
                  <h3 className="font-oswald text-4xl font-bold text-[#4E342E] mb-4">¿Para cuántas personas?</h3>
                  <p className="text-gray-500 mb-8">Esto nos ayudará a calcular las cantidades recomendadas.</p>
                  <div className="flex items-center justify-center gap-4">
                    <button onClick={() => setGuests(Math.max(5, guests - 5))} className="w-12 h-12 bg-gray-200 rounded-full text-2xl font-bold hover:bg-gray-300 transition-colors">-</button>
                    <input 
                      type="number" 
                      value={guests} 
                      onChange={(e) => setGuests(parseInt(e.target.value) || 0)}
                      className="w-32 text-center text-4xl font-oswald font-bold bg-transparent border-b-2 border-[#4E342E] focus:outline-none"
                    />
                    <button onClick={() => setGuests(guests + 5)} className="w-12 h-12 bg-[#7CB342] text-white rounded-full text-2xl font-bold hover:bg-[#689f38] transition-colors">+</button>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-100">
                  <h4 className="font-oswald text-xl mb-4 flex items-center gap-2">
                    <Filter size={20} /> Filtro de Alérgenos
                  </h4>
                  <p className="text-sm text-gray-500 mb-4">Selecciona los alérgenos que quieres <strong>EVITAR</strong>:</p>
                  <div className="flex flex-wrap gap-3">
                    {['gluten', 'lactose', 'nuts', 'vegetarian', 'vegan'].map((a) => (
                      <button
                        key={a}
                        onClick={() => toggleAllergen(a as Allergen)}
                        className={`px-4 py-2 rounded-full border transition-all uppercase text-sm font-bold ${
                          activeAllergenFilters.includes(a as Allergen)
                            ? 'bg-red-500 border-red-500 text-white shadow-md'
                            : 'bg-white border-gray-300 text-gray-400 hover:border-red-300'
                        }`}
                      >
                        {a === 'vegetarian' ? 'Solo Vegetariano' : a === 'vegan' ? 'Solo Vegano' : `Sin ${a}`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="font-oswald text-3xl mb-6 text-[#4E342E]">Selección Salada</h3>
                {renderProductGrid('savory')}
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="font-oswald text-3xl mb-6 text-[#4E342E]">Selección Dulce</h3>
                {renderProductGrid('sweet')}
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="font-oswald text-3xl mb-6 text-[#4E342E]">Bebidas y Café</h3>
                {renderProductGrid('drink')}
              </div>
            )}

            {step === 5 && (
              <div className="max-w-2xl mx-auto bg-white p-8 rounded-sm shadow-lg border-t-4 border-[#7CB342]">
                <h3 className="font-oswald text-3xl mb-8 text-[#4E342E] text-center">Detalles de Entrega</h3>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="font-oswald uppercase text-gray-600">Fecha</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input type="date" className="w-full bg-gray-50 border border-gray-200 p-3 pl-10 rounded-sm focus:border-[#7CB342] focus:outline-none" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="font-oswald uppercase text-gray-600">Hora</label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input type="time" className="w-full bg-gray-50 border border-gray-200 p-3 pl-10 rounded-sm focus:border-[#7CB342] focus:outline-none" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-gray-100">
                    <p className="font-oswald uppercase text-lg text-[#4E342E]">Servicios Adicionales</p>
                    
                    <label className="flex items-center p-4 border rounded-sm cursor-pointer hover:bg-gray-50 transition-colors">
                      <input 
                        type="checkbox" 
                        checked={logistics.setupService}
                        onChange={e => setLogistics({...logistics, setupService: e.target.checked})}
                        className="w-5 h-5 text-[#7CB342] rounded focus:ring-[#7CB342]" 
                      />
                      <div className="ml-4">
                        <span className="block font-bold text-[#4E342E]">Montaje Profesional (+45€)</span>
                        <span className="text-sm text-gray-500">Nuestro equipo monta la mesa, dispone la comida y decora el espacio.</span>
                      </div>
                    </label>

                    <label className="flex items-center p-4 border rounded-sm cursor-pointer hover:bg-gray-50 transition-colors">
                      <input 
                        type="checkbox" 
                        checked={logistics.cutlery}
                        onChange={e => setLogistics({...logistics, cutlery: e.target.checked})}
                        className="w-5 h-5 text-[#7CB342] rounded focus:ring-[#7CB342]" 
                      />
                      <div className="ml-4">
                        <span className="block font-bold text-[#4E342E]">Menaje Compostable (Incluido)</span>
                        <span className="text-sm text-gray-500">Incluir platos, vasos y servilletas de material biodegradable.</span>
                      </div>
                    </label>
                  </div>
                  
                  <div className="pt-4">
                    <label className="font-oswald uppercase text-gray-600">Notas Adicionales</label>
                    <textarea 
                      className="w-full bg-gray-50 border border-gray-200 p-3 rounded-sm focus:border-[#7CB342] focus:outline-none h-24 resize-none"
                      placeholder="Instrucciones de aparcamiento, alergias específicas no listadas..."
                    ></textarea>
                  </div>
                </div>
              </div>
            )}
            
            {step === 6 && (
                <div className="max-w-2xl mx-auto text-center py-10">
                   <div className="w-20 h-20 bg-[#7CB342] rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-xl">
                      <Check size={40} strokeWidth={4} />
                   </div>
                   <h3 className="font-oswald text-4xl font-bold text-[#4E342E] mb-4">¡Todo Listo!</h3>
                   <p className="text-xl text-gray-600 mb-8">Hemos recibido tu configuración. Un gestor te contactará en menos de 2 horas para confirmar disponibilidad y pago.</p>
                   <button onClick={onClose} className="bg-[#4E342E] text-white px-8 py-4 font-oswald text-xl uppercase tracking-wider hover:bg-[#3e2a25] transition-colors rounded-sm">
                      Volver al Inicio
                   </button>
                </div>
            )}

          </div>
        </main>

        {/* Sidebar Summary (Desktop) / Bottom Bar (Mobile) */}
        {step < 6 && (
          <aside className="bg-white border-t md:border-t-0 md:border-l border-gray-200 w-full md:w-80 lg:w-96 flex-none flex flex-col h-auto md:h-full shadow-[-4px_0_20px_rgba(0,0,0,0.05)] z-20">
            <div className="p-6 flex-grow overflow-y-auto hidden md:block">
              <h3 className="font-oswald text-xl uppercase text-[#4E342E] mb-4 border-b border-[#AED581] pb-2">Tu Catering</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Personas</span>
                  <span className="font-bold">{guests}</span>
                </div>
                
                {getSelectedItemsList().length === 0 ? (
                  <p className="text-gray-400 text-sm italic py-4 text-center">Tu caja está vacía</p>
                ) : (
                  <ul className="space-y-3">
                    {getSelectedItemsList().map(({ item, quantity }) => (
                      <li key={item.id} className="flex justify-between items-start text-sm group">
                        <div className="flex-1">
                          <span className="text-[#4E342E] font-medium block">{item.name}</span>
                          <span className="text-xs text-gray-400">x{quantity} ({item.price}€/ud)</span>
                        </div>
                        <span className="font-bold text-[#7CB342]">{(item.price * quantity).toFixed(2)}€</span>
                        <button onClick={() => handleRemoveItem(item.id)} className="ml-2 text-red-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <X size={14} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                
                {logistics.setupService && (
                   <div className="flex justify-between items-start text-sm pt-2 border-t border-dashed border-gray-200">
                      <span className="text-[#4E342E] font-medium">Montaje</span>
                      <span className="font-bold text-[#7CB342]">45.00€</span>
                   </div>
                )}
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-200">
               <div className="flex justify-between items-end mb-4">
                 <span className="font-oswald text-gray-500 uppercase text-sm">Total Estimado</span>
                 <span className="font-oswald text-3xl font-bold text-[#4E342E]">
                   {(totalPrice + (logistics.setupService ? 45 : 0)).toFixed(2)}€
                 </span>
               </div>
               
               <div className="flex gap-2">
                 {step > 1 && (
                   <button 
                     onClick={prevStep}
                     className="flex-1 bg-white border border-gray-300 text-gray-600 py-3 font-oswald uppercase tracking-wide hover:bg-gray-50 transition-colors rounded-sm"
                   >
                     Atrás
                   </button>
                 )}
                 <button 
                   onClick={nextStep}
                   className="flex-[2] bg-[#7CB342] text-white py-3 font-oswald uppercase tracking-wide hover:bg-[#689f38] transition-colors rounded-sm shadow-md flex items-center justify-center gap-2"
                 >
                   {step === 5 ? 'Confirmar Pedido' : 'Siguiente'}
                   <ChevronRight size={18} />
                 </button>
               </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};
