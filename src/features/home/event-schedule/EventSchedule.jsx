import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatDuration, getSchedule } from '../../../data/events';
import './EventSchedule.css';

const REFRESH_MS = 15_000;

const formatDay = (date, timeZone) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone });
const formatYear = (date, timeZone) => date.toLocaleDateString('en-US', { year: 'numeric', timeZone });
const formatTime = (date) =>
    date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });

const getStatusText = ({ status, start, end, timeTBA }, now) => {
    if (status === 'live') return `Ends in ${formatDuration(Date.parse(end) - now)}`;
    if (status === 'out') return 'Out now';
    if (status === 'ended') return 'Ended';
    // Without a start time, only the date is certain
    return timeTBA ? 'Start time to be announced' : `Starts in ${formatDuration(Date.parse(start) - now)}`;
};

const EventRow = ({ event, now }) => {
    const { status, title, description, action, timeTBA } = event;
    const start = new Date(event.start);
    // A date without a time must not shift to the day before in western time zones
    const timeZone = timeTBA ? 'UTC' : undefined;

    return (
        <li className={`event event--${status}`}>
            <time className="event-date" dateTime={timeTBA ? event.start.slice(0, 10) : event.start}>
                {status === 'live' ? 'Live now' : formatDay(start, timeZone)}
                {status !== 'live' && <> <span>{formatYear(start, timeZone)}</span></>}
            </time>

            <div className="event-info">
                <h3>{title}</h3>
                <p>{description}</p>
                {action && status !== 'ended' && (
                    <Link className="event-action" to={action.to}>{action.label}</Link>
                )}
            </div>

            <p className="event-status">
                {getStatusText(event, now)}
                {status === 'upcoming' && !timeTBA && <span>{formatTime(start)}</span>}
                {status === 'live' && (
                    <span>{formatDay(new Date(event.end))}, {formatTime(new Date(event.end))}</span>
                )}
            </p>
        </li>
    );
};

const EventSchedule = () => {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), REFRESH_MS);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="events" id="events" aria-labelledby="events-title">
            <div className="events-inner">
                <header className="events-header">
                    <h2 id="events-title">Event timeline</h2>
                    <p>Times are shown in your time zone.</p>
                </header>

                <ol className="events-list">
                    {getSchedule(now).map(event => (
                        <EventRow key={event.id} event={event} now={now} />
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default EventSchedule;
