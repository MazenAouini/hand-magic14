import { useState } from 'react';
import { useSubscription } from '../../context/SubscriptionContext';
import Button from '../common/Button';
import './Footer.css';

const Footer = () => {
    const [email, setEmail] = useState('');
    const { addSubscriber } = useSubscription();

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            addSubscriber(email);
            setEmail('');
            alert('Thank you for subscribing to Magic Hand! ✨');
        }
    };

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3>Magic Hand</h3>
                        <p>
                            We craft handmade crochet magic that brings warmth and wonder into
                            your home. Every item is a unique masterpiece stitched with passion
                            and premium materials.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h3>Quick Links</h3>
                        <div className="footer-links">
                            <a href="/shop" className="footer-link">Collections</a>
                            <a href="/about" className="footer-link">Our Story</a>
                            <a href="/contact" className="footer-link">Contact Us</a>
                            <a href="/admin" className="footer-link">Admin Portal</a>
                        </div>
                    </div>

                    <div className="footer-section subscription-box">
                        <h3>Join Our Magic</h3>
                        <p>Receive exclusive updates, new collection drops, and crochet tips.</p>
                        <form className="subscribe-form" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                className="subscribe-input"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <Button type="submit" variant="primary">Subscribe</Button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 Magic Hand. All rights reserved.</p>
                    <p>Designed with love.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
