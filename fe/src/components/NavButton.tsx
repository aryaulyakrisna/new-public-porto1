import { useState } from "react";
import { IoReorderThree } from "react-icons/io5";
import { Link } from "react-router-dom";

interface NavButtonProps {
  isAtProjectPage?: boolean;
}

const NavButton = ({ isAtProjectPage = false }: NavButtonProps) => {
  const [isClick, setIsClick] = useState(false);

  const onClick = () => {
    setIsClick(!isClick);
  };

  return (
    <>
      <div
        className={`fixed bottom-0 right-0 w-full h-full pointer-events-none bg-gradient-to-tl from-[var(--primary)]/95 z-[900] ${
          !isClick && "opacity-0"
        } duration-750 transition-all`}
      ></div>
      <div className="fixed bottom-16 right-8 flex flex-col items-end gap-8 z-[901] pointer-events-none ">
        {!isAtProjectPage ? (
          <ul
            className={`flex flex-col gap-6 items-end font-bbh text-2xl text-[var(--base-black)] pointer-events-none max-md:text-xl max-sm:text-sm`}
          >
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all  ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <a href="#hero">Home</a>
            </li>
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all  ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <a href="#projects">Projects</a>
            </li>
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all  ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <a href="#experiences">Experiences</a>
            </li>
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all  ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <a href="#achievements">Achievements</a>
            </li>
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <a href="#contact-me">Contact Me</a>
            </li>
          </ul>
        ) : (
          <ul
            className={`flex flex-col gap-6 items-end font-bbh text-2xl text-[var(--base-black)] pointer-events-none max-md:text-xl max-sm:text-sm`}
          >
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all  ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <Link to="/#hero">Home</Link>
            </li>
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all  ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <Link to="/#projects">Projects</Link>
            </li>
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all  ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <Link to="/#experiences">Experiences</Link>
            </li>
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all  ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <Link to="/#achievements">Achievements</Link>
            </li>
            <li
              className={`pointer-events-auto text-shadow-lg hover:scale-110 hover:text-[var(--base)] backdrop-blur-sm p-2 rounded-l-lg hover:-translate-x-[5%] active:scale-95 duration-500 transition-all ${
                !isClick && "translate-x-[200%]"
              }`}
            >
              <Link to="/#contact-me">Contact Me</Link>
            </li>
          </ul>
        )}
        <button
          onClick={onClick}
          className={
            "w-16 h-16 pointer-events-auto flex justify-center items-center bg-[var(--primary)] text-3xl rounded-full shadow-20px_var(--prima75)]/50 hover:scale-110 hover:shadow-[var(--primary)] active:scale-95 duration-500 transition-all text-[var(--base-black)]"
          }
        >
          <IoReorderThree />
        </button>
      </div>
    </>
  );
};

export default NavButton;
