import Image from "next/image";
import Link from "next/link";

const Home = () => {
  return (
    <main>
      <header>
        <h1>SomaFlix</h1>
        <Link href="/bookmark">bookmark</Link>
      </header>

      <section>
        <input type="text" />
        <button>검색</button>
      </section>

      <section>
        <ul>
          <li>
            <article>
              <Image src="/mock-image.jpeg" alt="a" width={300} height={400} />
              <h3>test</h3>
              <p>test</p>
              <time>2026.11.25</time>
            </article>
          </li>
        </ul>
      </section>

      <footer>
        <p>Ⓒ SomaFlix</p>
      </footer>
    </main>
  );
};

export default Home;
