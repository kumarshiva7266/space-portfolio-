'use client';

import React, { useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

export const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Create mailto link with form data
        const mailtoLink = `mailto:jeimeen3001@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        )}`;

        // Open email client
        window.location.href = mailtoLink;

        // Show success message
        setSubmitStatus('success');
        setIsSubmitting(false);

        // Reset form after 2 seconds
        setTimeout(() => {
            setFormData({ name: '', email: '', subject: '', message: '' });
            setSubmitStatus('idle');
        }, 2000);
    };

    return (
        <section
            id="contact"
            className="flex flex-col items-center justify-center py-20 w-full h-full relative"
        >
            <div className="flex flex-col items-center justify-center mb-10 px-4">
                <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10 text-center">
                    Get In Touch
                </h1>
                <p className="text-gray-300 text-center max-w-[600px] text-lg">
                    Ready to bring your ideas to life? Let's discuss your project and create
                    something amazing together.
                </p>
            </div>

            <div className="flex flex-col md:flex-row justify-between w-full max-w-[1200px] px-10 gap-10">
                {/* Left Side - Contact Info */}
                <div className="flex flex-col gap-8 w-full md:w-1/2">
                    <a
                        href="mailto:jeimeen3001@gmail.com"
                        className="flex items-center gap-4 p-4 rounded-lg border border-[#2A0E61] bg-[#0300145e] hover:bg-[#2A0E61] transition-all duration-300 cursor-pointer group"
                    >
                        <div className="p-3 rounded-full bg-[#2A0E61] group-hover:bg-white transition-colors duration-300">
                            <MdEmail className="text-white group-hover:text-[#2A0E61] text-2xl" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-200 font-semibold text-lg">Email</span>
                            <span className="text-gray-400">jeimeen3001@gmail.com</span>
                        </div>
                    </a>

                    <a
                        href="tel:+919316101640"
                        className="flex items-center gap-4 p-4 rounded-lg border border-[#2A0E61] bg-[#0300145e] hover:bg-[#2A0E61] transition-all duration-300 cursor-pointer group"
                    >
                        <div className="p-3 rounded-full bg-[#2A0E61] group-hover:bg-white transition-colors duration-300">
                            <MdPhone className="text-white group-hover:text-[#2A0E61] text-2xl" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-200 font-semibold text-lg">Phone</span>
                            <span className="text-gray-400">+91 9316101640</span>
                        </div>
                    </a>

                    <div className="flex items-center gap-4 p-4 rounded-lg border border-[#2A0E61] bg-[#0300145e] hover:bg-[#2A0E61] transition-all duration-300 cursor-pointer group">
                        <div className="p-3 rounded-full bg-[#2A0E61] group-hover:bg-white transition-colors duration-300">
                            <MdLocationOn className="text-white group-hover:text-[#2A0E61] text-2xl" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-gray-200 font-semibold text-lg">Location</span>
                            <span className="text-gray-400">Surat, Gujarat</span>
                        </div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="w-full md:w-1/2">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 p-8 rounded-2xl border border-[#2A0E61] bg-[#0300145e] shadow-lg shadow-[#2A0E61]/50">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-gray-200 font-semibold">
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="ex: abc-xyz"
                                className="w-full p-3 rounded-lg bg-[#110C2A] border border-[#2A0E61] text-white focus:outline-none focus:border-purple-500 transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-gray-200 font-semibold">
                                Your Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="ex: abc@xyz.com"
                                className="w-full p-3 rounded-lg bg-[#110C2A] border border-[#2A0E61] text-white focus:outline-none focus:border-purple-500 transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="subject" className="text-gray-200 font-semibold">
                                Subject
                            </label>
                            <input
                                type="text"
                                id="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                placeholder="Write Your Subject "
                                className="w-full p-3 rounded-lg bg-[#110C2A] border border-[#2A0E61] text-white focus:outline-none focus:border-purple-500 transition-colors"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-gray-200 font-semibold">
                                Message
                            </label>
                            <textarea
                                id="message"
                                rows={4}
                                value={formData.message}
                                onChange={handleChange}
                                required
                                placeholder="Write Your Message"
                                className="w-full p-3 rounded-lg bg-[#110C2A] border border-[#2A0E61] text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                            />
                        </div>

                        {submitStatus === 'success' && (
                            <div className="text-green-400 text-center font-semibold">
                                ✓ Opening your email client...
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 text-white font-bold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 transform hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};
