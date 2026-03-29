import type React from "react";

type TechCardProps = {
  size?: "lg" | "sm";
  title: string;
  children: React.ReactNode;
};

const TechCard = ({ size, children, title }: TechCardProps) => {
  return (
    <div
      title={title}
      className={`${
        size && size == "sm"
          ? "w-16 h-16 max-sm:w-12 max-sm:h-12 text-2xl"
          : "w-20 h-20 max-sm:w-16 max-sm:h-16 text-4xl reveal-scale-bottom"
      }  flex justify-center items-center bg-gradient-to-br from-[var(--base)] to-[var(--base-black)] rounded-lg border-2 border-[var(--primary)] transition-shadow duration-500 shadow-[0_0_20px_var(--primary)]/50 hover:shadow-[0_0_30px_var(--primary)]/75 cursor-pointer text-[var(--base-black)]`}
    >
      {children}
    </div>
  );
};

export default TechCard;
