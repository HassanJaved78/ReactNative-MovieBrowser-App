import { useQuery } from '@tanstack/react-query';
import { searchMovies } from '../api/moviesApi';

export const useSearchMovies = query => {
  return useQuery({
    queryKey: ['search-movies', query.trim().toLowerCase()],
    queryFn: () => searchMovies(query),
    enabled: query.trim().length >= 2,
    staleTime: 1000 * 60 * 5,
  });
};
