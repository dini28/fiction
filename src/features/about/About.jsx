import AboutCollective from './components/AboutCollective';
import AboutMission from './components/AboutMission';
import FictionProtocol from './components/FictionProtocol';
import AboutTimeline from './components/AboutTimeline';
import AboutClose from './components/AboutClose';
import AboutData from './data/AboutData';
import './About.css';

const About = () => (
    <>
        <AboutCollective team={AboutData.teamData} />
        <AboutMission manifesto={AboutData.manifesto} stats={AboutData.statsData} />
        <FictionProtocol principles={AboutData.principles} />
        <AboutTimeline timeline={AboutData.timelineData} />
        <AboutClose />
    </>
);

export default About;
