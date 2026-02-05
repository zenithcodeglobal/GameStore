// Game and Package data types
export interface Package {
  id: string;
  name: string;
  amount: number;
  price: number;
  currency: string;
}

export interface Game {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  publisher: string;
  requiresPlayerId: boolean;
  playerIdLabel?: string;
  playerIdPlaceholder?: string;
  packages: Package[];
}

export interface Order {
  id: string;
  gameId: string;
  gameName: string;
  packageId: string;
  packageName: string;
  playerId?: string;
  amount: number;
  price: number;
  currency: string;
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
  createdAt: string;
}

// Hardcoded game data
export const games: Game[] = [
  {
    id: 'ml',
    name: 'Mobile Legends',
    slug: 'mobile-legends',
    image: '/games/mobile-legends.jpg',
    description: 'Top up diamonds for Mobile Legends: Bang Bang',
    publisher: 'Moonton',
    requiresPlayerId: true,
    playerIdLabel: 'User ID',
    playerIdPlaceholder: 'Enter your User ID (e.g., 123456789)',
    packages: [
      { id: 'ml-86', name: '86 Diamonds', amount: 86, price: 1.49, currency: 'USD' },
      { id: 'ml-172', name: '172 Diamonds', amount: 172, price: 2.89, currency: 'USD' },
      { id: 'ml-257', name: '257 Diamonds', amount: 257, price: 4.29, currency: 'USD' },
      { id: 'ml-344', name: '344 Diamonds', amount: 344, price: 5.69, currency: 'USD' },
      { id: 'ml-514', name: '514 Diamonds', amount: 514, price: 8.49, currency: 'USD' },
      { id: 'ml-706', name: '706 Diamonds', amount: 706, price: 11.49, currency: 'USD' },
    ],
  },
  {
    id: 'ff',
    name: 'Free Fire',
    slug: 'free-fire',
    image: '/games/free-fire.jpg',
    description: 'Purchase diamonds for Garena Free Fire',
    publisher: 'Garena',
    requiresPlayerId: true,
    playerIdLabel: 'Player ID',
    playerIdPlaceholder: 'Enter your Player ID',
    packages: [
      { id: 'ff-100', name: '100 Diamonds', amount: 100, price: 0.99, currency: 'USD' },
      { id: 'ff-310', name: '310 Diamonds', amount: 310, price: 2.99, currency: 'USD' },
      { id: 'ff-520', name: '520 Diamonds', amount: 520, price: 4.99, currency: 'USD' },
      { id: 'ff-1060', name: '1060 Diamonds', amount: 1060, price: 9.99, currency: 'USD' },
      { id: 'ff-2180', name: '2180 Diamonds', amount: 2180, price: 19.99, currency: 'USD' },
    ],
  },
  {
    id: 'pubgm',
    name: 'PUBG Mobile',
    slug: 'pubg-mobile',
    image: '/games/pubg-mobile.jpg',
    description: 'Get UC for PUBG Mobile instantly',
    publisher: 'Tencent',
    requiresPlayerId: true,
    playerIdLabel: 'Player ID',
    playerIdPlaceholder: 'Enter your PUBG Mobile ID',
    packages: [
      { id: 'pubg-60', name: '60 UC', amount: 60, price: 0.99, currency: 'USD' },
      { id: 'pubg-325', name: '325 UC', amount: 325, price: 4.99, currency: 'USD' },
      { id: 'pubg-660', name: '660 UC', amount: 660, price: 9.99, currency: 'USD' },
      { id: 'pubg-1800', name: '1800 UC', amount: 1800, price: 24.99, currency: 'USD' },
      { id: 'pubg-3850', name: '3850 UC', amount: 3850, price: 49.99, currency: 'USD' },
    ],
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    slug: 'genshin-impact',
    image: '/games/genshin-impact.jpg',
    description: 'Top up Genesis Crystals for Genshin Impact',
    publisher: 'miHoYo',
    requiresPlayerId: true,
    playerIdLabel: 'UID',
    playerIdPlaceholder: 'Enter your Genshin UID (9 digits)',
    packages: [
      { id: 'gi-60', name: '60 Genesis Crystals', amount: 60, price: 0.99, currency: 'USD' },
      { id: 'gi-300', name: '300 Genesis Crystals', amount: 300, price: 4.99, currency: 'USD' },
      { id: 'gi-980', name: '980 Genesis Crystals', amount: 980, price: 14.99, currency: 'USD' },
      { id: 'gi-1980', name: '1980 Genesis Crystals', amount: 1980, price: 29.99, currency: 'USD' },
      { id: 'gi-3280', name: '3280 Genesis Crystals', amount: 3280, price: 49.99, currency: 'USD' },
      { id: 'gi-6480', name: '6480 Genesis Crystals', amount: 6480, price: 99.99, currency: 'USD' },
    ],
  },
  {
    id: 'valorant',
    name: 'Valorant',
    slug: 'valorant',
    image: '/games/valorant.jpg',
    description: 'Purchase Valorant Points (VP)',
    publisher: 'Riot Games',
    requiresPlayerId: true,
    playerIdLabel: 'Riot ID',
    playerIdPlaceholder: 'Enter your Riot ID (e.g., Player#TAG)',
    packages: [
      { id: 'val-475', name: '475 VP', amount: 475, price: 4.99, currency: 'USD' },
      { id: 'val-1000', name: '1000 VP', amount: 1000, price: 9.99, currency: 'USD' },
      { id: 'val-2050', name: '2050 VP', amount: 2050, price: 19.99, currency: 'USD' },
      { id: 'val-3650', name: '3650 VP', amount: 3650, price: 34.99, currency: 'USD' },
      { id: 'val-5350', name: '5350 VP', amount: 5350, price: 49.99, currency: 'USD' },
      { id: 'val-11000', name: '11000 VP', amount: 11000, price: 99.99, currency: 'USD' },
    ],
  },
  {
    id: 'codm',
    name: 'Call of Duty Mobile',
    slug: 'call-of-duty-mobile',
    image: '/games/cod-mobile.jpg',
    description: 'Buy CP for Call of Duty: Mobile',
    publisher: 'Activision',
    requiresPlayerId: true,
    playerIdLabel: 'Player UID',
    playerIdPlaceholder: 'Enter your COD Mobile UID',
    packages: [
      { id: 'cod-80', name: '80 CP', amount: 80, price: 0.99, currency: 'USD' },
      { id: 'cod-400', name: '400 CP', amount: 400, price: 4.99, currency: 'USD' },
      { id: 'cod-800', name: '800 CP', amount: 800, price: 9.99, currency: 'USD' },
      { id: 'cod-2000', name: '2000 CP', amount: 2000, price: 24.99, currency: 'USD' },
      { id: 'cod-5000', name: '5000 CP', amount: 5000, price: 49.99, currency: 'USD' },
    ],
  },
];

// Helper functions
export function getGameBySlug(slug: string): Game | undefined {
  return games.find((game) => game.slug === slug);
}

export function getPackageById(game: Game, packageId: string): Package | undefined {
  return game.packages.find((pkg) => pkg.id === packageId);
}

// Mock order generation
export function createMockOrder(
  game: Game,
  pkg: Package,
  playerId?: string
): Order {
  const statuses: Order['status'][] = ['PENDING', 'SUCCESS', 'FAILED'];
  const randomStatus = statuses[Math.floor(Math.random() * 3)];
  
  return {
    id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    gameId: game.id,
    gameName: game.name,
    packageId: pkg.id,
    packageName: pkg.name,
    playerId,
    amount: pkg.amount,
    price: pkg.price,
    currency: pkg.currency,
    status: randomStatus,
    createdAt: new Date().toISOString(),
  };
}
