export interface Review {
    id: number;
    name: string;
    country: string;
    flag: string;
    rating: number;
    text: string;
    date: string;
}

export const REVIEWS: Review[] = [
    {
        id: 1,
        name: 'Sophie Laurent',
        country: 'France',
        flag: '🇫🇷',
        rating: 5,
        text: 'Absolutely phenomenal! We visited Luxury Cafe after a safari at Udawalawa and it was the highlight of our trip. The Chicken Kottu was unlike anything we\'ve ever tasted — rich, spicy, and utterly authentic. The ambiance is magical.',
        date: 'January 2025',
    },
    {
        id: 2,
        name: 'Thomas Müller',
        country: 'Germany',
        flag: '🇩🇪',
        rating: 5,
        text: 'A hidden gem in Sri Lanka. The Rice & Curry plate brought me to tears — so many flavors in one meal. The staff were incredibly warm and welcoming. We came back three nights in a row. Cannot recommend enough!',
        date: 'February 2025',
    },
    {
        id: 3,
        name: 'Priya Sharma',
        country: 'India',
        flag: '🇮🇳',
        rating: 5,
        text: 'As an Indian, I know good food — and this place delivers! The Beef Noodles are extraordinary, the King Coconuts were refreshing after the national park. A perfect spot to unwind with authentic Sri Lankan flavors.',
        date: 'December 2024',
    },
    {
        id: 4,
        name: 'James O\'Brien',
        country: 'Ireland',
        flag: '🇮🇪',
        rating: 5,
        text: 'Best meal of our entire Sri Lanka journey! The Kottu Roti was an explosion of flavors. Loved the beautiful open-air setting — eating under the stars with the sounds of the jungle. Truly unforgettable dining experience.',
        date: 'January 2025',
    },
    {
        id: 5,
        name: 'Emma van den Berg',
        country: 'Netherlands',
        flag: '🇳🇱',
        rating: 5,
        text: 'Stumbled upon this place after our elephant safari and were blown away. The food is incredibly fresh and the prices are amazing. The fried rice is some of the best we\'ve had in Asia. Will definitely be back!',
        date: 'February 2025',
    },
    {
        id: 6,
        name: 'Yuki Tanaka',
        country: 'Japan',
        flag: '🇯🇵',
        rating: 5,
        text: 'So authentic! I loved how they balanced the bold Sri Lankan spices. The King Coconut was perfect after a hot day. The restaurant has such a beautiful atmosphere — intimate, warm, and elegant. 強くお勧めします！',
        date: 'November 2024',
    },
];
