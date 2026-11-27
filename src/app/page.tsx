import Image from "next/image";

const Home = () => {
  return (
    <main className="flex-1 flex flex-col justify-center gap-8">
      <h1>영화 검색</h1>

      <form>
        <label htmlFor="검색" className="mr-2">
          <input type="text" className="border-4" />
        </label>
        <button>검색</button>
      </form>

      <section className="flex flex-col gap-4">
        <h2>검색 결과</h2>

        <ul className="flex flex-row wrap">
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
