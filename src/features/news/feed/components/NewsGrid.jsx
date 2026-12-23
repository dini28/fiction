import { useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { formatNewsDate } from "../../../../data/newsData";

gsap.registerPlugin(ScrollTrigger);

const NewsMeta = ({ category, publishedAt }) => (
    <div className="news-feed-meta">
        <span className="news-feed-tag">{category}</span>
        <time dateTime={publishedAt}>{formatNewsDate(publishedAt)}</time>
    </div>
);

const NewsGrid = ({ items = [] }) => {
    const containerRef = useRef(null);
    const [lead, ...rest] = items;

    useGSAP(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        gsap.set(".news-feed-reveal", { opacity: 0, y: 32 });
        ScrollTrigger.batch(".news-feed-reveal", {
            start: "top 90%",
            once: true,
            onEnter: batch => gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity"
            })
        });
    }, { scope: containerRef });

    if (!lead) return null;

    return (
        <div className="news-feed-list" ref={containerRef}>
            <Link to={`/news/${lead.slug}`} className="news-feed-lead news-feed-reveal">
                <div className="news-feed-media news-feed-lead-media">
                    {lead.image && <img src={lead.image} alt={lead.imageAlt ?? ""} />}
                </div>
                <div className="news-feed-lead-body">
                    <NewsMeta category={lead.category} publishedAt={lead.publishedAt} />
                    <h3 className="news-feed-lead-title">{lead.title}</h3>
                    {lead.subtitle && <p className="news-feed-lead-subtitle">{lead.subtitle}</p>}
                    <p className="news-feed-excerpt">{lead.description}</p>
                    <span className="news-feed-cta news-feed-cta-boxed">
                        Read article <FontAwesomeIcon icon={faArrowRight} />
                    </span>
                </div>
            </Link>

            <ul className="news-feed-grid">
                {rest.map(item => (
                    <li key={item.slug} className="news-feed-reveal">
                        <Link to={`/news/${item.slug}`} className="news-feed-card">
                            <div className="news-feed-media">
                                {item.image && (
                                    <img src={item.image} alt={item.imageAlt ?? ""} loading="lazy" />
                                )}
                            </div>
                            <div className="news-feed-card-body">
                                <NewsMeta category={item.category} publishedAt={item.publishedAt} />
                                <h3 className="news-feed-card-title">{item.title}</h3>
                                <p className="news-feed-excerpt">{item.description}</p>
                                <span className="news-feed-cta">
                                    Read article <FontAwesomeIcon icon={faArrowRight} />
                                </span>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default NewsGrid;
