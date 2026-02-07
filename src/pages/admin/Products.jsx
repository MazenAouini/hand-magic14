import { useState } from 'react';
import { useProducts } from '../../context/ProductContext';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { Plus, Edit2, Trash2, X } from 'lucide-react';

const Products = () => {
    const { products, addProduct, updateProduct, deleteProduct } = useProducts();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        name: '', price: '', category: '', description: '', image: ''
    });

    const openModal = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setFormData(product);
        } else {
            setEditingProduct(null);
            setFormData({ name: '', price: '', category: '', description: '', image: '' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const productData = { ...formData, price: parseFloat(formData.price) };
        if (editingProduct) {
            updateProduct(editingProduct.id, productData);
        } else {
            addProduct(productData);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="admin-products-page">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '60px' }}>
                <div>
                    <h1 style={{ fontSize: '3rem', marginBottom: '8px' }}>Inventory</h1>
                    <p style={{ color: 'var(--color-text-light)' }}>Manage your crochet collection</p>
                </div>
                <Button icon={Plus} onClick={() => openModal()}>Add Product</Button>
            </header>

            <div style={{ background: 'white', borderRadius: '20px', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#F9F7F2', color: 'var(--color-text-light)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        <tr>
                            <th style={{ padding: '24px' }}>Product</th>
                            <th style={{ padding: '24px' }}>Category</th>
                            <th style={{ padding: '24px' }}>Price</th>
                            <th style={{ padding: '24px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                <td style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                                    <img src={product.image} alt="" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                                    <span style={{ fontWeight: 600 }}>{product.name}</span>
                                </td>
                                <td style={{ padding: '24px' }}>{product.category}</td>
                                <td style={{ padding: '24px' }}>${product.price.toFixed(2)}</td>
                                <td style={{ padding: '24px' }}>
                                    <div style={{ display: 'flex', gap: '16px' }}>
                                        <button onClick={() => openModal(product)}><Edit2 size={18} /></button>
                                        <button onClick={() => deleteProduct(product.id)} style={{ color: '#D65A5A' }}><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div style={{
                    position: 'fixed', inset: 0, background: 'rgba(44, 38, 33, 0.4)',
                    backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', zIndex: 2000
                }}>
                    <div style={{ background: 'white', width: '90%', maxWidth: '600px', padding: '60px', borderRadius: '20px', boxShadow: 'var(--shadow-lg)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                            <h2 style={{ fontSize: '2rem' }}>{editingProduct ? 'Edit Product' : 'Add Product'}</h2>
                            <button onClick={() => setIsModalOpen(false)}><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            <Input label="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                <Input label="Price" type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                                <Input label="Category" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} required />
                            </div>
                            <Input label="Image URL" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} required />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                <label style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Description</label>
                                <textarea
                                    style={{ padding: '16px', borderRadius: '8px', border: '1.5px solid rgba(156, 132, 112, 0.2)', fontSize: '1rem', outline: 'none' }}
                                    rows="4"
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    required
                                />
                            </div>
                            <Button type="submit" className="btn-full">{editingProduct ? 'Save Changes' : 'Add Product'}</Button>
                        </form>
                    </div>
                </div>
            )
            }
        </div >
    );
};

export default Products;
