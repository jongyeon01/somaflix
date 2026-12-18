"use client";

import { getSearchMovies } from "@/lib/tmdb";
import { Movie } from "@/type";
import { useState } from "react";

const MovieSearchBar = () => {
  const [keyword, setKeyword] = useState("");
  const [movies, setMovies] = useState<Movie[]>([]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmed = keyword.trim();

    if (!trimmed) return;

    try {
      const result = await getSearchMovies(trimmed);
      setMovies(result);
    } catch (error) {
      console.error(error);
    }
  }

  console.log(movies);

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="검색" className="mr-2">
          <input type="text" className="border-4" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
        </label>
        <button type="submit">검색</button>
      </form>
      <ul>
        {movies.map((movie) => (
          <li key={movie.id}>{movie.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default MovieSearchBar;
