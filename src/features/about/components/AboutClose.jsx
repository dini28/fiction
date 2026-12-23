import { Link } from 'react-router-dom';
import playtest from '../../../assets/images/about-hero.webp';

const AboutClose = () => (
    <section className="about-close" aria-labelledby="about-close-title">
        <img src={playtest} alt="" width="1920" height="1280" loading="lazy" />
        <div className="about-close-content">
            <h2 id="about-close-title">Build with Fiction</h2>
            <p>We hire for craft, clarity, and ownership. If that sounds like how you work, look at our open roles.</p>
            <Link to="/careers">See open roles</Link>
        </div>
    </section>
);

export default AboutClose;
