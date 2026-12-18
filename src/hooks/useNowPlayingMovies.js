import {useQuery} from '@tanstack/react-query';
import {fetchNowPlayingMovies} from '../api/moviesApi';

export const useNowPlayingMovies = () => {
  return useQuery({
    queryKey: ['now-playing-movies'],
    queryFn: () => fetchNowPlayingMovies(),
  });
};