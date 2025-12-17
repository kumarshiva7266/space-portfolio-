'use client';

import React, { useEffect, useState } from "react";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { ContactForm } from "./contact-form";

const Contact = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // or a loading state
  }
  return (
    <section
      id="contact"
      className="flex flex-col items-center justify-center py-12 md:py-20 w-full h-full relative"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Get In Touch
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Feel free to reach out to me for any questions or opportunities. I&apos;ll get back to you as soon as possible!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-[#1a1a2e] p-3 rounded-full flex-shrink-0">
                <MdEmail className="text-2xl text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Email</h3>
                <a 
                  href="mailto:shiva.cloudray0303@gmail.com" 
                  className="text-gray-400 hover:text-purple-400 transition-colors break-all"
                >
                  shiva.cloudray0303@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#1a1a2e] p-3 rounded-full flex-shrink-0">
                <MdPhone className="text-2xl text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Phone</h3>
                <a 
                  href="tel:+917266990591" 
                  className="text-gray-400 hover:text-purple-400 transition-colors"
                >
                  +91 7266990591
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-[#1a1a2e] p-3 rounded-full flex-shrink-0">
                <MdLocationOn className="text-2xl text-purple-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Location</h3>
                <p className="text-gray-400">
                  Hyderabad, Telangana, India
                </p>
              </div>
            </div>
          </div>

          <div className="lg:pl-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
