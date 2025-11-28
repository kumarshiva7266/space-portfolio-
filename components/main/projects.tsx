import { ProjectCard } from "@/components/sub/project-card";
import Link from "next/link";
import { PROJECTS } from "@/constants";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="flex flex-col items-center justify-center py-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
        My Projects
      </h1>
      <div className="h-full w-full flex flex-col md:flex-row gap-10 px-10">
        {PROJECTS.map((project) => (
          <div className="flex-1 h-full" key={project.title}>
            <ProjectCard
              src={project.image}
              title={project.title}
              description={project.description}
              link={project.link}
              githubLink={project.githubLink}
              techStack={project.techStack}
            />
          </div>
        ))}
      </div>

      <div className="w-full flex items-center justify-center mt-10">
        <Link
          href="/projects"
          className="cursor-pointer button-primary text-center text-white py-2 px-4 rounded-lg max-w-[200px]"
        >
          View All Projects
        </Link>
      </div>

      <div className="w-full flex flex-col items-center justify-center mt-20 gap-5 px-10">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-white mb-2">
            Interested in working together?
          </h2>
          <p className="text-gray-300">
            I&apos;m always open to discussing new projects, creative ideas or
            opportunities to be part of your visions.
          </p>
        </div>
        <div className="flex gap-5">

          <Link
            href="#contact"
            className="cursor-pointer button-primary text-center text-white py-2 px-4 rounded-lg max-w-[200px]"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
};
