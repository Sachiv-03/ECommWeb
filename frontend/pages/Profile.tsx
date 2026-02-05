
import React from 'react';
import { useStore } from '../context/StoreContext';
import { Package, MapPin, User, Settings, Shield, Clock } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, orders } = useStore();

  if (!user) return <div className="text-center py-20">Please login to view your profile.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-8 text-center bg-indigo-600 text-white">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white/30">
                <span className="text-3xl font-bold">{user.name.charAt(0).toUpperCase()}</span>
              </div>
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-indigo-100 text-sm opacity-80">{user.email}</p>
            </div>
            <div className="p-4">
              {[
                { icon: User, label: 'Personal Info', active: true },
                { icon: Package, label: 'My Orders', active: false },
                { icon: MapPin, label: 'Addresses', active: false },
                { icon: Shield, label: 'Security', active: false },
                { icon: Settings, label: 'Preferences', active: false },
              ].map((item, i) => (
                <button 
                  key={i} 
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${item.active ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-8">
          <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <h3 className="text-2xl font-bold mb-8">Order History</h3>
            <div className="space-y-6">
              {orders.length > 0 ? orders.map(order => (
                <div key={order.id} className="border border-gray-100 rounded-2xl overflow-hidden">
                  <div className="bg-gray-50 p-4 flex flex-col md:flex-row justify-between md:items-center border-b border-gray-100 gap-2">
                    <div className="flex flex-col md:flex-row md:items-center md:space-x-6 text-sm">
                      <div>
                        <span className="text-gray-500 uppercase text-[10px] font-bold tracking-widest">Order ID</span>
                        <p className="font-bold text-gray-900">#{order.id}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 uppercase text-[10px] font-bold tracking-widest">Date</span>
                        <p className="font-bold text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <span className="text-gray-500 uppercase text-[10px] font-bold tracking-widest">Total</span>
                        <p className="font-bold text-indigo-600">${order.total.toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span className="text-xs font-bold text-green-600 uppercase tracking-widest">{order.status}</span>
                    </div>
                  </div>
                  <div className="p-4 flex items-center overflow-x-auto space-x-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex-shrink-0 w-16 h-16 bg-gray-50 rounded-lg p-1 border border-gray-100">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded" />
                      </div>
                    ))}
                    <div className="flex-1 flex justify-end">
                      <button className="text-indigo-600 font-bold text-sm hover:underline">Track Order</button>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-10 text-gray-400">
                  <Clock size={40} className="mx-auto mb-4 opacity-20" />
                  <p>You haven't placed any orders yet.</p>
                </div>
              )}
            </div>
          </section>

          <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <h3 className="text-2xl font-bold mb-8">Account Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                <div className="p-4 bg-gray-50 rounded-xl border border-transparent hover:border-indigo-200 transition-colors font-medium">
                  {user.name}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                <div className="p-4 bg-gray-50 rounded-xl border border-transparent hover:border-indigo-200 transition-colors font-medium">
                  {user.email}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Profile;
