import ironfall from '../assets/images/news/ironfall-hero.webp';
import ascensionLeague from '../assets/images/news/news_1.webp';
import phantomUnit from '../assets/images/news/news_2.webp';
import finalSignal from '../assets/images/news/obsidian-city.webp';
import tokyoFinals from '../assets/images/news/tokyo-finals.webp';
import cyberSlums from '../assets/images/news/cyber-slums.webp';
import fanArt from '../assets/images/news/fan-art-renders.webp';
import audioDirector from '../assets/images/news/audio-director.webp';
import rosterOperative from '../assets/images/news/roster-shuffle.webp';
import projectGenesis from '../assets/images/news/project-genesis.webp';

const articles = [
    {
        slug: 'operation-ironfall-gameplay-reveal',
        category: "Reveal",
        publishedAt: '2026-02-20',
        title: "Operation: Ironfall",
        subtitle: "Cinematic Gameplay Reveal",
        description: "Our first full look at Operation: Ironfall: twelve minutes of uncut gameplay from the opening mission.",
        body: [
            "Operation: Ironfall drops you behind enemy lines on the night the orbital elevator falls. Today we're sharing twelve uncut minutes from the opening mission, captured in-engine on current hardware with no pre-rendered sequences.",
            "The reveal shows off the new squad command system, which lets you queue orders for up to three operatives while staying in full control of your own character. Every encounter in the demo can be approached loud or silent, and the level reacts to whichever you choose.",
            "Ironfall is in development for PC and consoles. Sign-ups for the closed technical test open later this year."
        ],
        image: ironfall,
        imageAlt: "An operative overlooking a mountain facility as helicopters close in",
        featured: true
    },
    {
        slug: 'claim-the-crown-ascension-league',
        category: "Esports",
        publishedAt: '2026-02-14',
        title: "Claim the Crown: Ascension League",
        description: "The Ascension League returns with a bigger prize pool, open qualifiers, and a brand-new arena.",
        body: [
            "The Ascension League is back for its third season, and this time anyone can compete. Open qualifiers run every weekend for the next month, with the top sixteen teams advancing to the main event.",
            "Finals will be played live in the new Ascension Arena, a 12,000-seat venue built around a rotating centre stage. Tickets go on sale to league members first."
        ],
        image: ascensionLeague,
        imageAlt: "A golden crown on a pedestal in the packed Ascension Arena"
    },
    {
        slug: 'leave-no-trace-phantom-unit-trailer',
        category: "Trailer",
        publishedAt: '2026-02-06',
        title: "Leave No Trace: Phantom Unit Trailer",
        description: "Meet Phantom Unit, the stealth specialists joining the roster next season.",
        body: [
            "Phantom Unit operates where no one else can. Our new trailer introduces the four-person stealth squad joining the roster next season, each with a kit built around misdirection rather than firepower.",
            "Expect active camouflage, decoy projections, and a signature ability that briefly erases your squad from enemy scanners. Full ability breakdowns arrive closer to launch."
        ],
        image: phantomUnit,
        imageAlt: "Phantom Unit operatives closing in on a carrier at sea"
    },
    {
        slug: 'final-signal-road-to-obsidian-city',
        category: "Lore",
        publishedAt: '2026-01-30',
        title: "Final Signal: Road to Obsidian City",
        description: "The last transmission from Obsidian City sets the stage for the next chapter of the story.",
        body: [
            "Seventy-two hours before the blackout, a single transmission left Obsidian City. Final Signal is a new story event that follows the operatives sent to find out who sent it, and why.",
            "Over four weeks, new missions, audio logs, and in-world documents will unlock, each revealing more of what happened inside the city walls."
        ],
        image: finalSignal,
        imageAlt: "A field radio projecting the last signal from Obsidian City"
    },
    {
        slug: 'tokyo-finals-team-echo-takes-the-crown',
        category: "Esports",
        publishedAt: '2026-01-12',
        title: "Tokyo Finals: Team Echo Takes the Crown",
        description: "In a stunning upset, the underdogs from Sector 7 defeated the reigning champions.",
        body: [
            "The Tokyo Finals delivered one of the most unexpected outcomes in recent esports history. Team Echo, previously dismissed as 'scrappy underdogs', dismantled the reigning champions with surgical precision. Their unorthodox strategies in the final round left analysts baffled and fans screaming. This victory marks a shift in the meta dominance, proving that adaptability beats raw firepower."
        ],
        image: tokyoFinals,
        imageAlt: "Team Echo celebrating their Tokyo Finals championship with the trophy"
    },
    {
        slug: 'patch-4-2-neon-horizon',
        category: "Update",
        publishedAt: '2026-01-10',
        title: "Patch 4.2: Neon Horizon",
        description: "New map 'Cyber-Slums' added. Weapon balance adjustments. Netcode optimizations.",
        body: [
            "Patch 4.2 brings us to the 'Neon Horizon'. The headline feature is the new 'Cyber-Slums' map, a vertical labyrinth of neon signs and decaying infrastructure. We've also tweaked the damage fall-off for the railgun and improved server tick rates to 128Hz for smoother competitive play."
        ],
        image: cyberSlums,
        imageAlt: "A map overview of the Cyber-Slums district",
        imageFit: "contain"
    },
    {
        slug: 'fan-art-spotlight-vol-24',
        category: "Community",
        publishedAt: '2026-01-08',
        title: "Fan Art Spotlight: Vol. 24",
        description: "Showcasing the incredible creativity of our operatives. This week: 3D character renders.",
        body: [
            "Our community never ceases to amaze. This week's spotlight features hyper-realistic 3D renders of Agent 'Viper' by user DigitalDaVinci. The attention to detail on the exosuit's weathering is nothing short of professional."
        ],
        image: fanArt,
        imageAlt: "Pencil sketches of three operatives displayed as character cards",
        imageFit: "contain"
    },
    {
        slug: 'behind-the-scenes-audio-design',
        category: "Development",
        publishedAt: '2026-01-05',
        title: "Behind the Scenes: Audio Design",
        description: "Lead Audio Maya Collins discusses the process of creating the soundscape for the new agent.",
        body: [
            "Good sound design is felt, not just heard. Maya Collins breaks down how her team synthesized the weapon sounds for our latest integrity update, mixing organic tiger growls with synthesized distorted bass to create something truly menacing."
        ],
        image: audioDirector,
        imageAlt: "A studio desk with a microphone, headphones, and waveform monitors",
        imageFit: "contain"
    },
    {
        slug: 'roster-shuffle-off-season-tracker',
        category: "Esports",
        publishedAt: '2026-01-02',
        title: "Roster Shuffle: Off-Season Tracker",
        description: "Keeping tabs on all the player movements ahead of the Spring Split.",
        body: [
            "The off-season is heating up. Star fragger 'Void' has left Team Liquid, rumors suggest a move to Cloud9's new experimental division. Meanwhile, T1 has signed three rookie prodigies from the academy league. We track every confirmed transfer here."
        ],
        image: rosterOperative,
        imageAlt: "Three operatives on a roster board marked add, swap, and remove",
        imageFit: "contain"
    },
    {
        slug: 'the-archives-project-genesis',
        category: "Lore",
        publishedAt: '2025-12-28',
        title: "The Archives: Project Genesis",
        description: "Uncover the origins of the Fiction Protocol in this deep dive into the lore.",
        body: [
            "Before the games, there was the Protocol. Declassified documents reveal the government's initial intent for the simulation wasn't entertainment, but training for a threat they hadn't yet identified. 'Project Genesis' was just the beginning."
        ],
        image: projectGenesis,
        imageAlt: "Declassified Project Genesis files spread across a desk"
    }
];

export const newsArticles = [...articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

export const featuredArticle = newsArticles.find(article => article.featured) ?? newsArticles[0];

export const getArticleBySlug = (slug) => newsArticles.find(article => article.slug === slug);

export const getRelatedArticles = (article, count = 3) => {
    const others = newsArticles.filter(a => a.slug !== article.slug);
    const sameCategory = others.filter(a => a.category === article.category);
    const rest = others.filter(a => a.category !== article.category);
    return [...sameCategory, ...rest].slice(0, count);
};

const dateFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC'
});

export const formatNewsDate = (isoDate) => dateFormatter.format(new Date(isoDate));
