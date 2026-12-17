import { Movie } from "@/type";

export async function fetchNowPlayingMovies(): Promise<Movie[]> {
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

export async function getSearchMovies(query: string): Promise<Movie[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const encoded = encodeURIComponent(trimmed);
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${encoded}&include_adult=false&language=ko-KR&page=1`,
    {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_ACCESS_TOKEN}`,
        Accept: "application/json",
      },
    },
  );

  if (!res.ok) {
    throw new Error(`HTTP Error: ${res.status}`);
  }

  const data = await res.json();

  return data.results;
}
