import NotFound from '../features/not-found/NotFound';
import usePageTitle from '../hooks/usePageTitle';

const NotFoundPage = () => {
    usePageTitle('Page Not Found');

    return <NotFound />;
};

export default NotFoundPage;
