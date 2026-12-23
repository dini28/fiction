import Mouse from '../../../assets/images/Armory/Mouse.webp';
import RainJacket from '../../../assets/images/Armory/RainJacket.webp';
import Jacket from '../../../assets/images/Armory/Jacket.webp';
import BomberJacket from '../../../assets/images/Armory/BomberJacket.webp';
import Hoddie from '../../../assets/images/Armory/Hoddie.webp';
import Keyboard from '../../../assets/images/Armory/Keyboard.webp';
import Pants from '../../../assets/images/Armory/Pants.webp';
import Chair from '../../../assets/images/Armory/Chair.webp';
import Pendant from '../../../assets/images/Armory/Pendant.webp';
import Hat from '../../../assets/images/Armory/Hat.webp';
import Beanie from '../../../assets/images/Armory/Beanie.webp'
import City from '../../../assets/images/Armory/City.webp'
import Poster from '../../../assets/images/Armory/Poster.webp'
import model_1 from '../../../assets/images/Armory/model_1.webp'
import model_2 from '../../../assets/images/Armory/model_2.webp'
import model_3 from '../../../assets/images/Armory/model_3.webp'
import collector_edition from '../../../assets/images/Armory/collector_edition.webp'
import { FREE_SHIPPING_THRESHOLD } from '../../cart/cartPricing';

export const rarityLabels = {
    common: 'Standard',
    rare: 'Rare',
    epic: 'Epic',
    legendary: 'Legendary',
    mythic: 'Mythic'
};

export const sortOptions = [
    { id: 'featured', label: 'Featured' },
    { id: 'price-asc', label: 'Price: low to high' },
    { id: 'price-desc', label: 'Price: high to low' },
    { id: 'name', label: 'Name: A to Z' }
];

export const perks = [
    { id: 'shipping', title: 'Worldwide shipping', text: `Free on orders over $${FREE_SHIPPING_THRESHOLD}` },
    { id: 'returns', title: '30-day returns', text: 'Unworn gear, no questions asked' },
    { id: 'secure', title: 'Secure checkout', text: 'Encrypted card processing' },
    { id: 'drops', title: 'Members get first access', text: 'Limited drops open early' }
];

export const armoryData = {
    categories: [
        { id: 'all', label: 'All gear' },
        {
            id: 'apparel', label: 'Apparel', subcategories: [
                { id: 'hoodies-jackets', label: 'Hoodies & jackets' },
                { id: 'loungewear', label: 'Loungewear' },
                { id: 'hats-beanies', label: 'Hats & beanies' },
                { id: 'jewelry', label: 'Jewelry' }
            ]
        },
        {
            id: 'collectibles', label: 'Collectibles', subcategories: [
                { id: 'figures', label: 'Figures' },
                { id: 'collectors-editions', label: "Collector's editions" }
            ]
        },
        {
            id: 'hardware', label: 'Hardware', subcategories: [
                { id: 'gaming-chair', label: 'Chairs' },
                { id: 'keyboard', label: 'Keyboards' },
                { id: 'mouse', label: 'Mice' }
            ]
        },
        {
            id: 'art', label: 'Art', subcategories: [
                { id: 'art-prints', label: 'Art prints' },
                { id: 'posters', label: 'Posters' }
            ]
        }
    ],
    products: [
        // APPAREL
        {
            id: 'a1',
            name: "Jacket",
            price: 149.99,
            category: 'apparel',
            subcategory: 'hoodies-jackets',
            rarity: 'legendary',
            image: Jacket,
            stats: { Material: "Cotton blend", Warmth: "High", Style: "Stretch" },
            tag: "Limited"
        },
        {
            id: 'a2',
            name: "Gamer Hoodie",
            price: 89.99,
            category: 'apparel',
            subcategory: 'hoodies-jackets',
            rarity: 'rare',
            image: Hoddie,
            stats: { Material: "Cotton blend", Fit: "Oversized", Warmth: "High" }
        },
        {
            id: 'a3',
            name: "Rain Jacket",
            price: 119.99,
            category: 'apparel',
            subcategory: 'hoodies-jackets',
            rarity: 'epic',
            image: RainJacket,
            stats: { Material: "Polyester", Weight: "Light", Shell: "Waterproof" }
        },
        {
            id: 'a4',
            name: "Bomber Jacket",
            price: 149.99,
            category: 'apparel',
            subcategory: 'hoodies-jackets',
            rarity: 'legendary',
            image: BomberJacket,
            stats: { Material: "Nano-fiber", Warmth: "High", Style: "Stretch" },
            tag: "Limited"
        },
        {
            id: 'a6',
            name: "Void Pants",
            price: 64.99,
            category: 'apparel',
            subcategory: 'loungewear',
            rarity: 'common',
            image: Pants,
            stats: { Material: "Soft-touch", Comfort: "Max", Style: "Jogger" }
        },
        {
            id: 'a5',
            name: "Gamer Beanie",
            price: 29.99,
            category: 'apparel',
            subcategory: 'hats-beanies',
            rarity: 'common',
            image: Beanie,
            stats: { Warmth: "Mid", Size: "One size", Logo: "Embroidered" }
        },
        {
            id: 'a7',
            name: "Gamer Hat",
            price: 29.99,
            category: 'apparel',
            subcategory: 'hats-beanies',
            rarity: 'common',
            image: Hat,
            stats: { Warmth: "Mid", Size: "One size", Logo: "Embroidered" }
        },
        {
            id: 'a8',
            name: "Gamer Pendant",
            price: 119.99,
            category: 'apparel',
            subcategory: 'jewelry',
            rarity: 'epic',
            image: Pendant,
            stats: { Material: "Sterling silver", Weight: "Light", Chain: "24 inch" }
        },

        // COLLECTIBLES
        {
            id: 'c1',
            name: "Star Tactics: George",
            price: 99.99,
            category: 'collectibles',
            subcategory: 'figures',
            rarity: 'legendary',
            image: model_1,
            stats: { Height: "12 inch", Articulation: "30 points", Accessories: "8" },
            tag: "Limited run"
        },
        {
            id: 'c2',
            name: "Obsidian Edge: Liam",
            price: 99.99,
            category: 'collectibles',
            subcategory: 'figures',
            rarity: 'legendary',
            image: model_2,
            stats: { Height: "12 inch", Articulation: "30 points", Accessories: "8" },
            tag: "Limited run"
        },
        {
            id: 'c3',
            name: "Gravity Shift: Noah",
            price: 99.99,
            category: 'collectibles',
            subcategory: 'figures',
            rarity: 'legendary',
            image: model_3,
            stats: { Height: "12 inch", Articulation: "30 points", Accessories: "8" },
            tag: "Limited run"
        },
        {
            id: 'c4',
            name: "Star Tactics Collector's Edition",
            price: 699.99,
            category: 'collectibles',
            subcategory: 'collectors-editions',
            rarity: 'mythic',
            image: collector_edition,
            stats: { Content: "Game + soundtrack", Extras: "Statue", Packaging: "Steelbook" },
            tag: "New",
            featured: true,
            description: "The definitive Star Tactics box. A hand-painted 14-inch Vanguard dreadnought statue, the full game in a numbered steelbook, the original soundtrack, and a set of metal collector's pieces.",
            note: "Limited to 2,500 numbered units. Ships within 5 business days.",
            includes: ["Hand-painted 14\" dreadnought statue", "Numbered steelbook edition", "Original soundtrack CD", "Metal keychain and fleet pin"]
        },

        // HARDWARE
        {
            id: 'h1',
            name: "Throne Omega Chair",
            price: 499.99,
            category: 'hardware',
            subcategory: 'gaming-chair',
            rarity: 'epic',
            image: Chair,
            stats: { Material: "PU leather", Recline: "180°", Support: "4D armrests" }
        },
        {
            id: 'h2',
            name: "Mechanika 60% Keyboard",
            price: 159.99,
            category: 'hardware',
            subcategory: 'keyboard',
            rarity: 'rare',
            image: Keyboard,
            stats: { Switches: "Red linear", Connection: "Wireless", RGB: "Per-key" }
        },
        {
            id: 'h3',
            name: "Precision V4 Mouse",
            price: 79.99,
            category: 'hardware',
            subcategory: 'mouse',
            rarity: 'common',
            image: Mouse,
            stats: { DPI: "20K", Weight: "62 g", Buttons: "6 programmable" }
        },

        // ART
        {
            id: 'ar1',
            name: "Neon Cityscape Print",
            price: 45.00,
            category: 'art',
            subcategory: 'art-prints',
            rarity: 'common',
            image: City,
            stats: { Size: "24 × 36 in", Paper: "Archival", Finish: "Matte" }
        },
        {
            id: 'ar2',
            name: "Cyber Warrior Poster",
            price: 25.00,
            category: 'art',
            subcategory: 'posters',
            rarity: 'common',
            image: Poster,
            stats: { Size: "18 × 24 in", Paper: "Gloss", Series: "Wave 1" }
        }
    ]
};

