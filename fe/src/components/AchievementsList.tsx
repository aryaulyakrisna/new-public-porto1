import PhotosStack from "./PhotosStack";
import type { Photo } from "./SmallPhoto";

interface AchievementsListProps {
  num: number;
  name: string;
  years: string;
  desc: string[];
  photos: Photo[];
}

const AchievementsList = ({
  num,
  name,
  years,
  desc,
  photos,
}: AchievementsListProps) => {
  return (
    <div className="flex gap-8 justify-end">
      <div className="flex-1 max-w-lg text-shadow-lg/40">
        <h2 className="font-bbh text-2xl mb-4 max-sm:text-lg text-[var(--base)] text-right">
          {name}
        </h2>
        <p className="font-bbh mb-8 max-sm:text-sm text-[var(--base)] text-right">
          {years}
        </p>
        <p
          className={`text-[var(--base)] ${
            photos.length != 0 && "mb-8"
          } text-right`}
        >
          {desc}
        </p>
        <PhotosStack photos={photos} isRight={true} />
      </div>
      <div className="border-2 border-[var(--primary)] shadow-[0_0_20px_var(--primary)]/50 rounded-full w-12 h-12 max-sm:w-8 max-sm:h-8 overflow-hidden relative max-sm:hidden">
        <div className="w-12 h-12 max-sm:w-8 max-sm:h-8 bg-gradient-to-br from-[var(--base)] to-[var(--base-black)] flex justify-center items-center font-bbh text-[var(--base-black)]">
          {num}
        </div>
      </div>
    </div>
  );
};

export default AchievementsList;
