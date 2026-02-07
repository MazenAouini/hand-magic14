import { useEffect } from 'react';
import { CheckCircle, XCircle, Info } from 'lucide-react';
import './ToastNotification.css';

const ToastNotification = ({ message, type = 'success', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(onClose, 4000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const Icon = type === 'success' ? CheckCircle : (type === 'error' ? XCircle : Info);

    return (
        <div className={`toast ${type}`}>
            <Icon size={24} color={type === 'success' ? '#1B7A43' : (type === 'error' ? '#D65A5A' : '#9C8470')} />
            <span className="toast-message">{message}</span>
        </div>
    );
};

export default ToastNotification;
