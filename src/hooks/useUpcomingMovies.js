import {useQuery} from '@tanstack/react-query';
import {fetchUpcomingMovies} from '../api/moviesApi';

export const useUpcomingMovies = () => {
  return useQuery({
    queryKey: ['upcoming-movies'],
    queryFn: () => fetchUpcomingMovies(),
  });
};