import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import Footer from '../../components/storefront/Footer';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const ProductDetails = () => {
    const { id } = useParams();
    const { products } = useProducts();
    const { addToCart } = useCart();

    const product = products.find(p => p.id === parseInt(id));

    if (!product) return <div>Product not found</div>;

    return (
        <div className="product-details-page">
            <div className="container" style={{ padding: '160px 40px 80px' }}>
                <Link to="/shop" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '40px', color: 'var(--color-text-light)' }}>
                    <ArrowLeft size={18} /> Back to Collection
                </Link>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
                    <div style={{ background: '#F4F2EE', borderRadius: '20px', overflow: 'hidden' }}>
                        <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>

                    <div style={{ paddingTop: '40px' }}>
                        <span style={{ color: 'var(--color-primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                            {product.category}
                        </span>
                        <h1 style={{ fontSize: '4.5rem', margin: '16px 0 32px' }}>{product.name}</h1>
                        <p style={{ fontSize: '2rem', marginBottom: '48px' }}>${product.price.toFixed(2)}</p>

                        <p style={{ fontSize: '1.2rem', color: 'var(--color-text-light)', lineHeight: '1.8', marginBottom: '60px' }}>
                            {product.description}
                        </p>

                        <div style={{ display: 'flex', gap: '20px', marginBottom: '80px' }}>
                            <Button size="large" onClick={() => addToCart(product)}>Add to Bag</Button>
                        </div>

                        <div style={{ borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <CheckCircle size={20} color="var(--color-primary)" />
                                <div>
                                    <h4 style={{ margin: 0 }}>Handmade</h4>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-light)' }}>One stitch at a time</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                                <CheckCircle size={20} color="var(--color-primary)" />
                                <div>
                                    <h4 style={{ margin: 0 }}>Premium Yarn</h4>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--color-text-light)' }}>100% Cotton/Wool</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ProductDetails;
