import { useState, useEffect } from 'react';
import { Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import { OrderProvider } from './context/OrderContext';
import { SubscriptionProvider } from './context/SubscriptionContext';

import LoadingScreen from './components/common/LoadingScreen';
import Navbar from './components/storefront/Navbar';
import Sidebar from './components/admin/Sidebar';
import ProtectedAdminRoute from './components/admin/ProtectedAdminRoute';

import Home from './pages/storefront/Home';
import Shop from './pages/storefront/Shop';
import ProductDetails from './pages/storefront/ProductDetails';
import Cart from './pages/storefront/Cart';
import Checkout from './pages/storefront/Checkout';

import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import Products from './pages/admin/Products';
import Orders from './pages/admin/Orders';

const StorefrontLayout = () => (
  <>
    <Navbar />
    <main className="storefront-main">
      <Outlet />
    </main>
  </>
);

const AdminLayout = () => (
  <div style={{ display: 'flex' }}>
    <Sidebar />
    <main className="admin-main" style={{
      flex: 1,
      marginLeft: 'var(--sidebar-width)',
      padding: '60px',
      background: 'var(--admin-bg)',
      minHeight: '100vh'
    }}>
      <Outlet />
    </main>
  </div>
);

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  if (loading) {
    return <LoadingScreen onFinished={() => setLoading(false)} />;
  }

  return (
    <SubscriptionProvider>
      <ProductProvider>
        <OrderProvider>
          <CartProvider>
            <Routes>
              {/* Storefront Routes */}
              <Route path="/" element={<StorefrontLayout />}>
                <Route index element={<Home />} />
                <Route path="shop" element={<Shop />} />
                <Route path="shop/:id" element={<ProductDetails />} />
                <Route path="cart" element={<Cart />} />
                <Route path="checkout" element={<Checkout />} />
              </Route>

              {/* Admin Login */}
              <Route path="/admin/login" element={<Login />} />

              {/* Admin Routes */}
              <Route path="/admin" element={
                <ProtectedAdminRoute>
                  <AdminLayout />
                </ProtectedAdminRoute>
              }>
                <Route index element={<Dashboard />} />
                <Route path="products" element={<Products />} />
                <Route path="orders" element={<Orders />} />
              </Route>
            </Routes>
          </CartProvider>
        </OrderProvider>
      </ProductProvider>
    </SubscriptionProvider>
  );
}

export default App;
