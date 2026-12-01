import { Link } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { UserPlus } from 'lucide-react';

export default function Home() {
    const { isAuthenticated } = useAuthStore();

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
                {/* Background Image matching the vibe of the prompt image */}
                <div className="absolute inset-0 w-full h-full">
                    <img
                        src="https://images.unsplash.com/photo-1544168190-79c15427d267?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="Indian Wedding Couple Hands"
                        className="w-full h-full object-cover object-center"
                    />
                    {/* Dark overlay to make text readable, similar to the image's gradient */}
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>

                <div className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center">

                    <span className="text-primary font-bold tracking-[0.3em] uppercase mb-4 text-sm md:text-base">
                        WELCOME TO
                    </span>

                    <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-heading font-medium text-white mb-2 leading-tight flex flex-wrap justify-center items-center gap-2 md:gap-4 drop-shadow-lg">
                        <span className="font-tamil text-5xl md:text-7xl lg:text-[6rem]">ॐ</span>
                        <span>Sri Sukhalaya</span>
                    </h1>

                    <h2 className="text-5xl md:text-7xl lg:text-[5.5rem] font-heading font-medium text-primary mb-8 leading-tight drop-shadow-lg">
                        Matrimony
                    </h2>

                    <p className="text-lg md:text-xl text-gray-100 mb-12 max-w-2xl font-light tracking-wide leading-relaxed drop-shadow-md">
                        Trusted Matrimonial Service — Where tradition meets thoughtful matchmaking for all families
                    </p>

                    {!isAuthenticated ? (
                        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up">
                            <Link to="/register" className="flex items-center justify-center gap-2 bg-[#b87333] hover:bg-[#9e6027] text-white px-8 py-3.5 rounded shadow-lg transition-all font-medium text-lg min-w-[200px]">
                                <UserPlus size={20} /> Registration
                            </Link>
                            <Link to="/login" className="flex items-center justify-center bg-white hover:bg-gray-100 text-[#b87333] px-8 py-3.5 rounded shadow-lg transition-all font-medium text-lg min-w-[200px]">
                                Login Now
                            </Link>
                        </div>
                    ) : (
                        <Link to="/search" className="bg-[#b87333] hover:bg-[#9e6027] text-white px-10 py-4 rounded shadow-lg transition-all font-medium text-lg animate-fade-in-up">
                            Browse Matches Now
                        </Link>
                    )}
                </div>
            </section>

            {/* Stats/Trust Bar */}
            <section className="bg-primary text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/20">
                        <div>
                            <div className="text-4xl font-bold font-heading text-white mb-2">10k+</div>
                            <div className="text-sm uppercase tracking-wider opacity-90 font-medium">Verified Profiles</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold font-heading text-white mb-2">5000+</div>
                            <div className="text-sm uppercase tracking-wider opacity-90 font-medium">Happy Marriages</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold font-heading text-white mb-2">100%</div>
                            <div className="text-sm uppercase tracking-wider opacity-90 font-medium">Secure & Private</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold font-heading text-white mb-2">24/7</div>
                            <div className="text-sm uppercase tracking-wider opacity-90 font-medium">Customer Support</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Remaining sections from previous Home file can go here... */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-sm font-bold text-primary tracking-widest uppercase mb-2">Simple Steps</h2>
                    <h3 className="text-4xl font-heading font-bold text-gray-900">How It Works</h3>
                    <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>

                    <div className="grid md:grid-cols-3 gap-12 text-center max-w-5xl mx-auto mt-16">
                        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary text-2xl font-bold mb-6">1</div>
                            <h4 className="text-xl font-bold mb-3 text-gray-900">Create Profile</h4>
                            <p className="text-gray-600">Register for free and complete your profile including horoscope details.</p>
                        </div>
                        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary text-2xl font-bold mb-6">2</div>
                            <h4 className="text-xl font-bold mb-3 text-gray-900">Find Matches</h4>
                            <p className="text-gray-600">Search verified profiles using advanced filters based on preferences.</p>
                        </div>
                        <div className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
                            <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary text-2xl font-bold mb-6">3</div>
                            <h4 className="text-xl font-bold mb-3 text-gray-900">Start Contact</h4>
                            <p className="text-gray-600">Send interests and connect securely with your perfect match.</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
