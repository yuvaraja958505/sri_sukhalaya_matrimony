import React from 'react';

export default function About() {
    return (
        <div className="max-w-5xl mx-auto py-12 px-4">
            {/* Header */}
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">About Sri Sukhalaya Matrimony</h1>
                <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Connecting hearts and uniting families with trust, tradition, and technology.
                </p>
            </div>

            {/* Content Grid */}
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                <div>
                    <img
                        src="https://images.unsplash.com/photo-1544168190-79c15427d267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="Traditional Wedding"
                        className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
                    />
                </div>
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-gray-900 border-l-4 border-accent pl-4">Our Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        At Sri Sukhalaya Matrimony, our core mission is to empower individuals in the Tamil community to find their perfect life partner while honoring our deep-rooted traditions and family values.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        We understand that marriage is not just the union of two people, but the coming together of two families. Therefore, we provide a platform that respects traditional matchmaking practices like detailed horoscope (Jathagam) analysis while offering the convenience of modern technology.
                    </p>
                </div>
            </div>

            {/* Why Choose Us */}
            <div className="bg-primary/5 rounded-3xl p-10 md:p-16 mb-20">
                <h2 className="text-3xl font-bold text-center text-primary mb-12">Why Choose Us?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                        <div className="w-16 h-16 mx-auto bg-accent/20 rounded-full flex items-center justify-center text-2xl mb-6">🔒</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Verified Profiles</h3>
                        <p className="text-gray-600">Every profile on our platform goes through a strict manual verification process to ensure authenticity and trust.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                        <div className="w-16 h-16 mx-auto bg-accent/20 rounded-full flex items-center justify-center text-2xl mb-6">⭐</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Astrology Integrated</h3>
                        <p className="text-gray-600">Built-in Rasi and Amcham charts make it easy to find matches that align perfectly with your Jathagam.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
                        <div className="w-16 h-16 mx-auto bg-accent/20 rounded-full flex items-center justify-center text-2xl mb-6">🤝</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Dedicated Support</h3>
                        <p className="text-gray-600">Our customer service team is deeply committed to assisting you at every step of your partner search.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
