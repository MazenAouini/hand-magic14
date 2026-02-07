import { createContext, useContext, useState } from 'react';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

const initialProducts = [
    {
        id: 1,
        name: 'Classic Crochet Bear',
        price: 24.99,
        category: 'Toys',
        description: 'Handcrafted with love using premium cotton yarn. Perfect for gifting.',
        image: 'https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Boho Tote Bag',
        price: 45.00,
        category: 'Accessories',
        description: 'Stylish and durable, this tote bag is perfect for your everyday magic.',
        image: 'https://images.unsplash.com/photo-1590736704728-f4730bb30770?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Cozy Winter Scarf',
        price: 35.00,
        category: 'Apparel',
        description: 'Keep warm with this chunky knit scarf made from extra soft wool.',
        image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=600&auto=format&fit=crop'
    }
];

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState(initialProducts);

    const addProduct = (product) => {
        setProducts(prev => [...prev, { ...product, id: prev.length + 1 }]);
    };

    const updateProduct = (id, updatedProduct) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...updatedProduct, id } : p));
    };

    const deleteProduct = (id) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    return (
        <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    );
};
