import director from '../../../assets/images/team/director.webp'
import art from '../../../assets/images/team/art.webp'
import audio from '../../../assets/images/team/audio.webp'
import developer from '../../../assets/images/team/developer.webp'

const AboutData = {
    manifesto: {
        quote: 'Ship worlds that hold up under scrutiny, under load, and over time.',
        body: 'We pair engineering discipline with creative ambition so every release feels intentional, playable, and worth returning to.'
    },

    timelineData: [
        { year: '2021', title: 'Founded', event: 'Studio opens in Tokyo with a small creative and engineering core.' },
        { year: '2023', title: 'Series A', event: 'Funding closed. Project Fiction enters closed alpha and first structured playtests.' },
        { year: '2025', title: 'Global beta', event: 'Public beta live across four regions. One million players join the first season.' },
        { year: '2026', title: 'Expansion', event: 'Live service continues while new IPs move into early production.' }
    ],

    // `focus` is how far across the photo each person stands, nudged left to
    // keep the old logo on the studio wall out of frame
    teamData: [
        {
            name: 'Arjun Mehta',
            role: 'Director',
            avatar: director,
            focus: 0.41,
            bio: 'Sets creative direction and keeps every project aligned to the Fiction standard.'
        },
        {
            name: 'Maya Collins',
            role: 'Lead audio',
            avatar: audio,
            focus: 0.44,
            bio: 'Score, weapon systems, and ambient design that protect immersion.'
        },
        {
            name: 'Lucas Reinhardt',
            role: 'Art lead',
            avatar: art,
            focus: 0.43,
            bio: 'World look, character language, and visual consistency across titles.'
        },
        {
            name: 'Ethan Brooks',
            role: 'Lead developer',
            avatar: developer,
            focus: 0.44,
            bio: 'Engine performance, tooling, and the systems that keep builds shippable.'
        }
    ],

    principles: [
        {
            title: 'Technical rigor',
            description: 'Stability and speed first. If it fails under pressure, it does not ship.'
        },
        {
            title: 'Immersion first',
            description: "Every system, sound, and surface should protect the player's sense of place. If it breaks immersion, it waits."
        },
        {
            title: 'Meaningful agency',
            description: 'Player decisions should reshape the world in visible ways. Choice is a core system, not flavor text.'
        },
        {
            title: 'World as story',
            description: 'Environments carry narrative weight. Spaces reward attention without forcing exposition.'
        },
        {
            title: 'Narrative clarity',
            description: 'Stories with weight. Characters, spaces, and systems that feel earned.'
        },
        {
            title: 'Player trust',
            description: 'Respect time. Clear choices, fair systems, updates that keep promises.'
        }
    ],

    statsData: [
        { label: 'Active players', value: '1.2M+' },
        { label: 'Regions live', value: '4' },
        { label: 'Uptime', value: '99.9%' }
    ]
}

export default AboutData
