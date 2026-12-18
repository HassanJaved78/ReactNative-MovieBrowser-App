import { useQuery } from "@tanstack/react-query";
import { fetchMovieDetails } from "../api/moviesApi";

export const useMovieDetails = (movieId) => {
    return useQuery({
        queryKey: ['movie-details', movieId],
        queryFn: () => fetchMovieDetails(movieId),
        enabled: !!movieId,
    });
};