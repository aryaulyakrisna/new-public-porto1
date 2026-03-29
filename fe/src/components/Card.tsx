import { GoGlobe, GoDeviceDesktop, GoDeviceMobile } from "react-icons/go";
import { FaRobot, FaDatabase, FaMicrochip } from "react-icons/fa6";
import { AiFillApi } from "react-icons/ai";
import { BsClipboardData } from "react-icons/bs";
import { Link } from "react-router-dom";

interface CardProps {
  id?: string;
  tags: string[];
  title: string;
  img: string;
}

const Card = ({ id, tags, title, img }: CardProps) => {
  return (
    <Link
      to={`/project/${id}`}
      className="p-4 border-2 h-fit border-[var(--primary)] transition-all duration-500 shadow-[0_0_20px_var(--primary)]/50 hover:shadow-[0_0_30px_var(--primary)]/75 active:scale-95 rounded-2xl cursor-pointer reveal-scale-bottom"
      title={title}
    >
      <div className="w-full h-[400px] max-sm:h-[300px] relative rounded-2xl overflow-hidden">
        <div className="absolute top-4 left-4 flex gap-4 z-11">
          {tags.map((tag, index) => {
            if (tag == "web")
              return (
                <div
                  key={index + 1}
                  className="w-10 h-10 flex justify-center items-center bg-[var(--base-black)] rounded-full text-[var(--base)]"
                  title="web"
                >
                  <GoGlobe />
                </div>
              );
            if (tag == "api")
              return (
                <div
                  key={index + 1}
                  className="w-10 h-10 flex justify-center items-center bg-[var(--base-black)] rounded-full text-[var(--base)]"
                  title="api"
                >
                  <AiFillApi />
                </div>
              );
            if (tag == "iot")
              return (
                <div
                  key={index + 1}
                  className="w-10 h-10 flex justify-center items-center bg-[var(--base-black)] rounded-full text-[var(--base)]"
                  title="iot"
                >
                  <FaMicrochip />
                </div>
              );
            if (tag == "desktop")
              return (
                <div
                  key={index + 1}
                  className="w-10 h-10 flex justify-center items-center bg-[var(--base-black)] rounded-full text-[var(--base)]"
                  title="desktop"
                >
                  <GoDeviceDesktop />
                </div>
              );
            if (tag == "database")
              return (
                <div
                  key={index + 1}
                  className="w-10 h-10 flex justify-center items-center bg-[var(--base-black)] rounded-full text-[var(--base)]"
                  title="database"
                >
                  <FaDatabase />
                </div>
              );
            if (tag == "mobile")
              return (
                <div
                  key={index + 1}
                  className="w-10 h-10 flex justify-center items-center bg-[var(--base-black)] rounded-full text-[var(--base)]"
                  title="mobile"
                >
                  <GoDeviceMobile />
                </div>
              );
            if (tag == "machine learning")
              return (
                <div
                  key={index + 1}
                  className="w-10 h-10 flex justify-center items-center bg-[var(--base-black)] rounded-full text-[var(--base)]"
                  title="machine learning"
                >
                  <FaRobot />
                </div>
              );
            if (tag == "analist")
              return (
                <div
                  key={index + 1}
                  className="w-10 h-10 flex justify-center items-center bg-[var(--base-black)] rounded-full text-[var(--base)]"
                  title="analist"
                >
                  <BsClipboardData />
                </div>
              );
          })}
        </div>
        <div className="absolute bottom-4 left-4 z-11">
          <h1 className="font-bbh text-[var(--base)] h-[100px] line-clamp-4 max-md:text-lg text-shadow-lg/40 text-2xl">
            {title}
          </h1>
        </div>

        <div className="w-full h-[400px] max-sm:h-[300px] relative">
          <div className="absolute top-0 left-0 w-full h-[400px] max-sm:h-[300px] bg-gradient-to-br from-[var(--base)] to-[var(--base-black)] z-9"></div>
          <div className="absolute top-0 left-0 w-full h-full z-10">
            <img
              src={img}
              alt={title}
              title={title}
              className="h-full w-full object-cover bg-gradient-to-tr from-[var(--base-black)] z-10"
            />
            <div className="absolute top-0 left-0 w-full h-[400px] max-sm:h-[300px] bg-gradient-to-t from-[var(--base-black)]/75 from-45% z-11"></div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Card;
