import type { Category, Product } from '../types';

/* ============================================================
   CARTA DEL RESTAURANTE
   Contenido de demostración (ficticio). Edita, elimina o agrega
   productos libremente: la interfaz se arma sola a partir de
   estos arreglos.
   ------------------------------------------------------------
   Las imágenes viven en /public/img/products en dos tamaños:
   <slug>-420.webp  (tarjetas)  y  <slug>-840.webp  (detalle/@2x)
   ============================================================ */

export const categories: Category[] = [
  { id: 'hamburguesas', name: 'Hamburguesas', description: 'Carne 100% res a la plancha, pan brioche tostado.' },
  { id: 'pizzas', name: 'Pizzas', description: 'Masa fermentada 48 horas, horneada al momento.' },
  { id: 'yaroas', name: 'Yaroas', description: 'La reina de la esquina: papas, carne y queso derretido.' },
  { id: 'picaderas', name: 'Picaderas', description: 'Para compartir… o no compartir con nadie.' },
  { id: 'bebidas', name: 'Bebidas', description: 'Jugos naturales del día y frías bien frías.' },
  { id: 'postres', name: 'Postres', description: 'El cierre dulce que siempre cabe.' },
];

const img = (slug: string) => ({
  image: `/img/products/${slug}-420.webp`,
  image2x: `/img/products/${slug}-840.webp`,
});

export const products: Product[] = [
  /* ---------------- HAMBURGUESAS ---------------- */
  {
    id: 'doble-criminal',
    name: 'La Doble Criminal',
    description: 'Doble carne de 4 oz, doble queso cheddar, bacon crujiente y salsa criminal de la casa.',
    price: 450,
    categoryId: 'hamburguesas',
    available: true,
    popular: true,
    featured: true,
    tag: 'La más pedida',
    ...img('doble-criminal'),
  },
  {
    id: 'burger-clasica',
    name: 'Burger Clásica',
    description: 'Carne de 4 oz, queso americano, lechuga, tomate, cebolla y mayoketchup.',
    price: 280,
    categoryId: 'hamburguesas',
    available: true,
    ...img('burger-clasica'),
  },
  {
    id: 'burger-bacon-bbq',
    name: 'Bacon BBQ',
    description: 'Carne de 4 oz, tiras de bacon ahumado, aros de cebolla y salsa BBQ de tamarindo.',
    price: 390,
    categoryId: 'hamburguesas',
    available: true,
    featured: true,
    ...img('burger-bacon'),
  },
  {
    id: 'pollo-crispy',
    name: 'Pollo Crispy',
    description: 'Pechuga empanizada bien crujiente, repollo morado, pepinillos y salsa picante suave.',
    price: 330,
    categoryId: 'hamburguesas',
    available: true,
    popular: true,
    ...img('pollo-crispy'),
  },

  /* ---------------- PIZZAS ---------------- */
  {
    id: 'pizza-pepperoni',
    name: 'Pizza Pepperoni',
    description: 'Mediana de 12". Salsa de tomate natural, mozzarella y pepperoni hasta el borde.',
    price: 550,
    categoryId: 'pizzas',
    available: true,
    popular: true,
    featured: true,
    ...img('pizza-pepperoni'),
  },
  {
    id: 'pizza-cuatro-quesos',
    name: 'Pizza Cuatro Quesos',
    description: 'Mediana de 12". Mozzarella, cheddar, parmesano y queso de hoja dominicano.',
    price: 600,
    categoryId: 'pizzas',
    available: true,
    ...img('pizza-cuatro-quesos'),
  },
  {
    id: 'pizza-margarita',
    name: 'Pizza Margarita',
    description: 'Mediana de 12". Tomate San Marzano, mozzarella fresca y albahaca del patio.',
    price: 480,
    categoryId: 'pizzas',
    available: true,
    ...img('pizza-margarita'),
  },
  {
    id: 'pizza-bbq-pollo',
    name: 'Pizza BBQ de Pollo',
    description: 'Mediana de 12". Pollo a la parrilla, cebolla morada, piña y salsa BBQ.',
    price: 620,
    categoryId: 'pizzas',
    available: false,
    ...img('pizza-bbq-pollo'),
  },

  /* ---------------- YAROAS ---------------- */
  {
    id: 'yaroa-suprema',
    name: 'Yaroa Suprema',
    description: 'Papas fritas, carne de res, pollo, salchicha, queso gratinado y las tres salsas.',
    price: 350,
    categoryId: 'yaroas',
    available: true,
    popular: true,
    featured: true,
    tag: 'Para compartir',
    ...img('yaroa-suprema'),
  },
  {
    id: 'yaroa-pollo',
    name: 'Yaroa de Pollo',
    description: 'Papas fritas con pollo desmenuzado, queso derretido, kétchup y mayonesa de ajo.',
    price: 280,
    categoryId: 'yaroas',
    available: true,
    ...img('yaroa-pollo'),
  },
  {
    id: 'yaroa-mixta',
    name: 'Yaroa Mixta',
    description: 'Res y pollo sobre papas, bañadas en queso cheddar y tocineta picada.',
    price: 320,
    categoryId: 'yaroas',
    available: true,
    popular: true,
    ...img('yaroa-mixta'),
  },

  /* ---------------- PICADERAS ---------------- */
  {
    id: 'papas-cargadas',
    name: 'Papas Cargadas',
    description: 'Papas gruesas con cheddar derretido, tocineta y cebollín. Porción generosa.',
    price: 250,
    categoryId: 'picaderas',
    available: true,
    popular: true,
    ...img('papas-cargadas'),
  },
  {
    id: 'chimi-especial',
    name: 'Chimi Especial',
    description: 'Pan de agua tostado, carne molida sazonada, repollo, tomate y salsa rosada.',
    price: 200,
    categoryId: 'picaderas',
    available: true,
    featured: true,
    tag: 'Clásico de esquina',
    ...img('chimi-especial'),
  },
  {
    id: 'alitas-bbq',
    name: 'Alitas BBQ (8 uds.)',
    description: 'Alitas glaseadas en BBQ picante, con encurtido de cebolla y dip de ranch.',
    price: 390,
    categoryId: 'picaderas',
    available: true,
    ...img('alitas-bbq'),
  },
  {
    id: 'chicharron-pollo',
    name: 'Chicharrón de Pollo',
    description: 'Trozos de pollo marinados en limón y orégano, fritos al momento. Con casabe.',
    price: 350,
    categoryId: 'picaderas',
    available: true,
    popular: true,
    ...img('chicharron-pollo'),
  },
  {
    id: 'empanadas',
    name: 'Empanadas Criollas (3 uds.)',
    description: 'Rellenas de queso, pollo o carne molida. Masa crujiente y sofrito de la casa.',
    price: 180,
    categoryId: 'picaderas',
    available: true,
    ...img('empanadas'),
  },
  {
    id: 'maduros',
    name: 'Maduros Fritos',
    description: 'Plátano maduro frito, dulce y caramelizado. El acompañante de siempre.',
    price: 150,
    categoryId: 'picaderas',
    available: true,
    ...img('maduros'),
  },
  {
    id: 'papas-fritas',
    name: 'Papas Fritas',
    description: 'Corte fino, doble fritura y sal marina. Crujientes de verdad.',
    price: 130,
    categoryId: 'picaderas',
    available: true,
    ...img('papas-fritas'),
  },

  /* ---------------- BEBIDAS ---------------- */
  {
    id: 'jugo-chinola',
    name: 'Jugo de Chinola',
    description: 'Natural, exprimido del día, servido bien frío con hielo.',
    price: 100,
    categoryId: 'bebidas',
    available: true,
    popular: true,
    ...img('jugo-chinola'),
  },
  {
    id: 'limonada',
    name: 'Limonada con Hierbabuena',
    description: 'Limón criollo, hierbabuena fresca y un toque de miel.',
    price: 120,
    categoryId: 'bebidas',
    available: true,
    ...img('limonada'),
  },
  {
    id: 'morir-sonando',
    name: 'Morir Soñando',
    description: 'Jugo de naranja con leche evaporada y mucho hielo. El de toda la vida.',
    price: 130,
    categoryId: 'bebidas',
    available: true,
    popular: true,
    ...img('morir-sonando'),
  },
  {
    id: 'batida-fresa',
    name: 'Batida de Fresa',
    description: 'Fresas, leche y hielo. Cremosa y bien fría.',
    price: 170,
    categoryId: 'bebidas',
    available: true,
    ...img('batida-fresa'),
  },
  {
    id: 'cerveza',
    name: 'Cerveza Jumbo',
    description: 'Bien fría, como debe ser. Solo para mayores de 18 años.',
    price: 220,
    categoryId: 'bebidas',
    available: true,
    ...img('cerveza'),
  },

  /* ---------------- POSTRES ---------------- */
  {
    id: 'brownie-helado',
    name: 'Brownie con Helado',
    description: 'Brownie tibio de chocolate con bola de helado de vainilla y sirope.',
    price: 180,
    categoryId: 'postres',
    available: true,
    popular: true,
    featured: true,
    ...img('brownie-helado'),
  },
  {
    id: 'flan-criollo',
    name: 'Flan Criollo',
    description: 'Flan de leche hecho en casa, con su caramelo oscuro. Porción individual.',
    price: 150,
    categoryId: 'postres',
    available: true,
    ...img('flan'),
  },
  {
    id: 'tres-leches',
    name: 'Bizcocho Tres Leches',
    description: 'Esponjoso, bien remojado, con merengue y fresa encima.',
    price: 190,
    categoryId: 'postres',
    available: true,
    ...img('tres-leches'),
  },
  {
    id: 'copa-oreo',
    name: 'Copa de Chocolate y Oreo',
    description: 'Capas de mousse de chocolate, galleta triturada y crema batida.',
    price: 200,
    categoryId: 'postres',
    available: true,
    ...img('copa-oreo'),
  },
];

/** Productos de una categoría, respetando el orden del arreglo. */
export const productsByCategory = (categoryId: string): Product[] =>
  products.filter((p) => p.categoryId === categoryId);
