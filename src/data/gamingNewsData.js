import GravityShift from '../assets/images/games/GravityShift.webp'
import AbstractStrategy from '../assets/images/games/AbstractStrategy.webp'
import WarZone from '../assets/images/games/WarZone.webp'
import ShadowSector from '../assets/images/games/ShadowSector.webp'
import Obsidian from '../assets/images/games/Obsidian.webp'
import StarTactics from '../assets/images/games/StarTactics.webp'

// `championId` points at an entry in characters.js.
// `hasCollectibles` means the Armory sells figures or editions for the game.
export const gamesData = {
    live: [
        {
            id: 'obsidian-edge',
            name: 'Obsidian Edge',
            image: Obsidian,
            platforms: ['PC', 'Mobile'],
            genre: 'Dark action RPG',
            description: 'Dark action RPG in a crumbling kingdom.',
            championId: 2,
            hasCollectibles: true
        },
        {
            id: 'star-tactics',
            name: 'Star Tactics',
            image: StarTactics,
            platforms: ['PC', 'Apple'],
            genre: 'Turn-based strategy',
            description: 'Turn-based strategy across the stars.',
            championId: 1,
            hasCollectibles: true
        },
        {
            id: 'gravity-shift',
            name: 'Gravity Shift',
            image: GravityShift,
            platforms: ['Mobile'],
            genre: 'Puzzle platformer',
            description: 'Puzzle platformer with shifting physics.',
            championId: 3,
            hasCollectibles: true
        },
        {
            id: 'abstract-strategy',
            name: 'Abstract Strategy',
            image: AbstractStrategy,
            platforms: ['PC', 'Apple', 'Mobile'],
            genre: 'Battle royale',
            description: 'Fast battle-royale tactics.'
        }
    ],
    comingSoon: [
        {
            id: 'war-zone',
            name: 'War Zone',
            image: WarZone,
            platforms: ['PC', 'PlayStation', 'Xbox'],
            description: 'War Zone is still in development.',
            releaseDate: 'Q4 2026'
        },
        {
            id: 'shadow-sector',
            name: 'Shadow Sector',
            image: ShadowSector,
            platforms: ['PC'],
            description: 'Shadow Sector is still in development.',
            championId: 4,
            releaseDate: 'To be announced'
        }
    ]
};
