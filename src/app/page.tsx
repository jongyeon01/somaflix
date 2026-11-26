import Image from "next/image";

const Home = () => {
  return (
    <main>
      <header>Hello World!</header>

      <section>
        <input type="text" />
        <button>Button</button>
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

      <footer>Hello World!</footer>
    </main>
  );
};

export default Home;
