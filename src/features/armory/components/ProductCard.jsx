import { rarityLabels } from '../data/ArmoryData';
import { formatPrice } from '../../../utils/formatPrice';
import { MAX_QUANTITY_PER_ITEM } from '../../cart/cartPricing';

const ProductCard = ({ product, quantityInCart, onAdd }) => {
    const isAtLimit = quantityInCart >= MAX_QUANTITY_PER_ITEM;

    return (
        <article className="product">
            <div className="product-media">
                <img src={product.image} alt="" loading="lazy" decoding="async" />
                {product.tag && <span className="product-tag">{product.tag}</span>}
            </div>

            <h3>{product.name}</h3>
            <p className="product-price">{formatPrice(product.price)}</p>

            <dl>
                {Object.entries({ ...product.stats, Rarity: rarityLabels[product.rarity] }).map(([label, value]) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                    </div>
                ))}
            </dl>

            <button
                type="button"
                className="armory-button"
                onClick={() => onAdd(product)}
                disabled={isAtLimit}
                aria-label={isAtLimit ? `${product.name}: order limit reached` : `Add to cart: ${product.name}${quantityInCart > 0 ? `, ${quantityInCart} in cart` : ''}`}
            >
                {isAtLimit ? 'Limit reached' : 'Add to cart'}
                {quantityInCart > 0 && !isAtLimit && ` (${quantityInCart})`}
            </button>
        </article>
    );
};

export default ProductCard;
