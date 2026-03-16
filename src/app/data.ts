export type Allergen = 'gluten' | 'lactose' | 'nuts' | 'vegetarian' | 'vegan';

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: 'savory' | 'sweet' | 'drink';
  price: number;
  serves: number; // How many people this item typically serves/is for
  minOrder: number;
  allergens: Allergen[];
  image: string;
  piecesPerUnit?: number; // e.g., 12 sandwiches
};

export const MENU_ITEMS: MenuItem[] = [
  // SAVORY
  {
    id: 'sav-1',
    name: 'Bandeja Mini Sandwiches Gourmet',
    description: 'Surtido de mini sandwiches variados: jamón ibérico, queso brie, salmón y vegetal.',
    category: 'savory',
    price: 35.00,
    serves: 10,
    minOrder: 1,
    allergens: ['gluten', 'lactose'],
    image: 'https://images.unsplash.com/photo-1730871082203-bdf57577996c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pJTIwc2FuZHdpY2hlcyUyMGNhdGVyaW5nJTIwcGxhdHRlcnxlbnwxfHx8fDE3NzA3MzcwMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    piecesPerUnit: 20
  },
  {
    id: 'sav-2',
    name: 'Caja Croquetas Artesanas',
    description: 'Croquetas cremosas de jamón y boletus. Crujientes por fuera, melosas por dentro.',
    category: 'savory',
    price: 28.50,
    serves: 8,
    minOrder: 1,
    allergens: ['gluten', 'lactose'],
    image: 'https://images.unsplash.com/photo-1616895428703-598b1d6fe4f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFuaXNoJTIwY3JvcXVldGFzJTIwY2F0ZXJpbmd8ZW58MXx8fHwxNzcwNzM3MDEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    piecesPerUnit: 24
  },
  {
    id: 'sav-3',
    name: 'Empanadillas Argentinas',
    description: 'Surtido de carne suave, pollo y humita (maíz y bechamel).',
    category: 'savory',
    price: 32.00,
    serves: 8,
    minOrder: 1,
    allergens: ['gluten', 'lactose'],
    image: 'https://images.unsplash.com/photo-1618255361046-ef2b21557863?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwY2F0ZXJpbmclMjBmb29kJTIwc3ByZWFkJTIwY2FuYXBlc3xlbnwxfHx8fDE3NzA3MzQ3NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    piecesPerUnit: 12
  },
  {
    id: 'sav-4',
    name: 'Brochetas Caprese',
    description: 'Mozzarella fresca, tomate cherry y albahaca con aceite de oliva.',
    category: 'savory',
    price: 25.00,
    serves: 10,
    minOrder: 1,
    allergens: ['lactose', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1768726136209-5478a6110ce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwaGVhbHRoeSUyMGNhdGVyaW5nfGVufDF8fHx8MTc3MDczNDc3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    piecesPerUnit: 20
  },

  // SWEET
  {
    id: 'swt-1',
    name: 'Bandeja Mini Bollería',
    description: 'Mini croissants, napolitanas de chocolate y caracolas.',
    category: 'sweet',
    price: 24.00,
    serves: 10,
    minOrder: 1,
    allergens: ['gluten', 'lactose', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1767515341338-5ee3508d792a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pJTIwcGFzdHJpZXMlMjBjYXRlcmluZ3xlbnwxfHx8fDE3NzA3MzcwMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    piecesPerUnit: 24
  },
  {
    id: 'swt-2',
    name: 'Brochetas de Fruta Fresca',
    description: 'Fruta de temporada cortada y presentada en brochetas fáciles de comer.',
    category: 'sweet',
    price: 30.00,
    serves: 12,
    minOrder: 1,
    allergens: ['vegan', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1634562007472-15e920d5daaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcnVpdCUyMHNrZXdlcnMlMjBjYXRlcmluZ3xlbnwxfHx8fDE3NzA3MzcwMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    piecesPerUnit: 20
  },
  {
    id: 'swt-3',
    name: 'Brownie Bites',
    description: 'Dados de brownie de chocolate intenso con nueces.',
    category: 'sweet',
    price: 28.00,
    serves: 10,
    minOrder: 1,
    allergens: ['gluten', 'lactose', 'nuts', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1763129962543-3599f976d1d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2F0ZXJpbmclMjBnb3VybWV0fGVufDF8fHx8MTc3MDczNDc3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    piecesPerUnit: 24
  },

  // DRINKS
  {
    id: 'drk-1',
    name: 'Termo Café Arábica (3L)',
    description: 'Café recién hecho. Incluye leche, azúcar, sacarina y vasos compostables.',
    category: 'drink',
    price: 22.00,
    serves: 12,
    minOrder: 1,
    allergens: ['vegan', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1759415406429-e100ffdacaaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjB0aGVybW9zJTIwY2F0ZXJpbmd8ZW58MXx8fHwxNzcwNzM3MDEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'drk-2',
    name: 'Zumo de Naranja Natural',
    description: 'Botellas individuales de zumo recién exprimido.',
    category: 'drink',
    price: 3.50,
    serves: 1,
    minOrder: 5,
    allergens: ['vegan', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1550234699-2ebb2d96dfa7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwaGVhbHRoeSUyMGNhdGVyaW5nfGVufDF8fHx8MTc3MDczNDc3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    id: 'drk-3',
    name: 'Agua Mineral',
    description: 'Botella de agua 50cl.',
    category: 'drink',
    price: 1.50,
    serves: 1,
    minOrder: 5,
    allergens: ['vegan', 'vegetarian'],
    image: 'https://images.unsplash.com/photo-1722614170069-cd28c9558a10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGx1bmNoJTIwY2F0ZXJpbmclMjBib3hlc3xlbnwxfHx8fDE3NzA3MzQ3NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  }
];

export const PRESET_PACKS = [
  {
    id: 'pack-20',
    title: 'Coffee Break Básico',
    guests: 20,
    items: ['sav-1', 'swt-1', 'drk-1', 'drk-1'], // IDs referencing MENU_ITEMS
    price: 145.00,
    image: 'https://images.unsplash.com/photo-1671893671463-4f5664c5a299?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXRlcmluZyUyMGNvZmZlZSUyMGJyZWFrJTIwYnVmZmV0fGVufDF8fHx8MTc3MDczNzAxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 'pack-40',
    title: 'Pausa Media Mañana',
    guests: 40,
    items: ['sav-1', 'sav-1', 'sav-2', 'swt-1', 'swt-1', 'swt-2', 'drk-1', 'drk-1', 'drk-1', 'drk-3'],
    price: 380.00,
    image: 'https://images.unsplash.com/photo-1730871082203-bdf57577996c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pJTIwc2FuZHdpY2hlcyUyMGNhdGVyaW5nJTIwcGxhdHRlcnxlbnwxfHx8fDE3NzA3MzcwMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: 'pack-60',
    title: 'Merienda Completa',
    guests: 60,
    items: ['sav-1', 'sav-1', 'sav-1', 'sav-4', 'sav-4', 'swt-1', 'swt-1', 'swt-3', 'swt-3', 'drk-1', 'drk-1', 'drk-1', 'drk-1', 'drk-3'],
    price: 590.00,
    image: 'https://images.unsplash.com/photo-1767515341338-5ee3508d792a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pJTIwcGFzdHJpZXMlMjBjYXRlcmluZ3xlbnwxfHx8fDE3NzA3MzcwMTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  }
];
