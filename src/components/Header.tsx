import Link from "next/link";

const Header = () => {
  return (
    <header className="flex flex-row">
      <h1>SomaFlix</h1>
      <nav>
        <Link href="/bookmark">bookmark</Link>
      </nav>
    </header>
  );
};

export default Header;
