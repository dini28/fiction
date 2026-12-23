import { formatNewsDate } from '../../../data/newsData';

const NewsMeta = ({ category, publishedAt }) => (
    <p className="headline-meta">
        <span className="headline-meta-category">{category}</span>
        <time dateTime={publishedAt}>{formatNewsDate(publishedAt)}</time>
    </p>
);

export default NewsMeta;
