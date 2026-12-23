import { Link } from 'react-router-dom';
import NewsMeta from './NewsMeta';

const NewsItem = ({ article }) => {
    const { slug, title, description, image, imageAlt, category, publishedAt } = article;

    return (
        <li>
            <Link to={`/news/${slug}`} className="headline-item">
                <span className="headline-item-media">
                    <img src={image} alt={imageAlt ?? ''} loading="lazy" decoding="async" />
                </span>
                <div className="headline-item-body">
                    <NewsMeta category={category} publishedAt={publishedAt} />
                    <h3 className="headline-item-title">{title}</h3>
                    <p className="headline-item-desc">{description}</p>
                </div>
            </Link>
        </li>
    );
};

export default NewsItem;
