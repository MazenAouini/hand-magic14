import { Link } from 'react-router-dom';
import Button from '../common/Button';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-content">
                <div className="hero-text fade-in">
                    <span className="hero-tag">Handcrafted With Love</span>
                    <h1 className="hero-title">Discover the Magic of Crochet</h1>
                    <p className="hero-subtitle">
                        Every stitch tells a story. Explore our collection of handcrafted
                        treasures made for life's most precious moments.
                    </p>
                    <div className="hero-actions">
                        <Link to="/shop">
                            <Button size="large">Explore Collection</Button>
                        </Link>
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="hero-image-wrapper">
                        <img
                            src="https://images.unsplash.com/photo-1584992236310-6edddc08acff?q=80&w=800&auto=format&fit=crop"
                            alt="Crochet Art"
                            className="hero-image"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
