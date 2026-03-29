import TechCard from "./TechCard";
import { techs } from "../assets/data";

const TechContainer = () => {
  const includedTech = ["React", "Vite", "NextJs", "NodeJs", "Express", "TypeScript", "JavaScript", "TailwindCSS", "Docker", "MongoDB", "PostgreSQL", "Prisma", "Git", "Flutter", "FastAPI", "Dart", "MySQL", "Python", "ESP", "Arduino"];

  return (
    <div className="w-full max-w-4xl h-fit flex flex-col justify-center items-center p-8">
      <div className="w-full flex gap-4 flex-wrap justify-center">
        {techs.filter(tech => includedTech.includes(tech.name)).map((tech, index) => (
          <TechCard key={index} title={tech.name}>{tech.icon}</TechCard>
        ))}
      </div>
    </div>
  );
}

export default TechContainer
