export interface DrinkItem {
  id: string;
  name: string;
  price: number;
  volume: string;
  origin: string;
  description: string;
  image: string;
  badge?: string;
  category: 'classic' | 'cold' | 'signature' | 'pastry';
}

export const SIGNATURE_DRINKS: DrinkItem[] = [
  {
    id: 'espresso',
    name: 'Эспрессо',
    price: 200,
    volume: '35 мл',
    origin: 'Эфиопия Гуджи • тёмный шоколад, бергамот',
    description: 'Плотный шот с бархатистой крема и долгим послевкусием горького какао.',
    image: './images/espresso.jpg',
    badge: 'Выбор бариста',
    category: 'classic',
  },
  {
    id: 'latte',
    name: 'Латте',
    price: 250,
    volume: '300 мл',
    origin: 'Бразилия Серрадо • жареный фундук, карамель',
    description: 'Двойная порция эспрессо и шёлковое взбитое молоко с естественной сладостью.',
    image: './images/latte.jpg',
    category: 'classic',
  },
  {
    id: 'cappuccino',
    name: 'Капучино',
    price: 250,
    volume: '250 мл',
    origin: 'Колумбия Уила • молочный шоколад, спелая вишня',
    description: 'Идеальный баланс насыщенного эспрессо, тёплого молока и плотной глянцевой пены.',
    image: './images/cappuccino.jpg',
    badge: 'Хит',
    category: 'classic',
  },
  {
    id: 'iced-coffee',
    name: 'Айс-кофе',
    price: 280,
    volume: '350 мл',
    origin: 'Кения АА • чёрная смородина, тростниковый сахар',
    description: 'Освежающий эспрессо на кристальном льду с холодным молоком и нотой карамели.',
    image: './images/iced-coffee.jpg',
    category: 'cold',
  },
  {
    id: 'matcha-latte',
    name: 'Матча латте',
    price: 300,
    volume: '280 мл',
    origin: 'Удзи, Япония • церемониальный сорт, сливочность',
    description: 'Японский зелёный чай высшего грейда, взбитый бамбуковым венчиком с овсяным или коровьим молоком.',
    image: './images/matcha-latte.jpg',
    badge: 'Церемониальный',
    category: 'signature',
  },
];

export const FULL_MENU_EXTRA: DrinkItem[] = [
  {
    id: 'flat-white',
    name: 'Флэт Уайт',
    price: 270,
    volume: '200 мл',
    origin: 'Двойной ристретто • бархатистое молоко',
    description: 'Концентрированный кофейный вкус с тонким слоем микропены.',
    image: './images/espresso.jpg',
    category: 'classic',
  },
  {
    id: 'raf-caramel',
    name: 'Раф Солёная карамель',
    price: 340,
    volume: '300 мл',
    origin: 'Авторская рецептура • домашняя карамель',
    description: 'Сливочная текстура, ваниль Бурбон и щепотка морской соли Мальдон.',
    image: './images/latte.jpg',
    badge: 'Фирменный',
    category: 'signature',
  },
  {
    id: 'bumble-coffee',
    name: 'Бамбл кофе',
    price: 330,
    volume: '350 мл',
    origin: 'Эспрессо • свежевыжатый апельсин • карамель',
    description: 'Яркий цитрусовый контраст с плотным эспрессо и колотым льдом.',
    image: './images/iced-coffee.jpg',
    category: 'cold',
  },
  {
    id: 'croissant',
    name: 'Круассан на сливочном масле',
    price: 240,
    volume: '95 г',
    origin: 'Утренняя выпечка • французское масло 82.5%',
    description: 'Хрустящие золотистые слои и воздушный сливочный мякиш.',
    image: './images/dessert-promo.jpg',
    category: 'pastry',
  },
  {
    id: 'caramel-tart',
    name: 'Тарт с солёной карамелью и ганашем',
    price: 360,
    volume: '130 г',
    origin: 'Бельгийский тёмный шоколад 70%',
    description: 'Песочная основа с какао, тягучая карамель и шёлковый шоколадный ганаш.',
    image: './images/dessert-promo.jpg',
    badge: 'К эспрессо',
    category: 'pastry',
  },
];
