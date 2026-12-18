import {useQuery} from '@tanstack/react-query';
import {fetchPopularMovies} from '../api/moviesApi';

export const usePopularMovies = () => {
  return useQuery({
    queryKey: ['popular-movies'],
    queryFn: () => fetchPopularMovies(),
  });
};