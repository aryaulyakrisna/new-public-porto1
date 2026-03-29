import { useNavigate, useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";
import NavButton from "../components/NavButton";
import { useEffect } from "react";
import ProjectContainer, {
  type ProjectContainerProps,
} from "../components/ProjectContainer";
import { projects } from "../assets/data";

const Project = () => {
  const { projectID } = useParams();
  const navigate = useNavigate();
  const project = projects.find((project) => project.id === projectID);

  useEffect(() => {
    if (!projectID || !project) navigate("/#projects");
  }, [project, projectID, navigate]);

  useEffect(() => {
    const element = document.querySelector("#project");

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <Header title="~Project~" />
      <main className="w-full min-h-screen flex flex-col gap-12 items-center bg-transparent">
        <ProjectContainer {...(project as ProjectContainerProps)} />
      </main>
      <NavButton isAtProjectPage={true} />
      <Footer />
    </>
  );
};

export default Project;
