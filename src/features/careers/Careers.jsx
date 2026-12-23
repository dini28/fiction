import JobsGrid from './components/JobsGrid';
import Benefits from './components/Benefits';
import SelectionProcess from './components/SelectionProcess';
import CareersData from './data/CareersData';
import studio from '../../assets/images/backgrounds/CareerHero.webp';
import './Careers.css';

const Careers = () => (
    <>
        <section className="careers-hero" aria-labelledby="careers-title">
            <img src={studio} alt="" width="1536" height="1024" fetchPriority="high" />
            <div className="careers-hero-content">
                <h1 id="careers-title">Work with us</h1>
                <p>There are empty seats at Fiction. If you have the skill and the will, one of them is yours.</p>
            </div>
        </section>
        <JobsGrid jobs={CareersData.careerOpportunities} />
        <Benefits benefits={CareersData.benefits} />
        <SelectionProcess process={CareersData.process} />
    </>
);

export default Careers;
