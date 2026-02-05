import React from 'react';
import { ChevronLeft, Mail, MapPin, Phone, Globe, Users, Leaf, Newspaper, HelpCircle, RefreshCw } from 'lucide-react';

interface InfoPageProps {
    section: string;
    onNavigate: (page: string) => void;
}

const InfoPage: React.FC<InfoPageProps> = ({ section, onNavigate }) => {
    const renderContent = () => {
        switch (section) {
            case 'story':
                return (
                    <div className="space-y-6">
                        <h1 className="text-4xl font-bold text-gray-900">Our Story</h1>
                        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" alt="Team" className="w-full h-64 object-cover rounded-2xl" />
                        <div className="prose prose-indigo max-w-none text-gray-600">
                            <p className="text-lg leading-relaxed">
                                Founded in 2024, Shopy began with a simple mission: to revolutionize online shopping by combining premium aesthetics with cutting-edge technology. What started as a small project in a garage has now grown into a global platform serving millions of customers.
                            </p>
                            <p className="text-lg leading-relaxed">
                                We believe that shopping should be more than just a transaction; it should be an experience. That's why we meticulously curate every product in our collection and use advanced AI to help you find exactly what you need.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                            <div className="bg-indigo-50 p-6 rounded-xl">
                                <h3 className="font-bold text-indigo-900 mb-2">Quality First</h3>
                                <p className="text-indigo-700 text-sm">We never compromise on quality. Every item is verified.</p>
                            </div>
                            <div className="bg-indigo-50 p-6 rounded-xl">
                                <h3 className="font-bold text-indigo-900 mb-2">Customer Focus</h3>
                                <p className="text-indigo-700 text-sm">Your happiness is our top priority, always.</p>
                            </div>
                            <div className="bg-indigo-50 p-6 rounded-xl">
                                <h3 className="font-bold text-indigo-900 mb-2">Global Reach</h3>
                                <p className="text-indigo-700 text-sm">Delivering happiness to doorsteps worldwide.</p>
                            </div>
                        </div>
                    </div>
                );
            case 'careers':
                return (
                    <div className="space-y-6">
                        <h1 className="text-4xl font-bold text-gray-900">Join the Team</h1>
                        <p className="text-xl text-gray-500">Build the future of specific commerce with us.</p>
                        <div className="grid gap-4 mt-8">
                            {[
                                { role: 'Senior Frontend Engineer', dept: 'Engineering', loc: 'Remote' },
                                { role: 'Product Designer', dept: 'Design', loc: 'San Francisco, CA' },
                                { role: 'Marketing Manager', dept: 'Marketing', loc: 'New York, NY' },
                                { role: 'AI Research Scientist', dept: 'Data Science', loc: 'Remote' }
                            ].map((job, i) => (
                                <div key={i} className="border border-gray-200 p-6 rounded-xl flex justify-between items-center hover:border-indigo-500 cursor-pointer transition-colors group">
                                    <div>
                                        <h3 className="font-bold text-lg group-hover:text-indigo-600 transition-colors">{job.role}</h3>
                                        <div className="flex space-x-4 text-sm text-gray-500 mt-1">
                                            <span>{job.dept}</span>
                                            <span>•</span>
                                            <span>{job.loc}</span>
                                        </div>
                                    </div>
                                    <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-bold group-hover:bg-indigo-600 group-hover:text-white transition-all">Apply</button>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'sustainability':
                return (
                    <div className="space-y-6">
                        <h1 className="text-4xl font-bold text-green-800">Sustainability</h1>
                        <div className="bg-green-50 border border-green-100 p-8 rounded-2xl flex items-start space-x-4">
                            <Leaf className="text-green-600 mt-1" size={32} />
                            <div>
                                <h3 className="text-xl font-bold text-green-900">Our Pledge to the Planet</h3>
                                <p className="text-green-800 mt-2">
                                    We are committed to becoming carbon negative by 2030. For every order placed, we plant a tree in partnership with global reforestation organizations.
                                </p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                            <div>
                                <h3 className="font-bold text-xl mb-4">Eco-Friendly Packaging</h3>
                                <p className="text-gray-600">All our shipping materials are 100% recyclable and made from post-consumer waste.</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-xl mb-4">Ethical Sourcing</h3>
                                <p className="text-gray-600">We work strictly with suppliers who adhere to fair labor practices and environmental standards.</p>
                            </div>
                        </div>
                    </div>
                );
            case 'news':
                return (
                    <div className="space-y-6">
                        <h1 className="text-4xl font-bold text-gray-900">Newsroom</h1>
                        <div className="grid gap-8 mt-8">
                            {[
                                { title: 'Shopy Launches AI-Powered Personal Shopper', date: 'Oct 15, 2024', cat: 'Product' },
                                { title: 'Series B Funding Secured: $50M to Expand Global Logistics', date: 'Sep 2, 2024', cat: 'Business' },
                                { title: 'Partnership with EcoShip to Reduce Carbon Footprint', date: 'Aug 10, 2024', cat: 'Sustainability' }
                            ].map((news, i) => (
                                <div key={i} className="flex flex-col md:flex-row gap-6 items-start border-b border-gray-100 pb-8 last:border-0 hover:bg-gray-50 p-4 rounded-xl transition-colors cursor-pointer">
                                    <div className="w-full md:w-48 h-32 bg-gray-200 rounded-lg flex-shrink-0"></div>
                                    <div>
                                        <span className="text-indigo-600 text-xs font-bold uppercase tracking-wider">{news.cat}</span>
                                        <h3 className="text-xl font-bold mt-2 mb-2">{news.title}</h3>
                                        <p className="text-gray-500 text-sm mb-0">{news.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'help':
                return (
                    <div className="space-y-8">
                        <h1 className="text-4xl font-bold text-gray-900">Help Center</h1>
                        <div className="bg-gray-100 p-6 rounded-2xl">
                            <input type="text" placeholder="Search for help..." className="w-full px-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-indigo-600 bg-white" />
                        </div>
                        <div className="grid gap-4">
                            {['How do I track my order?', 'What is your return policy?', 'Do you ship internationally?', 'How do I change my password?', 'Payment methods accepted'].map((q, i) => (
                                <div key={i} className="border border-gray-200 p-4 rounded-xl flex justify-between items-center cursor-pointer hover:border-indigo-400">
                                    <span className="font-medium text-gray-800">{q}</span>
                                    <HelpCircle size={18} className="text-gray-400" />
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'returns':
                return (
                    <div className="space-y-6">
                        <h1 className="text-4xl font-bold text-gray-900">Returns & Refunds</h1>
                        <div className="space-y-4 text-gray-600">
                            <p>We want you to love your purchase. If you don't, we offer free returns within 30 days of delivery.</p>
                            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                                <h3 className="font-bold text-indigo-900 mb-4 flex items-center"><RefreshCw className="mr-2" size={20} /> How to Return</h3>
                                <ol className="list-decimal list-inside space-y-2 text-indigo-800">
                                    <li>Go to "My Orders" in your profile.</li>
                                    <li>Select the order you wish to return.</li>
                                    <li>Click "Request Return" and follow the instructions.</li>
                                    <li>Print the prepaid shipping label sent to your email.</li>
                                    <li>Drop off the package at any authorized shipping center.</li>
                                </ol>
                            </div>
                            <p>Refunds are processed within 5-7 business days after we receive your return.</p>
                        </div>
                    </div>
                );
            case 'contact':
                return (
                    <div className="space-y-8">
                        <h1 className="text-4xl font-bold text-gray-900">Contact Support</h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <p className="text-gray-600">Have a question? We're here to help! Fill out the form or reach us via email.</p>
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3 text-gray-700">
                                        <Mail className="text-indigo-600" />
                                        <span>support@shopy.com</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-gray-700">
                                        <Phone className="text-indigo-600" />
                                        <span>+1 (555) 123-4567</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-gray-700">
                                        <MapPin className="text-indigo-600" />
                                        <span>123 Commerce Blvd, Tech City, TC 90210</span>
                                    </div>
                                </div>
                            </div>
                            <form className="space-y-4 bg-gray-50 p-6 rounded-2xl">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-indigo-600" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input type="email" className="w-full px-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-indigo-600" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                    <textarea rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-200 outline-none focus:border-indigo-600"></textarea>
                                </div>
                                <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700">Send Message</button>
                            </form>
                        </div>
                    </div>
                );
            default:
                return <div>Content not found</div>;
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-12 min-h-[60vh]">
            <button
                onClick={() => onNavigate('home')}
                className="mb-8 flex items-center text-gray-500 hover:text-indigo-600 font-medium"
            >
                <ChevronLeft size={20} className="mr-1" /> Back to Home
            </button>
            {renderContent()}
        </div>
    );
};

export default InfoPage;
