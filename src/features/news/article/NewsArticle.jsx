import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShareNodes } from '@fortawesome/free-solid-svg-icons';
import NewsCard from '../components/NewsCard';
import { formatNewsDate, getRelatedArticles } from '../../../data/newsData';
import usePageTitle from '../../../hooks/usePageTitle';
import './NewsArticle.css';

const WORDS_PER_MINUTE = 200;
const SHARE_FEEDBACK_MS = 2500;

const getReadTime = (paragraphs) => {
    const words = paragraphs.join(' ').split(/\s+/).length;
    return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
};

const shareLabels = {
    idle: 'Share',
    copied: 'Link copied',
    failed: 'Could not copy link'
};

const NewsArticle = ({ article }) => {
    const { title, subtitle, category, publishedAt, description, body, image, imageAlt, imageFit } = article;
    const [shareStatus, setShareStatus] = useState('idle');
    const related = getRelatedArticles(article);

    usePageTitle(title);

    useEffect(() => {
        if (shareStatus === 'idle') return;
        const timer = setTimeout(() => setShareStatus('idle'), SHARE_FEEDBACK_MS);
        return () => clearTimeout(timer);
    }, [shareStatus]);

    const handleShare = async () => {
        const url = window.location.href;
        try {
            if (navigator.share) {
                await navigator.share({ title, url });
                return;
            }
            await navigator.clipboard.writeText(url);
            setShareStatus('copied');
        } catch (error) {
            if (error.name !== 'AbortError') setShareStatus('failed');
        }
    };

    return (
        <main className="page-wrapper article-page">
            <article>
                <header className="article-top">
                    <div>
                        <Link to="/news" className="article-back">All news</Link>
                        <h1>{title}</h1>
                        {subtitle && <p className="article-subtitle">{subtitle}</p>}
                        <p className="article-lead">{description}</p>
                    </div>
                    {image && (
                        <div className={`article-media${imageFit === 'contain' ? ' article-media--contain' : ''}`}>
                            <img src={image} alt={imageAlt ?? ''} fetchPriority="high" />
                        </div>
                    )}
                </header>

                <div className="article-main">
                    <div className="article-aside">
                        <p>{category}</p>
                        <p><time dateTime={publishedAt}>{formatNewsDate(publishedAt)}</time></p>
                        <p>{getReadTime(body)} min read</p>
                        <button type="button" className="article-share" onClick={handleShare}>
                            <FontAwesomeIcon icon={faShareNodes} />
                            {shareLabels[shareStatus]}
                        </button>
                        <span className="visually-hidden" role="status" aria-live="polite">
                            {shareStatus === 'idle' ? '' : shareLabels[shareStatus]}
                        </span>
                    </div>
                    <div className="article-body">
                        {body.map((paragraph) => (
                            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </article>

            {related.length > 0 && (
                <section className="article-related" aria-labelledby="related-news-title">
                    <h2 id="related-news-title">More stories</h2>
                    <ul className="news-cards">
                        {related.map((item) => (
                            <li key={item.slug}>
                                <NewsCard article={item} />
                            </li>
                        ))}
                    </ul>
                </section>
            )}
        </main>
    );
};

export default NewsArticle;
