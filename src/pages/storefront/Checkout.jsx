import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Footer from '../../components/storefront/Footer';
import ToastNotification from '../../components/common/ToastNotification';

const Checkout = () => {
    const navigate = useNavigate();
    const { cartItems, cartTotal, clearCart } = useCart();
    const { addOrder } = useOrders();
    const [showToast, setShowToast] = useState(false);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        addOrder(formData, cartItems, cartTotal);
        setShowToast(true);
        clearCart();
        setTimeout(() => navigate('/'), 4000);
    };

    return (
        <div className="checkout-page">
            {showToast && (
                <div className="toast-container">
                    <ToastNotification
                        message="Command Received! ✨ Our magic hands are now stitching your order."
                        onClose={() => setShowToast(false)}
                    />
                </div>
            )}
            <div className="container" style={{ padding: '160px 40px 80px' }}>
                <h1 style={{ fontSize: '4rem', marginBottom: '80px', textAlign: 'center' }}>Secure Checkout</h1>

                <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '100px' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                        <div style={{ borderBottom: '1px solid rgba(0,0,0,0.08)', paddingBottom: '24px', marginBottom: '8px' }}>
                            <h2 style={{ fontSize: '2.5rem' }}>Shipping Details</h2>
                        </div>

                        <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} required />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                            <Input label="Email" type="email" name="email" value={formData.email} onChange={handleChange} required />
                            <Input label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} required />
                        </div>

                        <Input label="Delivery Address" name="address" value={formData.address} onChange={handleChange} required />

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                            <Input label="City" name="city" value={formData.city} onChange={handleChange} required />
                            <Input label="Zip Code" name="zipCode" value={formData.zipCode} onChange={handleChange} required />
                        </div>

                        <div style={{ marginTop: '40px' }}>
                            <Button type="submit" size="large" className="btn-full" disabled={showToast}>
                                {showToast ? 'Order Processed' : 'Complete Purchase'}
                            </Button>
                        </div>
                    </form>

                    <div style={{ position: 'sticky', top: '140px', padding: '60px', background: '#F4F2EE', borderRadius: '20px' }}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '40px' }}>Your Order</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
                            {cartItems.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div style={{ borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '32px', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.5rem', color: 'var(--color-primary)' }}>
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Checkout;
