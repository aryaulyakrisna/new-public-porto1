import ExperiencesList from "./ExperiencesList";
import { experiences } from "../assets/data";

const Experiences = () => {
  return (
    <div className="w-full max-w-5xl min-h-fit p-8 bg-transparent" id="experiences">
      <div className="grid grid-cols-1 gap-16 w-full">
        {experiences.map((experiences, index) => (
          <ExperiencesList
            key={index}
            num={index + 1}
            name={experiences.name}
            institution={experiences.institution}
            desc={experiences.desc}
            photos={experiences.photos}
            years={experiences.years}
          />
        ))}
      </div>
    </div>
  );
};

export default Experiences;
