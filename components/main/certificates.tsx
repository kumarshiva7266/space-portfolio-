'use client';

import { motion } from "framer-motion";
import { slideInFromTop } from "@/lib/motion";
import Image from "next/image";
import { useState } from "react";

export const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

  const certificates = [
    { id: 1, src: "/generative ai course.jpg", title: "Generative AI Certificate" },
    { id: 2, src: "/1.png", title: "Web Development Certificate" },
    { id: 3, src: "/2.png", title: "JavaScript Mastery" },
    { id: 4, src: "/3.png", title: "React Specialist" },
    { id: 5, src: "/4.png", title: "Full Stack Development" },
    { id: 6, src: "/5.png", title: "Cloud Computing" },
  ];

  return (
    <section id="certificates" className="relative w-full min-h-screen py-20 px-4 sm:px-6 lg:px-8 bg-[#030014]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="w-full flex flex-col items-center justify-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-center text-white mb-4"
          >
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              Certificates
            </span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-center max-w-3xl text-lg"
          >
            Here are some of the certificates I&apos;ve earned throughout my learning journey.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * (cert.id % 3) }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-xl bg-[#0f0f1a] shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] bg-gray-900">
                <Image
                  src={cert.src}
                  alt={cert.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  onClick={() => setSelectedCertificate(cert.src)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <h3 className="text-white text-lg font-semibold">{cert.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedCertificate && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCertificate(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[90vh]" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setSelectedCertificate(null)}
              className="absolute -top-10 right-0 text-white hover:text-purple-400 text-2xl"
            >
              ✕
            </button>
            <div className="bg-[#0f0f1a] rounded-lg overflow-hidden">
              <Image
                src={selectedCertificate}
                alt="Certificate"
                width={1200}
                height={800}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
