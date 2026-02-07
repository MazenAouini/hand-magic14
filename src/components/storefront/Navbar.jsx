import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, Menu } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const location = useLocation();
    const { cartCount } = useCart();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <span>Magic Hand</span>
                </Link>

                <div className="navbar-links">
                    <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
                    <Link to="/shop" className={`nav-link ${isActive('/shop') ? 'active' : ''}`}>Shop</Link>
                    <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About</Link>
                </div>

                <div className="navbar-actions">
                    <Link to="/admin" className="action-link">
                        <User size={22} />
                    </Link>
                    <Link to="/cart" className="cart-icon-wrapper">
                        <ShoppingBag size={22} />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>
                    <button className="mobile-menu-btn" style={{ display: 'none' }}>
                        <Menu size={22} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
