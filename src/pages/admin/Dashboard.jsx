import { useOrders } from '../../context/OrderContext';
import { useProducts } from '../../context/ProductContext';
import { useSubscription } from '../../context/SubscriptionContext';
import { DollarSign, ShoppingBag, Package, Users } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon }) => (
    <div style={{ background: 'white', padding: '40px', borderRadius: '20px', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-light)' }}>
                {title}
            </span>
            <Icon size={24} color="var(--color-primary)" />
        </div>
        <div style={{ fontSize: '2.5rem', fontWeight: 600 }}>{value}</div>
    </div>
);

const Dashboard = () => {
    const { orders } = useOrders();
    const { products } = useProducts();
    const { subscribers } = useSubscription();

    const totalRevenue = orders.filter(o => o.status === 'Confirmed').reduce((acc, o) => acc + o.total, 0);

    return (
        <div className="admin-dashboard">
            <header style={{ marginBottom: '60px' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '8px' }}>Dashboard</h1>
                <p style={{ color: 'var(--color-text-light)' }}>Overview of your magic business</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px', marginBottom: '80px' }}>
                <StatCard title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} icon={DollarSign} />
                <StatCard title="New Orders" value={orders.filter(o => o.status === 'Pending').length} icon={ShoppingBag} />
                <StatCard title="Inventory" value={products.length} icon={Package} />
                <StatCard title="Subscribers" value={subscribers.length} icon={Users} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
                <div style={{ background: 'white', padding: '40px', borderRadius: '20px', boxShadow: 'var(--shadow-sm)' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '32px' }}>Recent Activity</h2>
                    {orders.length === 0 ? (
                        <p style={{ color: 'var(--color-text-light)' }}>No recent orders yet.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {orders.slice(0, 5).map(order => (
                                <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '16px', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    <div>
                                        <strong>{order.customer.fullName}</strong> placed an order
                                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)' }}>{new Date(order.date).toLocaleString()}</div>
                                    </div>
                                    <span style={{ fontWeight: 600 }}>${order.total.toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ background: 'white', padding: '40px', borderRadius: '20px', boxShadow: 'var(--shadow-sm)' }}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '32px' }}>Newsletter</h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {subscribers.map(sub => (
                            <div key={sub.email} style={{ fontSize: '0.9rem', padding: '12px', background: '#F9F7F2', borderRadius: '8px' }}>
                                {sub.email}
                            </div>
                        ))}
                        {subscribers.length === 0 && <p style={{ color: 'var(--color-text-light)' }}>No subscribers yet.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
