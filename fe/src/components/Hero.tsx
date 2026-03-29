import Button from "./Button";

const Hero = () => {
  return (
    <div
      className="w-full max-w-5xl min-h-screen flex flex-col justify-center p-8 bg-transparent "
      id="hero"
    >
      <div className="font-bbh text-[#D9D9D9] text-5xl w-full max-w-md mb-8 max-md:text-3xl max-lg:text-4xl max-sm:text-xl text-shadow-lg/40 reveal-left">
        Bringing new Endless Ideas
      </div>
      <div className="w-full flex flex-col items-end gap-8 reveal-right">
        <div className="w-full max-w-md text-[#D9D9D9 text-shadow-lg/40 text-[var(--base)]">
          Right mind, right skills, ready to turn ideas into reality. Currently
          studying at Gunadarma University.
        </div>
        <div className="w-full max-w-md">
          <Button
            children={
              <span className="text-lg font-semibold">Let's connect</span>
            }
            href="https://www.linkedin.com/in/aryaulyakrisna/"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
