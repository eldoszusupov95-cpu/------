export const USER_LOC = { lat: 42.8726, lng: 74.5924 }

export const TARIFFS = [
  {
    id: 'ec', name: 'Эконом', desc: 'Арзан жана жеткиликтүү', icon: '🚗',
    base: 80, per: 25, time: '3–6', popular: false,
    features: ['Кондиционер', 'Коопсуз', 'Тез'],
    img: 'https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?w=500&q=80',
    models: ['Дэу Матиз', 'Хёндай Акцент', 'Киа Рио', 'ВАЗ 2114'],
    colors: ['Ак', 'Күмүш', 'Кара', 'Кызыл'],
  },
  {
    id: 'co', name: 'Комфорт', desc: 'Ыңгайлуу жана тыкан', icon: '🚙',
    base: 150, per: 40, time: '2–5', popular: true,
    features: ['Кең орундук', 'USB заряд', 'Суу'],
    img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80',
    models: ['Тойота Камри', 'Хёндай Соната', 'VW Поло'],
    colors: ['Кара', 'Күмүш', 'Ак'],
  },
  {
    id: 'bz', name: 'Бизнес', desc: 'Люкс класс · VIP сервис', icon: '🚘',
    base: 300, per: 70, time: '2–4', popular: false,
    features: ['Тери орундук', 'Wi-Fi', 'Сусиндер'],
    img: 'https://images.unsplash.com/photo-1563720223523-0d014f824785?w=500&q=80',
    models: ['BMW 5 Series', 'Мерседес E 220', 'Лексус ES'],
    colors: ['Кара', 'Кара-кызгылт'],
  },
]

export const DRIVER_PHOTOS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80',
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
]

export const DRIVER_NAMES = [
  'Айбек Д.', 'Санжар К.', 'Эрлан М.', 'Нурбек А.',
  'Азамат Б.', 'Талант Р.', 'Дастан У.', 'Марат С.',
]

export const PARKS = [
  { name: 'Партнёр Яндекс', city: 'Бишкек', addr: 'Абдурахманова 37А', rating: 4.8, free: 5, lat: 42.8746, lng: 74.5698, img: 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=400&q=75' },
  { name: 'Фортуна 77',     city: 'Бишкек', addr: 'Сайдуллаева 107',   rating: 4.5, free: 8, lat: 42.860,  lng: 74.600,  img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75' },
  { name: 'Бишкек Экспресс',city: 'Бишкек', addr: 'Чүй пр. 168',       rating: 4.9, free:12, lat: 42.868,  lng: 74.595,  img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=75' },
  { name: 'Достук Парк',    city: 'Бишкек', addr: 'Эмира Темира 242',   rating: 4.2, free: 3, lat: 42.885,  lng: 74.540,  img: 'https://images.unsplash.com/photo-1600661653561-629509216228?w=400&q=75' },
]

export const PLACES = [
  { name: 'Аэропорт «Манас»', addr: 'Чүй облусу',      icon: '✈️', lat: 42.8474, lng: 74.4776 },
  { name: 'Ош базары',        addr: 'Чүй пр.',          icon: '🛒', lat: 42.8683, lng: 74.5788 },
  { name: 'ЦУМ Бишкек',      addr: 'Чүй пр. 155',      icon: '🏬', lat: 42.8703, lng: 74.5952 },
  { name: 'Дордой базары',    addr: 'Бишкек чыгыш',     icon: '🏪', lat: 42.9000, lng: 74.6200 },
  { name: 'АУЦА',             addr: 'Аалы Токомбаев 7а', icon: '🎓', lat: 42.8600, lng: 74.5900 },
  { name: 'Хан-Тенир СМ',    addr: 'Манас пр. 55',      icon: '🏢', lat: 42.8750, lng: 74.6050 },
  { name: 'Бишкек Парк',     addr: 'Байтик баатыр 13',  icon: '🏬', lat: 42.8655, lng: 74.5830 },
  { name: 'Лейле СМ',        addr: 'Ибраимова 117',     icon: '🛍️', lat: 42.8780, lng: 74.5780 },
  { name: 'БГМУ',            addr: 'Ахунбаева 92',      icon: '🏥', lat: 42.8620, lng: 74.5720 },
  { name: 'Жаш Гвардия',     addr: 'Бишкек борбор',    icon: '🌳', lat: 42.8720, lng: 74.5920 },
  { name: 'Токтогул к.',     addr: 'Бишкек',            icon: '📍', lat: 42.8740, lng: 74.5840 },
  { name: 'Манас аймагы',    addr: 'Чүй пр.',           icon: '🏠', lat: 42.8726, lng: 74.5924 },
]

export function rnd(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a }
export function pick(arr)  { return arr[rnd(0, arr.length - 1)] }

export function calcDist(frc, toc) {
  if (!frc || !toc) return rnd(5, 20)
  const R = 6371
  const dLa = (toc.lat - frc.lat) * Math.PI / 180
  const dLn = (toc.lng - frc.lng) * Math.PI / 180
  const a = Math.sin(dLa / 2) ** 2 +
    Math.cos(frc.lat * Math.PI / 180) * Math.cos(toc.lat * Math.PI / 180) * Math.sin(dLn / 2) ** 2
  return Math.max(2, Math.round(2 * R * Math.asin(Math.sqrt(a)) * 10) / 10)
}

// Extra car images for park page
export const PARK_IMGS = [
  'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?w=400&q=75',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=75',
  'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&q=75',
  'https://images.unsplash.com/photo-1600661653561-629509216228?w=400&q=75',
]

// Update parks with images
PARKS[0].img = PARK_IMGS[0]
PARKS[1].img = PARK_IMGS[1]
PARKS[2].img = PARK_IMGS[2]
PARKS[3].img = PARK_IMGS[3]
