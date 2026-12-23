import { Link } from 'react-router-dom';
import NewsMeta from './NewsMeta';

const FeaturedNews = ({ article }) => {
    const { slug, image, imageAlt, title, subtitle, description, category, publishedAt } = article;

    return (
        <Link to={`/news/${slug}`} className="headline-lead">
            <span className="headline-lead-media">
                <img src={image} alt={imageAlt ?? ''} loading="lazy" decoding="async" />
            </span>
            <div className="headline-lead-body">
                <NewsMeta category={category} publishedAt={publishedAt} />
                <h3 className="headline-lead-title">{title}</h3>
                {subtitle && <p className="headline-lead-subtitle">{subtitle}</p>}
                <p className="headline-lead-desc">{description}</p>
            </div>
        </Link>
    );
};

export default FeaturedNews;
