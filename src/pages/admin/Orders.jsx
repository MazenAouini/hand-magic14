import { useOrders } from '../../context/OrderContext';
import { Check, X, Phone, Mail } from 'lucide-react';

const Orders = () => {
    const { orders, updateOrderStatus } = useOrders();

    const getStatusColor = (status) => {
        switch (status) {
            case 'Confirmed': return '#1B7A43';
            case 'Rejected': return '#D65A5A';
            default: return '#B28B00';
        }
    };

    return (
        <div className="admin-orders-page">
            <header style={{ marginBottom: '60px' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '8px' }}>Orders</h1>
                <p style={{ color: 'var(--color-text-light)' }}>Track and manage customer commands</p>
            </header>

            <div style={{ background: 'white', borderRadius: '20px', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#F9F7F2', color: 'var(--color-text-light)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        <tr>
                            <th style={{ padding: '24px' }}>Order ID</th>
                            <th style={{ padding: '24px' }}>Customer</th>
                            <th style={{ padding: '24px' }}>Total</th>
                            <th style={{ padding: '24px' }}>Status</th>
                            <th style={{ padding: '24px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <tr key={order.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                <td style={{ padding: '24px', fontWeight: 600 }}>{order.id}</td>
                                <td style={{ padding: '24px' }}>
                                    <div style={{ fontWeight: 600 }}>{order.customer.fullName}</div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                                        <Mail size={12} /> {order.customer.email}
                                    </div>
                                    <div style={{ fontSize: '0.8rem', color: 'var(--color-text-light)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Phone size={12} /> {order.customer.phone}
                                    </div>
                                </td>
                                <td style={{ padding: '24px', fontWeight: 600 }}>${order.total.toFixed(2)}</td>
                                <td style={{ padding: '24px' }}>
                                    <span style={{
                                        padding: '6px 16px',
                                        borderRadius: '100px',
                                        fontSize: '0.75rem',
                                        fontWeight: 700,
                                        background: getStatusColor(order.status) + '15',
                                        color: getStatusColor(order.status)
                                    }}>
                                        {order.status}
                                    </span>
                                </td>
                                <td style={{ padding: '24px' }}>
                                    {order.status === 'Pending' && (
                                        <div style={{ display: 'flex', gap: '12px' }}>
                                            <button
                                                onClick={() => updateOrderStatus(order.id, 'Confirmed')}
                                                style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#E6F7ED', color: '#1B7A43', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                            >
                                                <Check size={18} />
                                            </button>
                                            <button
                                                onClick={() => updateOrderStatus(order.id, 'Rejected')}
                                                style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#FBEAEA', color: '#D65A5A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                                            >
                                                <X size={18} />
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ padding: '60px', textAlign: 'center', color: 'var(--color-text-light)' }}>
                                    No orders found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Orders;
