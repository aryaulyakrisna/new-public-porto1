import type { Photo } from "./SmallPhoto";
import SmallPhoto from "./SmallPhoto";

interface PhotosStackProps {
  photos: Photo[];
  isRight?: boolean;
}

const PhotosStack = ({ photos, isRight = false }: PhotosStackProps) => {
  if (photos.length === 0) return;

  return (
    <>
      <div className={`flex gap-4 flex-wrap ${isRight && "justify-end"}`}>
        {photos.map((photo, index) => (
          <SmallPhoto title={photo.title} path={photo.path} key={index} />
        ))}
      </div>

    </>
  );
};

export default PhotosStack;
