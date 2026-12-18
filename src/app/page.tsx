import MovieSearchBar from "@/components/MovieSearchBar";
import NowPlayingMovies from "@/components/NowPlayingMovies";

const Home = async () => {
  return (
    <main className="flex-1 flex flex-col justify-center gap-8">
      <MovieSearchBar />
      <NowPlayingMovies />
    </main>
  );
};

export default Home;
