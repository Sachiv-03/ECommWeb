
import React, { useState } from 'react';
import { CreditCard, Truck, ShieldCheck, CheckCircle2, MapPin } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Address } from '../types';

interface CheckoutProps {
  onOrderComplete: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ onOrderComplete }) => {
  const { user, cart, cartTotal, placeOrder } = useStore();
  const [step, setStep] = useState<'shipping' | 'payment' | 'complete'>('shipping');
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(user?.addresses[0] || null);

  const handlePlaceOrder = () => {
    if (selectedAddress) {
      placeOrder(selectedAddress);
      setStep('complete');
    }
  };

  if (step === 'complete') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 text-green-600 rounded-full">
          <CheckCircle2 size={60} />
        </div>
        <h2 className="text-4xl font-bold text-gray-900">Order Placed Successfully!</h2>
        <p className="text-gray-500 text-lg">Thank you for your purchase. We've sent a confirmation email to {user?.email}.</p>
        <div className="bg-gray-50 border border-gray-100 p-6 rounded-3xl mt-8">
          <p className="text-sm text-gray-500 mb-2">Order ID</p>
          <p className="text-2xl font-mono font-bold text-indigo-600">NX-7492-AXL9</p>
        </div>
        <button 
          onClick={onOrderComplete}
          className="mt-8 bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl"
        >
          View My Orders
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-center space-x-4 mb-12">
        <div className={`flex items-center space-x-2 font-bold ${step === 'shipping' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === 'shipping' ? 'border-indigo-600' : 'border-gray-400'}`}>1</div>
          <span>Shipping</span>
        </div>
        <div className="w-16 h-[2px] bg-gray-200"></div>
        <div className={`flex items-center space-x-2 font-bold ${step === 'payment' ? 'text-indigo-600' : 'text-gray-400'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step === 'payment' ? 'border-indigo-600' : 'border-gray-400'}`}>2</div>
          <span>Payment</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {step === 'shipping' ? (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center"><MapPin className="mr-2" /> Delivery Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {user?.addresses.map(addr => (
                  <div 
                    key={addr.id}
                    onClick={() => setSelectedAddress(addr)}
                    className={`p-6 rounded-2xl border-2 cursor-pointer transition-all ${selectedAddress?.id === addr.id ? 'border-indigo-600 bg-indigo-50/30' : 'border-gray-100 bg-white hover:border-indigo-200'}`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="font-bold text-gray-900">Home</span>
                      {addr.isDefault && <span className="text-[10px] bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Default</span>}
                    </div>
                    <p className="text-sm text-gray-600">{addr.street}</p>
                    <p className="text-sm text-gray-600">{addr.city}, {addr.state} {addr.zipCode}</p>
                  </div>
                ))}
                <button className="p-6 rounded-2xl border-2 border-dashed border-gray-200 text-gray-400 font-bold hover:border-indigo-300 hover:text-indigo-400 transition-all flex flex-col items-center justify-center bg-gray-50/50">
                  <Plus size={24} className="mb-2" />
                  Add New Address
                </button>
              </div>
              <button 
                onClick={() => setStep('payment')}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg mt-8"
              >
                Proceed to Payment
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold flex items-center"><CreditCard className="mr-2" /> Payment Method</h2>
              <div className="space-y-4">
                {['Credit/Debit Card', 'UPI / Net Banking', 'Cash on Delivery'].map((method, idx) => (
                  <div key={method} className={`p-6 rounded-2xl border-2 bg-white flex items-center justify-between ${idx === 0 ? 'border-indigo-600' : 'border-gray-100'}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-5 h-5 rounded-full border-2 border-indigo-600 flex items-center justify-center">
                        {idx === 0 && <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full"></div>}
                      </div>
                      <span className="font-bold text-gray-900">{method}</span>
                    </div>
                    {idx === 0 && (
                      <div className="flex space-x-2 grayscale opacity-50">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-3" alt="visa" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-5" alt="mc" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="bg-gray-50 p-6 rounded-2xl space-y-4">
                <input placeholder="Card Number" className="w-full p-3 rounded-xl border-gray-200 border bg-white" />
                <div className="flex space-x-4">
                  <input placeholder="MM/YY" className="flex-1 p-3 rounded-xl border-gray-200 border bg-white" />
                  <input placeholder="CVV" className="flex-1 p-3 rounded-xl border-gray-200 border bg-white" />
                </div>
              </div>

              <div className="flex space-x-4 mt-8">
                <button 
                  onClick={() => setStep('shipping')}
                  className="flex-1 bg-gray-100 text-gray-600 py-4 rounded-xl font-bold"
                >
                  Back
                </button>
                <button 
                  onClick={handlePlaceOrder}
                  className="flex-2 w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 transition-all shadow-lg"
                >
                  Pay & Place Order
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold pb-4 border-b border-gray-100">Order Summary</h2>
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-500">{item.name} <span className="font-bold text-gray-900">x{item.quantity}</span></span>
                  <span className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-gray-100 space-y-2">
              <div className="flex justify-between font-bold text-lg">
                <span>Total Amount</span>
                <span className="text-indigo-600">${cartTotal.toFixed(2)}</span>
              </div>
            </div>
            <div className="bg-green-50 text-green-700 text-xs p-3 rounded-lg flex items-center">
              <ShieldCheck size={14} className="mr-2" /> Safe and secure payments.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Plus = ({ size, className }: { size: number, className: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);

export default Checkout;
