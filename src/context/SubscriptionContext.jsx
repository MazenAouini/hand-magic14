import { createContext, useContext, useState } from 'react';

const SubscriptionContext = createContext();

export const useSubscription = () => useContext(SubscriptionContext);

export const SubscriptionProvider = ({ children }) => {
    const [subscribers, setSubscribers] = useState([]);

    const addSubscriber = (email) => {
        if (!subscribers.find(s => s.email === email)) {
            setSubscribers(prev => [...prev, { email, date: new Date().toISOString() }]);
        }
    };

    return (
        <SubscriptionContext.Provider value={{ subscribers, addSubscriber }}>
            {children}
        </SubscriptionContext.Provider>
    );
};
