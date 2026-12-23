import { Link } from 'react-router-dom';
import { formatNewsDate } from '../../../data/newsData';
import './NewsCard.css';

const NewsCard = ({ article }) => {
    const { slug, title, description, image, category, publishedAt, imageFit } = article;

    return (
        <Link to={`/news/${slug}`} className="news-card">
            <span className={`news-card-media${imageFit === 'contain' ? ' news-card-media--contain' : ''}`}>
                {image && <img src={image} alt="" loading="lazy" decoding="async" />}
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
            <p className="news-card-meta">
                <span>{category}</span>
                <time dateTime={publishedAt}>{formatNewsDate(publishedAt)}</time>
            </p>
        </Link>
    );
};

export default NewsCard;
