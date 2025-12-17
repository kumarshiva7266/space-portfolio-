'use client';

import { motion } from "framer-motion";
import { EXPERIENCE_DATA, EDUCATION_DATA } from "@/constants";

export const Experience = () => {
    return (
        <section
            id="experience"
            className="flex flex-col items-center justify-center py-20 relative z-[20]"
        >
            <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
                Education & Experience
            </h1>

            <div className="w-full max-w-6xl px-10">
                {/* Education Section */}
                <div className="mb-16">
                    <h2 className="text-3xl font-semibold text-white mb-8 border-b border-cyan-500 pb-4 w-fit">
                        Education
                    </h2>
                    <div className="space-y-6">
                        {EDUCATION_DATA.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="relative p-6 rounded-lg border border-[#2A0E61] bg-[#0300145e] hover:border-cyan-500 transition-all duration-300 group"
                            >
                                {/* Timeline dot */}
                                <div className="absolute -left-3 top-8 w-6 h-6 bg-cyan-500 rounded-full border-4 border-[#030014] group-hover:scale-125 transition-transform duration-300" />

                                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                                    <div>
                                        <h3 className="text-2xl font-semibold text-white">{edu.degree}</h3>
                                        <p className="text-lg text-cyan-400">{edu.institution}</p>
                                    </div>
                                    <span className="text-gray-400 text-sm md:text-base mt-2 md:mt-0">{edu.duration}</span>
                                </div>

                                <p className="text-gray-300">{edu.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Experience Section */}
                <div>
                    <h2 className="text-3xl font-semibold text-white mb-8 border-b border-purple-500 pb-4 w-fit">
                        Professional Experience
                    </h2>
                    <div className="space-y-6">
                        {EXPERIENCE_DATA.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="relative p-6 rounded-lg border border-[#2A0E61] bg-[#0300145e] hover:border-purple-500 transition-all duration-300 group"
                            >
                                {/* Timeline dot */}
                                <div className="absolute -left-3 top-8 w-6 h-6 bg-purple-500 rounded-full border-4 border-[#030014] group-hover:scale-125 transition-transform duration-300" />

                                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                                    <div>
                                        <h3 className="text-2xl font-semibold text-white">{exp.role}</h3>
                                        <p className="text-lg text-purple-400">{exp.company}</p>
                                    </div>
                                    <span className="text-gray-400 text-sm md:text-base mt-2 md:mt-0">{exp.duration}</span>
                                </div>

                                <p className="text-gray-300 mb-4">{exp.description}</p>

                                <div className="flex flex-wrap gap-2">
                                    {exp.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 text-xs font-medium text-white bg-purple-500/20 rounded-full border border-purple-500/50"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
