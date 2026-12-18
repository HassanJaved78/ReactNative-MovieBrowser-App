import { useQuery } from "@tanstack/react-query"
import { fetchTrendingMovies } from "../api/moviesApi"

export const useTrendingMovies = () => {
    return useQuery({
        queryKey: ['trending-movies'],
        queryFn: () => fetchTrendingMovies(),
    })
}