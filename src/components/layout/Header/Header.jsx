import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown, faBars, faXmark, faBagShopping } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../../../context/useCart';
import { useScrollLock } from '../../ui/SmoothScroll/scrollLock';
import logo from '../../../assets/branding/logo-ribbon.svg';
import './Header.css';

import Obsidian from '../../../assets/images/games/Obsidian.webp';
import StarTactics from '../../../assets/images/games/StarTactics.webp';
import GravityShift from '../../../assets/images/games/GravityShift.webp';
import AbstractStrategy from '../../../assets/images/games/AbstractStrategy.webp';
import WarZone from '../../../assets/images/games/WarZone.webp';
import ShadowSector from '../../../assets/images/games/ShadowSector.webp';

import fictiongames from '../../../assets/images/business/fictiongames.webp';
import fictioncontact from '../../../assets/images/business/fictioncontact.webp';
import fictionsupport from '../../../assets/images/business/fictionsupport.webp';
import fictionmerch from '../../../assets/images/business/fictionmerch.webp';

const pages = [
    { name: 'Who we are', image: fictiongames, text: 'Our worlds and live seasons.', to: '/about' },
    { name: 'Work with us', image: fictioncontact, text: 'Build with Fiction.', to: '/careers' },
    { name: 'News', image: fictionsupport, text: 'Updates and drop intel.', to: '/news' },
    { name: 'Armory', image: fictionmerch, text: 'Official merch and gear.', to: '/armory' },
];

const menuGroups = [
    {
        title: 'Games',
        items: [
            { name: 'Obsidian Edge', image: Obsidian, text: 'Dark action RPG in a crumbling kingdom.', to: '/#universe' },
            { name: 'Star Tactics', image: StarTactics, text: 'Turn-based strategy across the stars.', to: '/#universe' },
            { name: 'Gravity Shift', image: GravityShift, text: 'Puzzle platformer with shifting physics.', to: '/#universe' },
            { name: 'Abstract Strategy', image: AbstractStrategy, text: 'Fast battle-royale tactics.', to: '/#universe' },
        ],
    },
    {
        title: 'Coming soon',
        items: [
            { name: 'War Zone', image: WarZone, text: 'Coming Q4 2026.', to: '/#universe' },
            { name: 'Shadow Sector', image: ShadowSector, text: 'Release TBA.', to: '/#universe' },
        ],
    },
    { title: 'Studio', items: pages },
];

const menuItems = menuGroups.flatMap((group) => group.items);

const Header = () => {
    const { cartCount, openCart } = useCart();
    const location = useLocation();

    // The menu belongs to the page it was opened on, so any navigation closes it
    const [menuPage, setMenuPage] = useState(null);
    const isMenuOpen = menuPage === location.key;
    // Preview images are only mounted after the first open so they don't download on every page
    const [hasOpenedMenu, setHasOpenedMenu] = useState(false);
    const [preview, setPreview] = useState(menuItems[0]);
    const [isHidden, setIsHidden] = useState(false);

    const headerRef = useRef(null);
    const menuButtonRef = useRef(null);
    const lastScrollY = useRef(0);

    useScrollLock(isMenuOpen);

    useEffect(() => {
        const handleScroll = () => {
            const { scrollY } = window;
            // Phones and tablets always keep the header in reach
            const isNarrow = window.matchMedia('(max-width: 1024px)').matches;
            setIsHidden(!isNarrow && scrollY > lastScrollY.current && scrollY > 100);
            lastScrollY.current = scrollY;
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return;
        const handleEscape = (e) => {
            if (e.key !== 'Escape') return;
            setMenuPage(null);
            menuButtonRef.current?.focus();
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isMenuOpen]);

    const closeMenu = () => setMenuPage(null);

    const toggleMenu = (e) => {
        menuButtonRef.current = e.currentTarget;
        setHasOpenedMenu(true);
        setMenuPage(isMenuOpen ? null : location.key);
    };

    // Tabbing out of the header closes the menu rather than leaving it over the page
    const handleBlur = (e) => {
        if (e.relatedTarget && !headerRef.current.contains(e.relatedTarget)) closeMenu();
    };

    const handleCartClick = () => {
        closeMenu();
        openCart();
    };

    return (
        <>
            <header
                ref={headerRef}
                className={`site-header ${isHidden && !isMenuOpen ? 'is-hidden' : ''}`}
                onBlur={handleBlur}
            >
                <div className="site-header-bar">
                    <Link to="/" className="site-header-logo" aria-label="Fiction home" onClick={closeMenu}>
                        <img src={logo} alt="" width="44" height="44" />
                        <span>Fiction</span>
                    </Link>

                    <nav className="site-header-nav" aria-label="Main navigation">
                        <button
                            type="button"
                            className="site-header-explore"
                            onClick={toggleMenu}
                            aria-expanded={isMenuOpen}
                            aria-controls="site-menu"
                        >
                            Explore
                            <FontAwesomeIcon icon={faChevronDown} />
                        </button>
                        {pages.map((page) => (
                            <NavLink key={page.to} to={page.to} onClick={closeMenu}>{page.name}</NavLink>
                        ))}
                    </nav>

                    <div className="site-header-actions">
                        <button
                            type="button"
                            className="site-header-icon"
                            onClick={handleCartClick}
                            aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                        >
                            <FontAwesomeIcon icon={faBagShopping} />
                            {cartCount > 0 && <span className="site-header-count">{cartCount}</span>}
                        </button>
                        <Link to="/login" className="site-header-signin" onClick={closeMenu}>Sign in</Link>
                        <button
                            type="button"
                            className="site-header-icon site-header-toggle"
                            onClick={toggleMenu}
                            aria-label="Menu"
                            aria-expanded={isMenuOpen}
                            aria-controls="site-menu"
                        >
                            <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
                        </button>
                    </div>
                </div>

                <div id="site-menu" className={`site-menu ${isMenuOpen ? 'is-open' : ''}`} data-lenis-prevent>
                    <nav className="site-menu-groups" aria-label="Explore">
                        {menuGroups.map((group) => (
                            <div key={group.title} className="site-menu-group">
                                <h2>{group.title}</h2>
                                <ul>
                                    {group.items.map((item) => (
                                        <li key={item.name}>
                                            <Link
                                                to={item.to}
                                                onClick={closeMenu}
                                                onMouseEnter={() => setPreview(item)}
                                                onFocus={() => setPreview(item)}
                                            >
                                                {item.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                        <Link to="/login" className="site-header-signin site-menu-signin" onClick={closeMenu}>Sign in</Link>
                    </nav>

                    <div className="site-menu-preview" aria-hidden="true">
                        {hasOpenedMenu && menuItems.map((item) => (
                            <img
                                key={item.name}
                                src={item.image}
                                alt=""
                                className={item === preview ? 'is-active' : ''}
                                loading="lazy"
                            />
                        ))}
                        <p>{preview.text}</p>
                    </div>
                </div>
            </header>

            {isMenuOpen && <div className="site-menu-backdrop" onClick={closeMenu} aria-hidden="true" />}
        </>
    );
};

export default Header;
