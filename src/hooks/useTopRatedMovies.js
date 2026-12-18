import {useQuery} from '@tanstack/react-query';
import {fetchTopRatedMovies} from '../api/moviesApi';

export const useTopRatedMovies = () => {
  return useQuery({
    queryKey: ['top-rated-movies'],
    queryFn: () => fetchTopRatedMovies(),
  });
};