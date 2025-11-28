import { ProjectCard } from "@/components/sub/project-card";
import { PROJECTS_BY_CATEGORY } from "@/constants";
import Link from "next/link";
import { RxChevronLeft } from "react-icons/rx";

export default function ProjectsPage() {
    return (
        <div className="relative flex flex-col items-center justify-center py-20 h-full w-full">
            <Link
                href="/"
                className="absolute top-24 left-10 z-[30] flex items-center justify-center p-2 rounded-full bg-[#2A0E61] text-white hover:bg-purple-500 transition-colors duration-300"
            >
                <RxChevronLeft size={30} />
            </Link>
            <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
                All Projects
            </h1>

            <div className="flex flex-col gap-20 w-full px-16 max-w-[1600px] z-[20]">
                {PROJECTS_BY_CATEGORY.map((category) => (
                    <div key={category.category} className="flex flex-col gap-10">
                        <h2 className="text-3xl font-semibold text-white border-b border-purple-500 pb-4 w-fit">
                            {category.category}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                            {category.data.map((project) => (
                                <ProjectCard
                                    key={project.title}
                                    src={project.image}
                                    title={project.title}
                                    description={project.description}
                                    link={project.link}
                                    githubLink={project.githubLink}
                                    techStack={project.techStack}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
