const BASE_URL = 'https://flickledger.com/api';

export const fetchMovies = async endpoint => {
  const response = await fetch(`${BASE_URL}/lists/${endpoint}.json`);

  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.status}`);
  }

  return response.json();
};

export const fetchMovieDetails = async movieId => {
  const response = await fetch(`${BASE_URL}/v1/title/movie/${movieId}.json`);

  if (!response.ok) {
    throw new Error(`Failed to fetch movie details: ${response.status}`);
  }

  return response.json();
};

export const fetchTrendingMovies = () => {
  return fetchMovies('trending-movies');
};

export const fetchPopularMovies = () => {
  return fetchMovies('popular-movies');
};

export const fetchNowPlayingMovies = () => {
  return fetchMovies('now-playing-movies');
};

export const fetchUpcomingMovies = () => {
  return fetchMovies('upcoming-movies');
};

export const fetchTopRatedMovies = () => {
  return fetchMovies('top-rated-movies');
};
