const BASE_URL = 'https://flickledger.com/api';

export const fetchMovies = async endpoint => {
  const response = await fetch(`${BASE_URL}/lists/${endpoint}.json`);

  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.status}`);
  }

  return response.json();
};

export const fetchMovieDetails = async movieId => {
  const endpoint = String(movieId).startsWith('tt')
    ? `${BASE_URL}/v1/imdb/${movieId}.json`
    : `${BASE_URL}/v1/title/movie/${movieId}.json`;

  const response = await fetch(endpoint);

  if (!response.ok) {
    throw new Error(`Failed to fetch movie details: ${response.status}`);
  }

  return response.json();
};

export const fetchMovieDetailsByImdbId = async imdbId => {
  const response = await fetch(`${BASE_URL}/v1/imdb/${imdbId}.json`);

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

// Search titles using IMDb's suggestion endpoint

export const searchMovies = async query => {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  const encodedQuery = encodeURIComponent(trimmedQuery);

  const response = await fetch(
    `https://v3.sg.media-imdb.com/suggestion/x/${encodedQuery}.json`,
  );

  if (!response.ok) {
    throw new Error(`IMDb search failed: ${response.status}`);
  }

  const data = await response.json();

  const suggestions = (data.d ?? []).filter(item => item.id?.startsWith('tt'));

  const movies = await Promise.all(
    suggestions.map(async item => {
      try {
        // Resolve IMDb ID through FlickLedger
        const details = await fetchMovieDetailsByImdbId(item.id);

        if (details.media_type !== 'movie') {
          return null;
        }

        return {
          ...details,
          id: details.id,
          imdb_id: details.imdb_id,
          imdb_rating: details.ratings?.imdb ?? null,
          poster_url: details.poster_url ?? item.i?.imageUrl ?? null,
        };
      } catch (error) {
        console.log('FlickLedger lookup failed:', item.id, error.message);

        return null;
      }
    }),
  );

  // Remove results that FlickLedger couldn't resolve
  return movies.filter(movie => movie !== null);
};
