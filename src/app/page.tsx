import Image from "next/image";

const Home = () => {
  return (
    <main>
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
    </main>
  );
};

export default Home;
