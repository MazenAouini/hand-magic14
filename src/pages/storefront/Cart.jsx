import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import Footer from '../../components/storefront/Footer';
import { Trash2, Plus, Minus } from 'lucide-react';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (cartItems.length === 0) {
        return (
            <div className="cart-empty" style={{ padding: '160px 0', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3rem', marginBottom: '40px' }}>Your Bag is Empty</h2>
                <Link to="/shop">
                    <Button>Return to Shop</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container" style={{ padding: '160px 40px 80px' }}>
                <h1 style={{ fontSize: '4rem', marginBottom: '60px' }}>Your Bag</h1>

                <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '80px' }}>
                    <div className="cart-items">
                        {cartItems.map(item => (
                            <div key={item.id} style={{
                                display: 'grid',
                                gridTemplateColumns: '120px 1fr auto',
                                gap: '40px',
                                padding: '32px 0',
                                borderBottom: '1px solid rgba(0,0,0,0.05)',
                                alignItems: 'center'
                            }}>
                                <img src={item.image} alt={item.name} style={{ width: '120px', height: '140px', objectFit: 'cover' }} />
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{item.name}</h3>
                                    <p style={{ color: 'var(--color-primary)', fontWeight: 600 }}>${item.price.toFixed(2)}</p>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '20px' }}>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        border: '1px solid rgba(0,0,0,0.1)',
                                        borderRadius: '100px',
                                        padding: '4px'
                                    }}>
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ padding: '8px' }}><Minus size={14} /></button>
                                        <span style={{ width: '30px', textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ padding: '8px' }}><Plus size={14} /></button>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)} style={{ color: '#D65A5A', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
                                        <Trash2 size={16} style={{ marginBottom: '-3px' }} /> Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-summary" style={{ background: '#F4F2EE', padding: '60px', borderRadius: '20px', height: 'fit-content' }}>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '40px' }}>Summary</h2>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', fontSize: '1.1rem' }}>
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '40px', fontSize: '1.1rem' }}>
                            <span>Shipping</span>
                            <span>Calculated at checkout</span>
                        </div>
                        <div style={{
                            borderTop: '1px solid rgba(0,0,0,0.1)',
                            paddingTop: '40px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '1.75rem',
                            fontWeight: 700
                        }}>
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <Link to="/checkout" style={{ display: 'block', marginTop: '60px' }}>
                            <Button size="large" className="btn-full">Proceed to Checkout</Button>
                        </Link>
                    </div>
                </div>
            </div>
            <Footer />
        </div >
    );
};

export default Cart;
