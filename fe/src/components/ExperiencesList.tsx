import PhotosStack from "./PhotosStack";
import type { Photo } from "./SmallPhoto";

interface ExperiencesListProps {
  num: number;
  name: string;
  institution: string;
  years: string;
  desc: string;
  photos: Photo[];
}

const ExperiencesList = ({
  num,
  name,
  institution,
  years,
  desc,
  photos,
}: ExperiencesListProps) => {
  return (
    <div className="flex gap-8">
      <div className="border-2 border-[var(--primary)] shadow-[0_0_20px_var(--primary)]/50 rounded-full w-12 h-12 max-sm:w-8 max-sm:h-8 overflow-hidden max-sm:hidden">
        <div className="w-12 h-12 max-sm:w-8 max-sm:h-8 bg-gradient-to-br from-[var(--base)] to-[var(--base-black)] flex justify-center items-center font-bbh text-[var(--base-black)]">
          {num}
        </div>
      </div>
      <div className="flex-1 max-w-lg text-shadow-lg/40">
        <h2 className="font-bbh text-2xl mb-4 max-sm:text-lg text-[var(--base)]">
          {name}
        </h2>
        <p className="font-bbh mb-4 max-sm:text-sm text-[var(--base)]">
          {institution}
        </p>
        <p className="font-bbh mb-8 max-sm:text-sm text-[var(--base)]">
          {years}
        </p>
        {/* <ul
          className={`text-[var(--base)] list-disc gap-2 flex flex-col pl-4 ${
            photos.length != 0 && "mb-8"
          }`}
        >
          {desc.map((d, index) => (
            <li key={index}>{d}</li>
          ))}
        </ul> */}

        <p className={`text-[var(--base)] ${photos.length != 0 && "mb-8"}`}>
          {desc}
        </p>
        <PhotosStack photos={photos} />
      </div>
    </div>
  );
};

export default ExperiencesList;
