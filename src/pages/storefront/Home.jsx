import Hero from '../../components/storefront/Hero';
import ProductCard from '../../components/storefront/ProductCard';
import Footer from '../../components/storefront/Footer';
import { useProducts } from '../../context/ProductContext';
import Button from '../../components/common/Button';
import { Link } from 'react-router-dom';

const Home = () => {
    const { products } = useProducts();
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="home-page">
            <Hero />

            {/* Featured Collection */}
            <section className="container" style={{ padding: '120px 0' }}>
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <span style={{
                        color: 'var(--color-primary)',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.2em',
                        fontSize: '0.8rem'
                    }}>
                        Exquisite Collections
                    </span>
                    <h2 style={{ fontSize: '3.5rem', marginTop: '16px' }}>Featured Creations</h2>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '40px'
                }}>
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginTop: '80px' }}>
                    <Link to="/shop">
                        <Button variant="secondary">View All Collections</Button>
                    </Link>
                </div>
            </section>

            {/* Brand Story Section */}
            <section style={{ background: '#F4F2EE', padding: '120px 0' }}>
                <div className="container" style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '100px',
                    alignItems: 'center'
                }}>
                    <div style={{ aspectRatio: '1', borderRadius: '50%', overflow: 'hidden', border: '15px solid white' }}>
                        <img
                            src="https://images.unsplash.com/photo-1590736704728-f4730bb30770?q=80&w=800&auto=format&fit=crop"
                            alt="Crochet Work"
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '3rem', marginBottom: '32px' }}>Stitched with Soul</h2>
                        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', lineHeight: '1.8', marginBottom: '40px' }}>
                            At Magic Hand, we believe that true beauty lies in the details.
                            Every piece we create is more than just crochet; it's a testament to
                            patience, craftsmanship, and the beauty of handmade art.
                        </p>
                        <Button variant="primary">Our Story</Button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Home;
