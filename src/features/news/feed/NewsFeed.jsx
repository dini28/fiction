import { Link } from 'react-router-dom';
import NewsCard from '../components/NewsCard';
import { featuredArticle, formatNewsDate, newsArticles } from '../../../data/newsData';
import './NewsFeed.css';

const otherArticles = newsArticles.filter((article) => article.slug !== featuredArticle.slug);

const NewsFeed = () => {
    const { slug, title, subtitle, description, category, publishedAt, image, imageAlt } = featuredArticle;

    return (
        <>
            <section className="news-top" aria-labelledby="news-title">
                <h1 id="news-title">News</h1>
                <Link to={`/news/${slug}`} className="news-lead">
                    <span className="news-lead-media">
                        <img src={image} alt={imageAlt ?? ''} fetchPriority="high" />
                    </span>
                    <div className="news-lead-body">
                        <p className="news-lead-meta">
                            <span>{category}</span>
                            <time dateTime={publishedAt}>{formatNewsDate(publishedAt)}</time>
                        </p>
                        <h2>{title}</h2>
                        {subtitle && <p className="news-lead-subtitle">{subtitle}</p>}
                        <p className="news-lead-desc">{description}</p>
                        <span className="news-lead-button">Read the story</span>
                    </div>
                </Link>
            </section>

            <section className="news-more" aria-labelledby="news-more-title">
                <h2 id="news-more-title">More stories</h2>
                <ul className="news-cards">
                    {otherArticles.map((article) => (
                        <li key={article.slug}>
                            <NewsCard article={article} />
                        </li>
                    ))}
                </ul>
            </section>
        </>
    );
};

export default NewsFeed;
