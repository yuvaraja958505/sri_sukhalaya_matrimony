import { Link, Outlet } from 'react-router-dom';
import toast from 'react-hot-toast';
import useAuthStore from '../store/authStore';
import { Home as HomeIcon, Info, Image as ImageIcon, Phone, LogIn, UserPlus, Search, Heart, User, LogOut } from 'lucide-react';

export default function Layout() {
    const { user, isAuthenticated, logout } = useAuthStore();

    const handleLogout = () => {
        logout();
        toast.success("Logged out successfully");
    };

    return (
        <div className="min-h-screen flex flex-col font-body bg-background">
            {/* Navbar */}
            <header className="bg-[#fdfaf6] sticky top-0 z-50 shadow-sm border-b border-gray-100">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-primary text-4xl font-tamil">ॐ</span>
                        <div className="flex items-baseline gap-2">
                            <span className="text-primary font-heading font-bold text-2xl tracking-wide">Sri Sukhalaya</span>
                            <span className="text-gray-500 text-sm tracking-wide">Matrimony</span>
                        </div>
                    </Link>

                    {/* Navigation Links */}
                    <nav className="hidden lg:flex items-center gap-6 text-[15px] font-medium text-gray-700">
                        <Link to="/" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                            <HomeIcon size={16} strokeWidth={2} /> Home
                        </Link>
                        <Link to="/about" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                            <Info size={16} strokeWidth={2} /> About
                        </Link>
                        <Link to="/gallery" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                            <ImageIcon size={16} strokeWidth={2} /> Gallery
                        </Link>
                        <Link to="/contact" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                            <Phone size={16} strokeWidth={2} /> Contact
                        </Link>

                        {/* Auth / Action Buttons */}
                        <div className="flex items-center gap-3 ml-4">
                            {isAuthenticated ? (
                                <>
                                    {user?.role === 'admin' ? (
                                        <>
                                            <Link to="/admin/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
                                            <Link to="/admin/profiles" className="hover:text-primary transition-colors">Manage Profiles</Link>
                                        </>
                                    ) : (
                                        <>
                                            <Link to="/search" className="hover:text-primary transition-colors flex items-center gap-1"><Search size={18} /> Search</Link>
                                            <Link to="/interests" className="hover:text-primary transition-colors flex items-center gap-1"><Heart size={18} /> Interests</Link>
                                            <Link to="/my-profile" className="hover:text-primary transition-colors flex items-center gap-1"><User size={18} /> My Profile</Link>
                                        </>
                                    )}
                                    <button onClick={handleLogout} className="flex items-center gap-1 text-red-600 hover:text-red-800 transition-colors bg-red-50 px-3 py-1.5 rounded-md text-sm">
                                        <LogOut size={16} /> Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="flex items-center gap-2 bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50 px-5 py-2 rounded shadow-sm transition-all font-medium">
                                        <LogIn size={16} /> Login
                                    </Link>
                                    <Link to="/register" className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded shadow-sm transition-all font-medium">
                                        <UserPlus size={16} /> Register
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-4 border-primary">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-8 mb-12">
                        <div className="col-span-2">
                            <Link to="/" className="text-3xl font-heading font-bold flex items-center gap-2 mb-4 text-white">
                                <span className="text-primary">ॐ</span> Sri Sukhalaya
                            </Link>
                            <p className="mb-4 tamil-text text-gray-400 max-w-sm leading-relaxed">
                                உங்கள் வாழ்க்கைத் துணையை தேட சிறந்த இடம். நம்பிக்கையான தகவல், பாதுகாப்பான சேவை.
                            </p>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h4>
                            <ul className="space-y-2">
                                <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
                                <li><Link to="/search" className="hover:text-primary transition-colors">Search Matches</Link></li>
                                <li><Link to="/register" className="hover:text-primary transition-colors">Register Free</Link></li>
                                <li><Link to="/login" className="hover:text-primary transition-colors">Member Login</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact Us</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>Email: support@srisukhalayam.com</li>
                                <li>Phone: +91 98765 43210</li>
                                <li>Location: Chennai, Tamil Nadu</li>
                            </ul>
                        </div>
                    </div>
                    <div className="text-center text-sm border-t border-gray-800 pt-8 text-gray-500">
                        &copy; {new Date().getFullYear()} Sri Sukhalaya Matrimony. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
}
