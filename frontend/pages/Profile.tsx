
import React from 'react';
import { useStore } from '../context/StoreContext';
import { Package, MapPin, User, Settings, Shield, Clock } from 'lucide-react';

const Profile: React.FC = () => {
  const { user, orders, logout } = useStore();
  const [activeTab, setActiveTab] = React.useState('personal');

  if (!user) return <div className="text-center py-20">Please login to view your profile.</div>;

  const renderContent = () => {
    switch (activeTab) {
      case 'orders':
        return (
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
                        <p className="font-bold text-indigo-600">₹{order.total.toFixed(2)}</p>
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
        );

      case 'addresses':
        return (
          <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold">My Addresses</h3>
              <button className="text-indigo-600 font-bold text-sm bg-indigo-50 px-4 py-2 rounded-lg hover:bg-indigo-100 transition-colors">
                + Add New
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.addresses && user.addresses.length > 0 ? user.addresses.map((addr, idx) => (
                <div key={idx} className="p-6 rounded-2xl border-2 border-gray-100 hover:border-indigo-100 transition-all relative group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-bold text-gray-900 flex items-center">
                      <MapPin size={16} className="mr-2 text-indigo-600" />
                      Home
                    </span>
                    {addr.isDefault && (
                      <span className="text-[10px] bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Default</span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{addr.street}</p>
                  <p className="text-sm text-gray-600">{addr.city}, {addr.state} {addr.zipCode}</p>
                  <div className="mt-4 pt-4 border-t border-gray-50 flex justify-end space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="text-xs font-bold text-gray-500 hover:text-indigo-600">Edit</button>
                    <button className="text-xs font-bold text-red-400 hover:text-red-600">Delete</button>
                  </div>
                </div>
              )) : (
                <p className="col-span-full text-center text-gray-400 py-8">No addresses saved.</p>
              )}
            </div>
          </section>
        );

      case 'security':
        return (
          <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <h3 className="text-2xl font-bold mb-8">Security Methods</h3>
            <div className="space-y-6 max-w-xl">
              <div className="p-6 rounded-2xl border border-gray-100 bg-gray-50/50">
                <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                  <Shield size={18} className="mr-2 text-indigo-600" />
                  Change Password
                </h4>
                <div className="space-y-4">
                  <input type="password" placeholder="Current Password" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500" />
                  <input type="password" placeholder="New Password" className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-indigo-500" />
                  <div className="flex justify-end">
                    <button className="bg-gray-900 text-white px-6 py-2 rounded-lg font-bold text-sm hover:bg-black transition-colors">
                      Update Password
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'preferences':
        return (
          <section className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
            <h3 className="text-2xl font-bold mb-8">Account Preferences</h3>
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-indigo-100 transition-colors">
                <div>
                  <p className="font-bold text-gray-900">Email Notifications</p>
                  <p className="text-xs text-gray-500">Receive updates about your orders and exclusive offers.</p>
                </div>
                <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-indigo-600 right-0" />
                  <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-indigo-600 cursor-pointer"></label>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-indigo-100 transition-colors">
                <div>
                  <p className="font-bold text-gray-900">Two-Factor Authentication</p>
                  <p className="text-xs text-gray-500">Add an extra layer of security to your account.</p>
                </div>
                <button className="text-indigo-600 font-bold text-sm">Enable</button>
              </div>
            </div>
          </section>
        );

      case 'personal':
      default:
        return (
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
              <div className="col-span-full pt-8 flex justify-end">
                <button
                  onClick={logout}
                  className="text-red-500 font-bold text-sm bg-red-50 px-6 py-3 rounded-xl hover:bg-red-100 transition-colors"
                >
                  Logout from all devices
                </button>
              </div>
            </div>
          </section>
        );
    }
  };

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
                { id: 'personal', icon: User, label: 'Personal Info' },
                { id: 'orders', icon: Package, label: 'My Orders' },
                { id: 'addresses', icon: MapPin, label: 'Addresses' },
                { id: 'security', icon: Shield, label: 'Security' },
                { id: 'preferences', icon: Settings, label: 'Preferences' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${activeTab === item.id ? 'bg-indigo-50 text-indigo-600 font-bold' : 'text-gray-500 hover:bg-gray-50'}`}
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
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Profile;
