import { useState, useRef, useMemo, useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { useCart } from '../../context/useCart';
import { scrollToElement } from '../../components/ui/SmoothScroll/scrollLock';
import './Armory.css';
import { armoryData, sortOptions, perks } from './data/ArmoryData';
import ProductCard from './components/ProductCard';
import FeaturedDrop from './components/FeaturedDrop';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const categoryCounts = armoryData.products.reduce(
    (counts, p) => ({ ...counts, [p.category]: (counts[p.category] || 0) + 1 }),
    { all: armoryData.products.length }
);

const featuredProduct = armoryData.products.find(p => p.featured);

const sorters = {
    featured: () => 0,
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name)
};

const Armory = () => {
    const { cart, addToCart } = useCart();
    const [searchParams, setSearchParams] = useSearchParams();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('featured');
    const shopRef = useRef(null);

    const currentCategoryData = armoryData.categories.find(c => c.id === searchParams.get('category'))
        ?? armoryData.categories[0];
    const activeCategory = currentCategoryData.id;
    const activeSubcategory = currentCategoryData.subcategories?.find(s => s.id === searchParams.get('type'))?.id
        ?? 'all';

    const setFilters = (category, subcategory) => {
        const params = new URLSearchParams();
        if (category !== 'all') params.set('category', category);
        if (subcategory !== 'all') params.set('type', subcategory);
        setSearchParams(params, { replace: true, state: { keepScroll: true } });
    };

    useEffect(() => {
        if (location.state?.scrollTo !== 'shop') return;
        // Wait for the refresh App runs 100ms after a page change: it would cancel this scroll
        const timer = setTimeout(() => scrollToElement(shopRef.current), 200);
        return () => clearTimeout(timer);
    }, [location.key, location.state]);

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const hasActiveFilters = activeCategory !== 'all' || normalizedQuery !== '' || sortBy !== 'featured';

    const filteredProducts = armoryData.products
        .filter(p => {
            if (normalizedQuery && !p.name.toLowerCase().includes(normalizedQuery)) return false;
            if (activeCategory === 'all') return true;
            if (p.category !== activeCategory) return false;
            if (activeSubcategory === 'all') return true;
            return p.subcategory === activeSubcategory;
        })
        .sort(sorters[sortBy]);

    const cartQuantities = useMemo(
        () => Object.fromEntries(cart.map(item => [item.id, item.quantity])),
        [cart]
    );

    const clearFilters = () => {
        setFilters('all', 'all');
        setSearchQuery('');
        setSortBy('featured');
    };

    return (
        <>
            <section className="armory-top" aria-labelledby="armory-title">
                <h1 id="armory-title">Armory</h1>
                {featuredProduct && (
                    <FeaturedDrop
                        product={featuredProduct}
                        quantityInCart={cartQuantities[featuredProduct.id] || 0}
                        onAdd={addToCart}
                    />
                )}
            </section>

            <section ref={shopRef} className="armory-shop" aria-labelledby="armory-shop-title">
                <h2 id="armory-shop-title">{currentCategoryData.label}</h2>

                <div className="armory-toolbar">
                    <div className="armory-filters" role="group" aria-label="Filter by category">
                        {armoryData.categories.map(cat => (
                            <button
                                key={cat.id}
                                type="button"
                                aria-pressed={activeCategory === cat.id}
                                onClick={() => setFilters(cat.id, 'all')}
                            >
                                {cat.label} <span>{categoryCounts[cat.id] ?? 0}</span>
                            </button>
                        ))}
                    </div>

                    <div className="armory-find">
                        <label className="armory-search">
                            <FontAwesomeIcon icon={faMagnifyingGlass} />
                            <input
                                type="search"
                                placeholder="Search gear"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                aria-label="Search gear"
                            />
                        </label>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort gear">
                            {sortOptions.map(opt => (
                                <option key={opt.id} value={opt.id}>{opt.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {currentCategoryData.subcategories && (
                    <div className="armory-types" role="group" aria-label="Filter by type">
                        {[{ id: 'all', label: 'View all' }, ...currentCategoryData.subcategories].map(sub => (
                            <button
                                key={sub.id}
                                type="button"
                                aria-pressed={activeSubcategory === sub.id}
                                onClick={() => setFilters(activeCategory, sub.id)}
                            >
                                {sub.label}
                            </button>
                        ))}
                    </div>
                )}

                <div className="armory-results">
                    <p aria-live="polite">
                        {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
                    </p>
                    {hasActiveFilters && filteredProducts.length > 0 && (
                        <button type="button" onClick={clearFilters}>Reset filters</button>
                    )}
                </div>

                {filteredProducts.length > 0 ? (
                    <ul className="armory-grid">
                        {filteredProducts.map(product => (
                            <li key={product.id}>
                                <ProductCard
                                    product={product}
                                    quantityInCart={cartQuantities[product.id] || 0}
                                    onAdd={addToCart}
                                />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="armory-empty">
                        <h3>No gear matches your search</h3>
                        <p>Try another word, or look through everything we have.</p>
                        <button type="button" className="armory-button" onClick={clearFilters}>Show all gear</button>
                    </div>
                )}
            </section>

            <section className="armory-perks" aria-labelledby="armory-perks-title">
                <h2 id="armory-perks-title">Buying from us</h2>
                <ul>
                    {perks.map(perk => (
                        <li key={perk.id}>
                            <h3>{perk.title}</h3>
                            <p>{perk.text}</p>
                        </li>
                    ))}
                </ul>
            </section>
        </>
    );
};

export default Armory;
