import { techs } from "../assets/data";
import { FaLink } from "react-icons/fa";
import TechCard from "./TechCard";
import BigPhoto from "./BigPhoto";

interface ProjectSolution {
  implementation: string[];
  technologies: string[];
}

export interface ProjectContainerProps {
  id?: string;
  title: string;
  objective: string;
  solution: ProjectSolution;
  result: string;
  links: { href: string; name: string }[];
  assets: string[];
}

const ProjectContainer = ({
  title,
  objective,
  solution,
  result,
  links,
  assets,
}: ProjectContainerProps) => {
  return (
    <div
      className="w-full max-w-5xl min-h-screen flex flex-col justify-center p-8 pt-40 pb-32 bg-transparent text-[var(--base)] text-shadow-lg/40"
      id="project"
    >
      <h1 className="text-4xl max-md:text-2xl max-sm:text-xl max-lg:text-3xl font-bbh mb-16 reveal-left">
        {title}
      </h1>
      <h2 className="text-2xl max-sm:text-lg font-bbh mb-4 reveal-left">
        Objective
      </h2>
      <p className="text-justify mb-16 reveal-left">{objective}</p>
      <h2 className="text-2xl max-sm:text-lg font-bbh mb-4 reveal-left">
        Solution
      </h2>
      <ul className="gap-2 list-disc mb-12 flex flex-col pl-4 reveal-left">
        {solution.implementation.map((imp, index) => (
          <li key={index} className="reveal-left">
            {imp}
          </li>
        ))}
      </ul>
      <div className="w-full py-4 flex gap-4 max-sm:gap-2 flex-wrap mb-16">
        {solution.technologies.map((tech, index) => (
          <TechCard key={index} title={tech} size="sm">
            {
              techs.find((t) => t.name.toLowerCase() === tech.toLowerCase())
                ?.icon
            }
          </TechCard>
        ))}
      </div>
      <h2 className="text-2xl max-sm:text-lg font-bbh mb-4 reveal-left">
        Result
      </h2>
      <p className="text-justify mb-8 reveal-left">{result}</p>
      <div className="w-full flex gap-4 flex-wrap mb-12">
        {links.map((link, index) => (
          <a
            href={link.href}
            key={index + 1}
            className="flex gap-2 items-center text-[var(--primary)] hover:scale-[97.5%] active:scale-95 transition-all duration-500 reveal-left"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLink className="text-[var(--base)]" /> <span>{link.name}</span>
          </a>
        ))}
      </div>
      <div className="w-full flex gap-4 flex-wrap">
        {assets.map((asset, index) => (
          <BigPhoto key={index} title={title} path={asset} />
        ))}
      </div>
    </div>
  );
};

export default ProjectContainer;
