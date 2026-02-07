import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Button from '../common/Button';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <Link to={`/shop/${product.id}`} className="product-image-container">
                <img src={product.image} alt={product.name} className="product-image" />
                <div className="product-overlay">
                    <Button
                        variant="primary"
                        size="small"
                        className="quick-add-btn"
                        onClick={(e) => {
                            e.preventDefault();
                            addToCart(product);
                        }}
                    >
                        <ShoppingCart size={16} /> Quick Add
                    </Button>
                </div>
            </Link>
            <div className="product-info">
                <span className="product-category">{product.category}</span>
                <Link to={`/shop/${product.id}`}>
                    <h3 className="product-title">{product.name}</h3>
                </Link>
                <p className="product-price">${product.price.toFixed(2)}</p>
            </div>
        </div>
    );
};

export default ProductCard;
