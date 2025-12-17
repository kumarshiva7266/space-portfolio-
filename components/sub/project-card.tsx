'use client';

import Image from "next/image";
import Link from "next/link";
import { RxGithubLogo, RxExternalLink } from "react-icons/rx";
import { useState, useRef, useEffect } from "react";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
  githubLink: string;
  techStack: readonly string[];
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
  githubLink,
  techStack,
}: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glowIntensity, setGlowIntensity] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardCenterY = rect.top + rect.height / 2;

      // Calculate distance from cursor to card center
      const distanceX = e.clientX - cardCenterX;
      const distanceY = e.clientY - cardCenterY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

      // Maximum distance to consider (in pixels)
      const maxDistance = 400;

      // Calculate intensity (1 when close, 0 when far)
      const intensity = Math.max(0, 1 - distance / maxDistance);

      setGlowIntensity(intensity);

      // Store mouse position relative to card
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative overflow-hidden rounded-lg shadow-lg border flex flex-col h-full w-full bg-[#0300145e] transition-all duration-300"
      style={{
        borderColor: `rgba(168, 85, 247, ${0.3 + glowIntensity * 0.7})`,
        boxShadow: `0 0 ${20 + glowIntensity * 30}px rgba(168, 85, 247, ${glowIntensity * 0.6})`,
      }}
    >
      {/* Gradient glow overlay */}
      <div
        className="absolute inset-0 opacity-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: glowIntensity * 0.4,
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(168, 85, 247, 0.3), transparent 40%)`,
        }}
      />

      <Image
        src={src}
        alt={title}
        width={500}
        height={500}
        className="w-full h-60 object-cover"
      />

      <div className="relative p-4 flex flex-col flex-grow">
        <h1 className="text-2xl font-semibold text-white">{title}</h1>
        <p className="mt-2 text-gray-300 line-clamp-2">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-medium text-white bg-purple-500/20 rounded-full border border-purple-500/50 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {(link !== "#" || githubLink !== "#") && (
          <div className="mt-auto pt-4 flex gap-4">
            {githubLink !== "#" && (
              <Link
                href={githubLink}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2A0E61] text-white hover:bg-purple-600 transition-colors duration-300"
              >
                <RxGithubLogo size={20} />
                <span>Code</span>
              </Link>
            )}
            {link !== "#" && (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
              >
                <RxExternalLink size={20} />
                <span>Live Link</span>
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
