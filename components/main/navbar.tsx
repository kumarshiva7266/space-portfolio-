'use client';
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { LINKS, NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isImageModalOpen, setIsImageModalOpen] = useState<boolean>(false);
  const [isCertificatesModalOpen, setIsCertificatesModalOpen] = useState<boolean>(false);
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);
  
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isCertificatesModalOpen) {
      const scrollY = window.scrollY;
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      window.scrollTo(0, parseInt(scrollY || '0') * -1);
    }
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
    };
  }, [isCertificatesModalOpen]);

  // Replace these with your actual certificate imports
  const certificates = [
    { id: 1, src: "/generative ai course.jpg", title: "Certificate 1" },
    { id: 2, src: "/1.PNG", title: "Certificate 2" },
    { id: 3, src: "/2.PNG", title: "Certificate 3" },
    { id: 4, src: "/3.PNG", title: "Certificate 4" },
    { id: 5, src: "/4.PNG", title: "Certificate 5" },
    { id: 6, src: "/5.PNG", title: "Certificate 6" },
    { id: 7, src: "/15.jpg", title: "Certificate 7" },
    { id: 8, src: "/16.jpg", title: "Certificate 8" },
    { id: 9, src: "/17.jpg", title: "Certificate 9" },
  ];

  return (
    <>
      <div className="w-full h-[60px] md:h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#030014e6] md:bg-[#03001427] backdrop-blur-md z-50 px-4 sm:px-6 md:px-10">
        {/* Navbar Container */}
        <div className="w-full h-full flex items-center justify-between m-auto">
          {/* Logo + Name */}
          <div className="flex items-center">
            <div onClick={() => setIsImageModalOpen(true)}>
              <Image
                src="/kumar.PNG"
                alt="Logo"
                width={50}
                height={50}
                draggable={false}
                className="cursor-pointer rounded-full hover:scale-110 transition-transform duration-300 w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14"
              />
            </div>
            <Link href="#about-me" className="hidden md:flex md:selffont-bold ml-[10px] text-gray-300 hover:text-purple-400 transition">
              
            </Link>
          </div>

          {/* Web Navbar */}
          <div className="hidden md:flex w-auto md:w-[500px] h-full flex-row items-center justify-between md:mr-10 lg:mr-20">
            <div className="flex items-center justify-between w-full h-auto border border-[rgba(112,66,248,0.38)] bg-[rgba(3,0,20,0.7)] md:bg-[rgba(3,0,20,0.37)] mr-[10px] md:mr-[15px] px-3 md:px-5 py-1.5 md:py-2.5 rounded-full text-sm md:text-base text-gray-200">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.title}
                  href={link.link}
                  className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
                >
                  {link.title}
                </Link>
              ))}

              {/* Certificates */}
              <button 
                onClick={() => setIsCertificatesModalOpen(true)}
                className="cursor-pointer hover:text-[rgb(112,66,248)] transition"
              >
                Certificates
              </button>
            </div>
          </div>

          {/* Social Icons (Web) */}
          <div className="hidden md:flex flex-row gap-5">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
              >
                <Icon className="h-6 w-6 text-white" />
              </Link>
            ))}
          </div>

          {/* Hamburger Menu */}
          <button
            className="md:hidden text-white focus:outline-none text-4xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-[65px] left-0 w-full bg-[#030014] p-5 flex flex-col items-center text-gray-300 md:hidden">
            {/* Links */}
            <div className="flex flex-col items-center gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.title}
                  href={link.link}
                  className="cursor-pointer hover:text-[rgb(112,66,248)] transition text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.title}
                </Link>
              ))}
              <button 
                onClick={() => {
                  setIsCertificatesModalOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full text-center py-2 hover:bg-[#2A0E61] rounded"
              >
                Certificates
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center gap-6 mt-6">
              {SOCIALS.map(({ link, name, icon: Icon }) => (
                <Link
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  key={name}
                >
                  <Icon className="h-8 w-8 text-white" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {isImageModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setIsImageModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative max-w-4xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src="/shiva.JPG"
                alt="Shiva"
                width={800}
                height={800}
                className="rounded-lg shadow-2xl object-contain"
              />
              <button
                onClick={() => setIsImageModalOpen(false)}
                className="absolute top-4 right-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificates Modal */}
      <AnimatePresence>
        {isCertificatesModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/90 z-[100]"
          >
            <div className="h-full flex flex-col">
              <div className="container mx-auto max-w-6xl flex-shrink-0 py-4 px-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold text-white">My Certificates</h2>
                  <button
                    onClick={() => {
                      setSelectedCertificate(null);
                      setIsCertificatesModalOpen(false);
                    }}
                    className="text-white hover:text-purple-400 text-3xl"
                  >
                    ✕
                  </button>
                </div>
              </div>
              
              <div 
                className="flex-1 overflow-y-auto px-4 pb-6"
                style={{ 
                  overflowY: 'auto',
                  WebkitOverflowScrolling: 'touch',
                  scrollBehavior: 'smooth'
                }}
              >
                <div className="container mx-auto max-w-6xl">
                {selectedCertificate ? (
                <div className="flex justify-center items-center min-h-[80vh]">
                  <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="relative max-w-4xl max-h-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={selectedCertificate}
                      alt="Certificate"
                      width={1000}
                      height={700}
                      className="rounded-lg shadow-2xl object-contain max-h-[80vh]"
                    />
                    <button
                      onClick={() => setSelectedCertificate(null)}
                      className="absolute top-4 right-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full w-10 h-10 flex items-center justify-center transition-colors"
                    >
                      ←
                    </button>
                  </motion.div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 py-4">
                  {certificates.map((cert) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: cert.id * 0.05 }}
                      className="bg-[#0f0f1a] rounded-lg overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all cursor-pointer transform hover:-translate-y-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCertificate(cert.src);
                      }}
                    >
                      <div className="relative aspect-[4/3] bg-gray-800">
                        <Image
                          src={cert.src}
                          alt={cert.title}
                          fill
                          className="object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="text-white font-medium">{cert.title}</h3>
                        <p className="text-gray-400 text-sm mt-1">Click to view</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};