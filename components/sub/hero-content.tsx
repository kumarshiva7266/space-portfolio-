"use client";

import { SparklesIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/lib/motion";

const StatisticItem = ({ number, label }: { number: string; label: string }) => (
  <div className="flex flex-col items-center p-3 bg-[#0c0c1a] rounded-lg border border-[#2A0E61]/50 hover:border-purple-500/50 transition-colors">
    <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
      {number}
    </span>
    <span className="text-xs sm:text-sm text-gray-400 text-center mt-1">
      {label}
    </span>
  </div>
);

export const HeroContent = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col lg:flex-row items-center justify-center px-4 sm:px-8 md:px-12 lg:px-20 mt-20 sm:mt-28 md:mt-32 lg:mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-3 sm:gap-4 md:gap-5 justify-center m-auto text-center lg:text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[13px]">
            AI/ML Engineer • Computer Engineer • Full Stack Developer
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col lg:flex-row items-center gap-4 sm:gap-6 md:gap-8 mt-4 sm:mt-6"
        >
          <div className="order-2 lg:order-1 flex flex-col gap-0 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white max-w-[600px]">
            <span>
              Hi, I&apos;m{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                Shiv
              </span>{" "}
              Prasad
            </span>
          </div>
          <div className="order-1 lg:order-2 relative w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden border-2 border-purple-500 shadow-lg shadow-purple-500/50 flex-shrink-0">
            <Image
              src="/shivakumar.jpg"
              alt="Shiv Prasad"
              fill
              className="object-cover"
              draggable={false}
            />
          </div>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base sm:text-lg text-gray-400 my-3 sm:my-4 md:my-5 max-w-[600px] mx-auto lg:mx-0"
        >
          Building production-ready AI systems, intelligent assistants, and ML-driven applications.
        </motion.p>

        <motion.div
          variants={slideInFromLeft(1)}
          className="flex flex-col gap-3 sm:gap-4"
        >
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="py-2 px-4 sm:px-6 button-primary text-center text-white cursor-pointer rounded-lg text-sm sm:text-base"
            >
              View Projects
            </a>
            <a
              href="/shiva_Resume.pdf"
              download
              className="py-2 px-4 sm:px-6 button-primary text-center text-white cursor-pointer rounded-lg text-sm sm:text-base"
            >
              Download Resume
            </a>
          </div>
          
          {/* Statistics Section */}
          <motion.div 
            variants={slideInFromLeft(0.8)}
            className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 mt-6"
          >
            <StatisticItem number="2+" label="Years Experience" />
            <StatisticItem number="15+" label="Projects Done" />
            <StatisticItem number="10+" label="Technologies" />
            <StatisticItem number="10+" label="Happy Clients" />
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[650px] h-auto flex justify-center items-center mt-8 lg:mt-0 lg:ml-12 xl:ml-24 2xl:ml-80"
      >
        <Image
          src="/hero-bg.svg"
          alt="work icons"
          height={400}
          width={400}
          draggable={false}
          className="w-full h-auto select-none"
          priority
        />
      </motion.div>
    </motion.div >
  );
};
