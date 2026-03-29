import { achievements } from "../assets/data";
import AchievementsList from "./AchievementsList";

const Achievements = () => {
  return (
    <div className="w-full max-w-5xl min-h-fit p-8 bg-transparent" id="achievements">
      <div className="grid grid-cols-1 gap-16 w-full">
        {achievements.map((achievements, index) => (
          <AchievementsList
            key={index}
            num={index + 1}
            name={achievements.name}
            desc={achievements.desc}
            photos={achievements.photos}
            years={achievements.years}
          />
        ))}
      </div>
    </div>
  );
};

export default Achievements;
