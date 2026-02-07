import { useState } from 'react';
import { useProducts } from '../../context/ProductContext';
import ProductCard from '../../components/storefront/ProductCard';
import Footer from '../../components/storefront/Footer';

const Shop = () => {
    const { products } = useProducts();
    const [filter, setFilter] = useState('All');

    const categories = ['All', ...new Set(products.map(p => p.category))];
    const filteredProducts = filter === 'All'
        ? products
        : products.filter(p => p.category === filter);

    return (
        <div className="shop-page">
            <div className="container" style={{ padding: '160px 0 80px' }}>
                <div style={{ textAlign: 'center', marginBottom: '100px' }}>
                    <h1 style={{ fontSize: '5rem', marginBottom: '24px' }}>Collections</h1>
                    <p style={{ color: 'var(--color-text-light)', fontSize: '1.2rem' }}>
                        Discover our curated selection of handcrafted crochet masterpieces.
                    </p>
                </div>

                {/* Filters */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '40px',
                    marginBottom: '80px',
                    borderBottom: '1px solid rgba(0,0,0,0.05)',
                    paddingBottom: '24px'
                }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            style={{
                                fontSize: '0.9rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.15em',
                                color: filter === cat ? 'var(--color-primary)' : 'var(--color-text-light)',
                                borderBottom: filter === cat ? '2px solid var(--color-primary)' : '2px solid transparent',
                                paddingBottom: '24px',
                                marginBottom: '-26px'
                            }}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '60px 40px'
                }}>
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
            <Footer />
        </div >
    );
};

export default Shop;
