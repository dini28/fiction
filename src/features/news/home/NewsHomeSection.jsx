import { Link } from 'react-router-dom';
import './NewsHomeSection.css';
import './Headlines.css';
import { newsArticles, featuredArticle } from '../../../data/newsData';
import FeaturedNews from '../components/FeaturedNews';
import NewsItem from '../components/NewsItem';
import Universe from '../../games/Universe';

const sidebarArticles = newsArticles
    .filter(article => article.slug !== featuredArticle.slug && article.image)
    .slice(0, 3);

const NewsHomeSection = () => (
    <div className="gaming-news-wrapper">
        <div className="container">
            <section className="headlines" aria-labelledby="news-heading">
                <header className="headlines-header">
                    <h2 id="news-heading" className="headlines-title">Headlines</h2>
                    <Link to="/news" className="headlines-all">All news</Link>
                </header>

                <div className="headlines-grid">
                    <FeaturedNews article={featuredArticle} />
                    <ul className="headlines-list">
                        {sidebarArticles.map((article) => (
                            <NewsItem key={article.slug} article={article} />
                        ))}
                    </ul>
                </div>
            </section>

            <Universe />
        </div>
    </div>
);

export default NewsHomeSection;
