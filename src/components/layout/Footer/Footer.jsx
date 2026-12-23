import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faDiscord, faTwitch, faYoutube, faXTwitter,
    faInstagram, faLinkedin, faFacebook
} from '@fortawesome/free-brands-svg-icons';

import logo from '../../../assets/branding/logo-ribbon.svg';
import { armoryData } from '../../../features/armory/data/ArmoryData';
import { useCart } from '../../../context/useCart';
import { socialLinks } from '../../../data/socialLinks';
import { scrollToPosition } from '../../ui/SmoothScroll/scrollLock';
import './Footer.css';

const studioLinks = [
    { label: 'Who we are', to: '/about' },
    { label: 'Work with us', to: '/careers' },
    { label: 'News', to: '/news' }
];

const armoryLinks = [
    { label: 'Shop all', to: '/armory' },
    ...armoryData.categories
        .filter(category => category.id !== 'all')
        .map(category => ({ label: category.label, to: `/armory?category=${category.id}` }))
];

const socials = [
    { icon: faDiscord, label: 'Discord', href: socialLinks.discord },
    { icon: faTwitch, label: 'Twitch', href: socialLinks.twitch },
    { icon: faYoutube, label: 'YouTube', href: socialLinks.youtube },
    { icon: faXTwitter, label: 'X', href: socialLinks.x },
    { icon: faInstagram, label: 'Instagram', href: socialLinks.instagram },
    { icon: faLinkedin, label: 'LinkedIn', href: socialLinks.linkedin },
    { icon: faFacebook, label: 'Facebook', href: socialLinks.facebook },
];

const Footer = () => {
    const { cartCount, openCart } = useCart();

    return (
        <footer className="site-footer">
            <div className="site-footer-main">
                <nav className="site-footer-links" aria-label="Footer">
                    <div>
                        <h2>Studio</h2>
                        <ul>
                            {studioLinks.map(link => (
                                <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2>Armory</h2>
                        <ul>
                            {armoryLinks.map(link => (
                                <li key={link.to}>
                                    <Link to={link.to} state={{ scrollTo: 'shop' }}>{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2>Account</h2>
                        <ul>
                            <li><Link to="/login">Sign in</Link></li>
                            <li>
                                <button type="button" onClick={openCart}>
                                    Cart{cartCount > 0 && ` (${cartCount})`}
                                </button>
                            </li>
                        </ul>
                    </div>
                </nav>

                <Link to="/" className="site-footer-mark" aria-label="Fiction home">
                    <img src={logo} alt="" width="900" height="900" />
                </Link>
            </div>

            <div className="site-footer-bottom">
                <ul className="site-footer-socials" aria-label="Social channels">
                    {socials.map(social => (
                        <li key={social.label}>
                            <a
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                title={social.label}
                            >
                                <FontAwesomeIcon icon={social.icon} />
                            </a>
                        </li>
                    ))}
                </ul>
                <p>© {new Date().getFullYear()} Fiction Games, Inc. All rights reserved.</p>
                <button type="button" className="site-footer-top" onClick={() => scrollToPosition(0)}>
                    Back to top
                </button>
            </div>
        </footer>
    );
};

export default Footer;
