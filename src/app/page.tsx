import MovieSearchBar from "@/components/MovieSearchBar";
import { fetchNowPlayingMovies } from "@/lib/tmdb";
import Image from "next/image";

const Home = async () => {
  const movies = await fetchNowPlayingMovies();

  return (
    <main className="flex-1 flex flex-col justify-center gap-8">
      <h1>영화 검색</h1>

      <button type="button">영화 목록 api 테스트</button>
      <MovieSearchBar />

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
