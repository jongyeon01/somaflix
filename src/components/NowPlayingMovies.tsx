import { fetchNowPlayingMovies } from "@/lib/tmdb";
import Image from "next/image";

const NowPlayingMovies = async () => {
  const movies = await fetchNowPlayingMovies();
  return (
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
  );
};

export default NowPlayingMovies;
