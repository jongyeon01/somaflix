import Image from "next/image";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  overview: string;
  release_date: string;
};

const Home = async () => {
  async function fetchNowPlayingMovies(): Promise<Movie[]> {
    const res = await fetch("https://api.themoviedb.org/3/movie/now_playing?language=ko-KR&page=1", {
      headers: {
        Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
        Accept: "application/json",
      },
    });

    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }

    const data = await res.json();

    return data.results;
  }

  const movies = await fetchNowPlayingMovies();

  return (
    <main className="flex-1 flex flex-col justify-center gap-8">
      <h1>영화 검색</h1>

      <button type="button">영화 목록 api 테스트</button>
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
            {movies.map((movie) => {
              return (
                <article key={movie.id}>
                  <Image
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    width={300}
                    height={400}
                    className="w-80 h-auto"
                  />
                  <h3>{movie.title}</h3>
                  <p>{movie.overview}</p>
                  <time>{movie.release_date}</time>
                </article>
              );
            })}
          </li>
        </ul>
      </section>
    </main>
  );
};

export default Home;
