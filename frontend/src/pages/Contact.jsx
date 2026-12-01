import React, { useState } from 'react';
import toast from 'react-hot-toast';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call for contact form
        setTimeout(() => {
            toast.success('Your message has been sent successfully. We will get back to you shortly!');
            setFormData({ name: '', email: '', phone: '', message: '' });
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="max-w-6xl mx-auto py-12 px-4">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">Contact Us</h1>
                <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Have questions or need assistance? We are here to help you find your perfect match.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

                {/* Contact Info */}
                <div className="space-y-10">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Get In Touch</h3>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0 text-xl">📍</div>
                                <div>
                                    <h4 className="font-bold text-lg text-gray-900">Head Office</h4>
                                    <p className="text-gray-600 mt-1">123 Matrimony Street, T. Nagar<br />Chennai, Tamil Nadu 600017<br />India</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0 text-xl">📞</div>
                                <div>
                                    <h4 className="font-bold text-lg text-gray-900">Phone Support</h4>
                                    <p className="text-gray-600 mt-1">+91 98765 43210<br />+91 44 2434 5678</p>
                                    <p className="text-sm text-gray-500 mt-1">Available 9 AM to 6 PM (Mon-Sat)</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0 text-xl">✉️</div>
                                <div>
                                    <h4 className="font-bold text-lg text-gray-900">Email Us</h4>
                                    <p className="text-gray-600 mt-1">support@srisukhalayam.com<br />info@srisukhalayam.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
                    <h3 className="text-2xl font-bold text-primary mb-6">Send us a Message</h3>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="input-field bg-gray-50 border-gray-200"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="input-field bg-gray-50 border-gray-200"
                                    placeholder="name@example.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="text"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="input-field bg-gray-50 border-gray-200"
                                    placeholder="+91"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Your Message</label>
                            <textarea
                                rows="5"
                                name="message"
                                required
                                value={formData.message}
                                onChange={handleChange}
                                className="input-field bg-gray-50 border-gray-200 resize-none"
                                placeholder="How can we help you today?"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary text-lg"
                        >
                            {loading ? 'Sending Message...' : 'Send Message'}
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}
