// Dates are in UTC (the trailing Z); visitors see them in their own time zone.
// - `end` is when a timed event finishes.
// - Launches have no `end`: once they start they stay "Out now".
// - `timeTBA` shows only the day, for events whose start time isn't set yet.
export const events = [
    {
        id: 'neon-nights',
        title: 'Neon Nights raid',
        description: 'Double XP and exclusive loot drops in the Neon District.',
        start: '2026-12-23T06:00:00Z',
        end: '2026-12-24T18:00:00Z',
        action: { label: 'Read the news', to: '/news' }
    },
    {
        id: 'global-qualifiers',
        title: 'Global tournament qualifiers',
        description: 'Register your squad for the competitive showdown.',
        start: '2027-01-24T18:00:00Z',
        end: '2027-01-24T22:00:00Z',
        action: { label: 'Join the squad', to: '/#community' }
    },
    {
        id: 'maintenance-2-4',
        title: 'Server maintenance v2.4',
        description: 'System upgrades and sector expansion.',
        start: '2027-01-28T06:00:00Z',
        end: '2027-01-28T10:00:00Z'
    },
    {
        id: 'season-4',
        title: 'Season 4: The Uprising',
        description: 'New maps, new weapons, and a new threat emerges.',
        start: '2027-02-10T00:00:00Z',
        timeTBA: true,
        action: { label: 'Get drop alerts', to: '/#newsletter' }
    }
];

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const STATUS_ORDER = { live: 0, upcoming: 1, out: 2, ended: 3 };

export const getEventStatus = ({ start, end }, now) => {
    if (now < Date.parse(start)) return 'upcoming';
    if (!end) return 'out';
    return now < Date.parse(end) ? 'live' : 'ended';
};

/** Live first, then the next to start; finished events drop to the bottom, latest first. */
export const getSchedule = (now) =>
    events
        .map(event => ({ ...event, status: getEventStatus(event, now) }))
        .sort((a, b) => {
            const byStatus = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
            const byStart = Date.parse(a.start) - Date.parse(b.start);
            return byStatus || (a.status === 'ended' ? -byStart : byStart);
        });

const plural = (count, unit) => `${count} ${unit}${count === 1 ? '' : 's'}`;

/** "32 days", "5 hours 12 minutes", "8 minutes" */
export const formatDuration = (ms) => {
    if (ms >= 2 * DAY) return plural(Math.floor(ms / DAY), 'day');
    const totalMinutes = Math.max(1, Math.ceil(ms / MINUTE));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return [hours && plural(hours, 'hour'), minutes && plural(minutes, 'minute')].filter(Boolean).join(' ');
};
