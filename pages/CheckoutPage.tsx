import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CheckoutPage: React.FC = () => {
    const { cartItems, cartTotal } = useCart();
    
    // In a real app, you would handle form state with useState
    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        // Process payment and create order
        alert('Order placed successfully! (This is a demo)');
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-center mb-8">Checkout</h1>
            <div className="flex flex-col lg:flex-row gap-12">
                {/* Shipping & Payment Forms */}
                <div className="w-full lg:w-2/3">
                    <form onSubmit={handlePlaceOrder} className="space-y-8">
                        {/* Shipping Address */}
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" placeholder="First Name" className="p-2 border rounded-md" required />
                                <input type="text" placeholder="Last Name" className="p-2 border rounded-md" required />
                                <input type="email" placeholder="Email Address" className="p-2 border rounded-md md:col-span-2" required />
                                <input type="text" placeholder="Street Address" className="p-2 border rounded-md md:col-span-2" required />
                                <input type="text" placeholder="City" className="p-2 border rounded-md" required />
                                <input type="text" placeholder="State / Province" className="p-2 border rounded-md" required />
                                <input type="text" placeholder="ZIP / Postal Code" className="p-2 border rounded-md" required />
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
                            <div className="space-y-4">
                                {/* Simple payment fields for demo */}
                                <input type="text" placeholder="Card Number" className="w-full p-2 border rounded-md" required />
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="text" placeholder="MM / YY" className="p-2 border rounded-md" required />
                                    <input type="text" placeholder="CVC" className="p-2 border rounded-md" required />
                                </div>
                            </div>
                        </div>
                         <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary-dark transition-colors">
                            Place Order
                        </button>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="w-full lg:w-1/3">
                    <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
                        <h2 className="text-xl font-semibold mb-4 border-b pb-2">Order Summary</h2>
                        <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex justify-between items-center text-sm">
                                    <div className="flex items-center">
                                        <img src={item.images[0]} alt={item.name} className="w-12 h-12 rounded-md mr-3" />
                                        <div>
                                            <p className="font-semibold">{item.name}</p>
                                            <p className="text-gray-500">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p>₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4 space-y-2">
                             <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>₹{cartTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>₹0.00</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg">
                                <span>Total</span>
                                <span>₹{cartTotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                        </div>
                         <p className="text-xs text-gray-500 mt-4">By placing your order, you agree to our <Link to="/terms" className="text-primary underline">terms and conditions</Link>.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;