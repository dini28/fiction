import { formatPrice } from '../../../utils/formatPrice';
import { MAX_QUANTITY_PER_ITEM } from '../../cart/cartPricing';

const getButtonLabel = (quantityInCart) => {
    if (quantityInCart >= MAX_QUANTITY_PER_ITEM) return 'Limit reached';
    if (quantityInCart > 0) return `Add another (${quantityInCart} in cart)`;
    return 'Add to cart';
};

const FeaturedDrop = ({ product, quantityInCart, onAdd }) => (
    <div className="armory-drop">
        <div className="armory-drop-media">
            <img src={product.image} alt="" fetchPriority="high" />
        </div>

        <div className="armory-drop-body">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            {product.note && <p className="armory-drop-note">{product.note}</p>}
            <div className="armory-drop-buy">
                <span className="armory-drop-price">{formatPrice(product.price)}</span>
                <button
                    type="button"
                    className="armory-button"
                    onClick={() => onAdd(product)}
                    disabled={quantityInCart >= MAX_QUANTITY_PER_ITEM}
                >
                    {getButtonLabel(quantityInCart)}
                </button>
            </div>
        </div>
    </div>
);

export default FeaturedDrop;
