import { FaArrowRight } from "react-icons/fa";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
}

const Button = ({ children, onClick, href }: ButtonProps) => {
  return (
    <a
      href={href}
      target={href && "_blank"}
      onClick={onClick}
      className="
        group w-fit relative flex items-center overflow-hidden
        rounded-full bg-[var(--primary)]
        font-gantari-semibold font-semibold text-[var(--base-black)]
        transition-all duration-500
        shadow-[0_0_20px_var(--primary)]/50 hover:shadow-[0_0_30px_var(--primary)]/75 active:scale-95
      "
    >
      <div
        className="
          absolute left-0 flex items-center justify-center
          w-14 h-14 rounded-full bg-[var(--base-black)] text-[var(--base)] border-2 border-[var(--primary)]
          transform -translate-x-full opacity-0
          transition-all duration-500 ease-out
          group-hover:translate-x-0 group-hover:opacity-100
        "
      >
        <FaArrowRight />
      </div>

      <span
        className="
          relative px-8 transition-all duration-500 p text-left text-ellipsis text-nowrap
          group-hover:translate-x-14
        "
      >
        {children}
      </span>

      <div
        className="
          flex items-center justify-center
          w-14 h-14 rounded-full bg-[var(--base)] text-[var(--base-black)] border-2 border-[var(--primary)]
          transition-all duration-500 ease-out
          group-hover:translate-x-full group-hover:opacity-0
        "
      >
        <FaArrowRight />
      </div>
    </a>
  );
};

export default Button;
