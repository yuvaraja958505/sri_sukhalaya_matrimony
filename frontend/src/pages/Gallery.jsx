import React from 'react';

export default function Gallery() {
    const images = [
        { src: 'https://images.unsplash.com/photo-1583939000587-8f7da9ecf4a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Wedding Couple 1' },
        { src: 'https://images.unsplash.com/photo-1544168190-79c15427d267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Traditional Ceremony' },
        { src: 'https://images.unsplash.com/photo-1606318313647-137d1f3b4d3c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Wedding Rituals' },
        { src: 'https://images.unsplash.com/photo-1550935114-99de2f488f47?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Decorations' },
        { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Rings' },
        { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', alt: 'Celebration' },
    ];

    return (
        <div className="max-w-7xl mx-auto py-12 px-4">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">Our Gallery</h1>
                <div className="w-24 h-1 bg-accent-dark mx-auto mb-6"></div>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    Glimpses of beautiful moments and happy beginnings from our community.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {images.map((img, index) => (
                    <div key={index} className="group relative overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300">
                        <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="text-white font-heading text-xl font-bold tracking-wider">{img.alt}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
