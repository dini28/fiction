import Hero from './hero/Hero';
import NewsHomeSection from '../news/home/NewsHomeSection';
import CharacterShowcase from './character-showcase/CharacterShowcase';
import EventSchedule from './event-schedule/EventSchedule';
import Community from './community/Community';
import Newsletter from './newsletter/Newsletter';

const Home = () => {
    return (
        <main>
            <Hero />
            <NewsHomeSection />
            <CharacterShowcase />
            <EventSchedule />
            <Community />
            <Newsletter />
        </main>
    );
};

export default Home;
