import { Navigate, useParams } from 'react-router-dom';
import NewsArticle from '../features/news/article/NewsArticle';
import { getArticleBySlug } from '../data/newsData';

const NewsArticlePage = () => {
    const { slug } = useParams();
    const article = getArticleBySlug(slug);

    if (!article) return <Navigate to="/404" replace />;

    return <NewsArticle key={article.slug} article={article} />;
};

export default NewsArticlePage;
