import Card from "./Card";
import { projects } from "../assets/data";

const Projects = () => {
  
  return (
    <>
      <div
        className="w-full max-w-5xl min-h-fit p-8  bg-transparent"
        id="projects"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              id={project.id}
              tags={project.tags}
              key={project.id}
              title={project.title}
              img={project.assets[0]}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Projects;
