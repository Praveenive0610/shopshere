import React, { useState } from 'react';
import { Order } from '../types';

const mockOrders: Order[] = [
    { id: 'ORD-12345', date: '2023-10-26', status: 'Delivered', total: 13239, items: [] },
    { id: 'ORD-12346', date: '2023-10-28', status: 'Shipped', total: 7196, items: [] },
    { id: 'ORD-12347', date: '2023-11-01', status: 'Pending', total: 19920, items: [] },
];

const AccountPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState('orders');

    const renderContent = () => {
        switch(activeTab) {
            case 'profile':
                return <div>Profile content here...</div>;
            case 'orders':
                return (
                    <div className="space-y-4">
                        {mockOrders.map(order => (
                            <div key={order.id} className="border p-4 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-bold">Order #{order.id}</p>
                                    <p className="text-sm text-gray-500">Date: {order.date}</p>
                                    <p className="text-sm text-gray-500">Total: ₹{order.total.toLocaleString('en-IN')}</p>
                                </div>
                                <div>
                                    <span className={`px-3 py-1 text-sm rounded-full ${
                                        order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                                        'bg-yellow-100 text-yellow-800'
                                    }`}>{order.status}</span>
                                </div>
                                <button className="text-primary hover:underline">View Details</button>
                            </div>
                        ))}
                    </div>
                );
            case 'addresses':
                return <div>Addresses content here...</div>;
            case 'wishlist':
                 return <div>Wishlist content here...</div>;
            default:
                return null;
        }
    };

    const TabButton: React.FC<{tabId: string; children: React.ReactNode}> = ({tabId, children}) => (
         <button onClick={() => setActiveTab(tabId)} className={`px-4 py-2 font-semibold rounded-md ${activeTab === tabId ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>
            {children}
        </button>
    );

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">My Account</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <aside className="w-full md:w-1/4">
                    <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col space-y-2">
                       <TabButton tabId="orders">My Orders</TabButton>
                       <TabButton tabId="profile">Profile</TabButton>
                       <TabButton tabId="addresses">Addresses</TabButton>
                       <TabButton tabId="wishlist">Wishlist</TabButton>
                    </div>
                </aside>
                <main className="w-full md:w-3/4">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        {renderContent()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AccountPage;