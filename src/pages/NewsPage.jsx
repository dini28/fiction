import NewsFeed from '../features/news/feed/NewsFeed';
import usePageTitle from '../hooks/usePageTitle';

const NewsPage = () => {
    usePageTitle('News');

    return (
        <main className="page-wrapper news-page">
            <NewsFeed />
        </main>
    );
};

export default NewsPage;
