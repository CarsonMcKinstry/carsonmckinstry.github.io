type NavHeaderProps = {};

export const NavHeader = ({}: NavHeaderProps) => {
  return (
    <header className="contain p-6 flex justify-between">
      <div></div>
      <nav className="flex gap-2">
        <a href="/">Home</a>
        <a href="/#projects">Projects</a>
        <a href="/resume">Resume</a>
      </nav>
    </header>
  );
};
