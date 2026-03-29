import { useState } from "react";

export interface Photo {
  title: string;
  path: string;
}

const BigPhoto = ({ title, path }: Photo) => {
  const [isCLicked, setIsClicked] = useState(false);

  return (
    <>
      <div
        onClick={() => setIsClicked(!isCLicked)}
        className={`max-w-[228px] h-[128px] bg-gradient-to-br from-[var(--base)] to-[var(--base-black)] rounded-lg border-2 border-[var(--primary)] overflow-hidden transition-shadow duration-500 shadow-[0_0_20px_var(--primary)]/50 hover:shadow-[0_0_30px_var(--primary)]/75 cursor-pointer flex justify-center items-center reveal-left`}
        title={title}
      >
        <img
          src={`/${path}`}
          alt={title}
          className="object-contain object-top w-xs h-full pointer-events-none"
        />
      </div>

      <div
        onClick={() => setIsClicked(!isCLicked)}
        className={`fixed top-0 left-0 w-full p-8 h-screen flex justify-center items-center z-[1001] duration-500 transition-all cursor-pointer ${
          !isCLicked ? "pointer-events-none" : "bg-[var(--base-black)]/75"
        }`}
      >
        <div
          onClick={() => setIsClicked(!isCLicked)}
          className={`bg-gradient-to-br from-[var(--base)] to-[var(--base-black)] rounded-lg border-2 border-[var(--primary)] cursor-pointer overflow-hidden shadow-[0_0_20px_var(--primary)]/50 hover:shadow-[0_0_30px_var(--primary)]/75 flex justify-center items-center transition-all duration-500 ${
            !isCLicked && "translate-x-[50%] translate-y-[50%] opacity-0"
          }`}
          title={title}
        >
          <img
            src={`/${path}`}
            alt={title}
            className="max-h-[80vh] max-w-[80vw] w-full h-full object-scale-down pointer-events-none"
          />
        </div>
      </div>
    </>
  );
};

export default BigPhoto;
