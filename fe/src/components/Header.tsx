import { useState, useEffect } from "react";

const Header = ({ title }: { title: string }) => {
  const [isLoad, setIsLoad] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoad(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <header
      className={`w-full p-4 pointer-events-none fixed flex justify-center items-center  top-0 left-0 bg-[var(--primary)] text-[var(--base-black)] shadow-lg z-[1000] transition-all duration-750 ${
        !isLoad ? "h-full" : "max-sm:h-24 h-20"
      }`}
    >
      <p
        className={`leading-none w-fit mx-auto text-center pointer-events-auto font-bbh text-5xl max-md:text-2xl max-lg:text-4xl p-header transition-all duration-500`}
      >
        {title}
      </p>
    </header>
  );
};

export default Header;
