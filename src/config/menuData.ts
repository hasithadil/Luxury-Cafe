import { IMAGES } from './images';

export type MenuCategory = 'All' | 'Rice & Curry' | 'Kottu' | 'Noodles' | 'Snacks' | 'Drinks';

export interface MenuItem {
    id: number;
    name: string;
    description: string;
    priceLKR: number;
    priceUSD: string;
    image: string;
    category: Exclude<MenuCategory, 'All'>;
    featured?: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
    'All',
    'Rice & Curry',
    'Kottu',
    'Noodles',
    'Snacks',
    'Drinks',
];

export const MENU_ITEMS: MenuItem[] = [
    {
        id: 1,
        name: 'Chicken Kottu',
        description: 'Classic Sri Lankan kottu with shredded roti, tender chicken, fresh vegetables, and a rich spiced gravy. A street-food legend.',
        priceLKR: 950,
        priceUSD: '~$3.10',
        image: IMAGES.menu.kottu,
        category: 'Kottu',
        featured: true,
    },
    {
        id: 2,
        name: 'Beef Kottu Special',
        description: 'Our signature kottu with slow-cooked beef, caramelized onions, egg, and house-blend spices for a deeply satisfying meal.',
        priceLKR: 1100,
        priceUSD: '~$3.60',
        image: IMAGES.menu.kottu,
        category: 'Kottu',
    },
    {
        id: 3,
        name: 'Beef Noodles',
        description: 'Stir-fried noodles with tender beef strips, crisp vegetables, and fragrant spices — a perfect Asian fusion on Sri Lankan streets.',
        priceLKR: 900,
        priceUSD: '~$2.95',
        image: IMAGES.menu.noodles,
        category: 'Noodles',
        featured: true,
    },
    {
        id: 4,
        name: 'Chicken Noodles',
        description: 'Wok-tossed egg noodles with juicy chicken pieces, colorful peppers, and a savory soy-spice blend.',
        priceLKR: 850,
        priceUSD: '~$2.80',
        image: IMAGES.menu.noodles,
        category: 'Noodles',
    },
    {
        id: 5,
        name: 'Rice & Curry Plate',
        description: 'Traditional Sri Lankan rice served with 4 aromatic curries, coconut sambol, papadum, and pol roti. A true taste of the island.',
        priceLKR: 800,
        priceUSD: '~$2.60',
        image: IMAGES.menu.riceCurry,
        category: 'Rice & Curry',
        featured: true,
    },
    {
        id: 6,
        name: 'Vegetable Fried Rice',
        description: 'Wok-tossed fragrant rice with seasonal fresh vegetables, eggs, and aromatic spices. Light, wholesome and delicious.',
        priceLKR: 650,
        priceUSD: '~$2.10',
        image: IMAGES.menu.friedRice,
        category: 'Rice & Curry',
    },
    {
        id: 7,
        name: 'Egg Fried Rice',
        description: 'Fluffy fried rice tossed with farm-fresh eggs, spring onions, and our secret seasoning blend.',
        priceLKR: 700,
        priceUSD: '~$2.30',
        image: IMAGES.menu.friedRice,
        category: 'Rice & Curry',
    },
    {
        id: 8,
        name: 'Crispy Snack Platter',
        description: 'Assorted Sri Lankan street snacks — wade, rolls, cutlets, and more. Perfect for sharing.',
        priceLKR: 600,
        priceUSD: '~$1.95',
        image: 'https://placehold.co/400x300/1A1A1A/C9A84C?text=Snack+Platter',
        category: 'Snacks',
    },
    {
        id: 9,
        name: 'Banana Fritters',
        description: 'Golden deep-fried banana in a spiced batter, served warm with honey and a dusting of cinnamon.',
        priceLKR: 400,
        priceUSD: '~$1.30',
        image: 'https://placehold.co/400x300/1A1A1A/C9A84C?text=Banana+Fritters',
        category: 'Snacks',
    },
    {
        id: 10,
        name: 'Lion Lager',
        description: "Sri Lanka's iconic beer — crisp, refreshing, and the perfect companion to bold spiced dishes.",
        priceLKR: 500,
        priceUSD: '~$1.65',
        image: IMAGES.menu.lionLager,
        category: 'Drinks',
    },
    {
        id: 11,
        name: 'Fresh King Coconut',
        description: 'Straight from the tree — sweet, hydrating king coconut water served chilled in the shell with a fresh straw.',
        priceLKR: 200,
        priceUSD: '~$0.65',
        image: IMAGES.menu.coconut,
        category: 'Drinks',
        featured: true,
    },
    {
        id: 12,
        name: 'Fresh Fruit Juice',
        description: "Seasonal tropical fruit juices — watermelon, mango, pineapple or papaya. Made fresh to order.",
        priceLKR: 350,
        priceUSD: '~$1.15',
        image: 'https://placehold.co/400x300/1A1A1A/C9A84C?text=Fruit+Juice',
        category: 'Drinks',
    },
];
