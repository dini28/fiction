import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDiscord } from '@fortawesome/free-brands-svg-icons';
import { communityData } from '../../../data/homeSectionsData';
import crowd from '../../../assets/images/backgrounds/NewsHero.webp';
import './Community.css';

const { title, description, invite, channels } = communityData;

const Community = () => (
    <section className="community" id="community" aria-labelledby="community-title">
        <img src={crowd} alt="" className="community-crowd" loading="lazy" decoding="async" />

        <div className="community-content">
            <h2 id="community-title">{title}</h2>
            <p>{description}</p>

            <a href={invite.url} className="community-invite" target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faDiscord} />
                {invite.label}
            </a>

            <p className="community-channels">
                Prefer to watch? Find us on{' '}
                {channels.map((channel, index) => (
                    <span key={channel.label}>
                        {index > 0 && ' and '}
                        <a href={channel.url} target="_blank" rel="noopener noreferrer">{channel.label}</a>
                    </span>
                ))}
                .
            </p>
        </div>
    </section>
);

export default Community;
