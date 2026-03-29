const Footer = () => {
  return (
    <footer className="w-full bg-[var(--base-black)] px-8 py-12 text-[var(--base)] relative">
      <div className="w-full absolute top-0 left-0">
        <div className="w-full max-w-md h-1 bg-[var(--primary)] mx-auto"></div>
      </div>

      <div className="flex gap-x-8 gap-y-4 justify-between flex-wrap max-sm:flex-col-reverse">
        <div className="flex gap-x-8 flex-wrap max-sm:flex-col gap-y-4">
          <a target="_blank" href="/resume.pdf">
            Resume
          </a>
          <a target="_blank" href="https://www.linkedin.com/in/aryaulyakrisna/">
            Linkedin
          </a>
          {/* https://github.com/aryaulyakrisna */}
          <a target="_blank" href="https://github.com/aryaulyakrisna/">
            Github
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=aryaulyakrisna@gmail.com&su=Halo&body=Hai..."
          >
            Email
          </a>
        </div>
        <div>Based in Indonesia</div>
      </div>
    </footer>
  );
};

export default Footer;
