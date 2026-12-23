import Home from '../features/home/Home';
import usePageTitle from '../hooks/usePageTitle';

const HomePage = () => {
    usePageTitle('Original Games and Competitive Seasons');

    return <Home />;
};

export default HomePage;
