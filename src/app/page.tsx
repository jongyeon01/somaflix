import Image from "next/image";

const Home = () => {
  return (
    <main>
      <h1>영화 검색</h1>

      <form>
        <label htmlFor="검색">
          <input type="text" />
        </label>
        <button>검색</button>
      </form>

      <section>
        <h2>검색 결과</h2>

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
