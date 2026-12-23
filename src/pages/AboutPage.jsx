import About from '../features/about/About';
import usePageTitle from '../hooks/usePageTitle';

const AboutPage = () => {
    usePageTitle('Who We Are');

    return (
        <main className="page-wrapper about-page">
            <About />
        </main>
    );
};

export default AboutPage;
