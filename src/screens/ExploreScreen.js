import { Text, ScrollView, View, ActivityIndicator, StyleSheet, RefreshControl } from "react-native";

import { useTrendingMovies } from "../hooks/useTrendingMovies"
import { usePopularMovies } from "../hooks/usePopularMovies";
import { useNowPlayingMovies } from "../hooks/useNowPlayingMovies";
import { useUpcomingMovies } from "../hooks/useUpcomingMovies";
import { useTopRatedMovies } from "../hooks/useTopRatedMovies";


import MoviesSection from "../components/MoviesSection"
import { s, vs } from "react-native-size-matters";

const ExploreScreen = () => {

    const {
        data: trendingMovies,
        isLoading: trendingLoading,
        isError: trendingError,
        refetch: refreshTrending,
        isFetching: trendingFetching
    } = useTrendingMovies();

    const {
        data: popularMovies,
        isLoading: popularLoading,
        isError: popularError,
        refetch: refreshPopular,
        isFetching: popularFetching
    } = usePopularMovies();

    const {
        data: nowPlayingMovies,
        isLoading: nowPlayingLoading,
        isError: nowPlayingError,
        refetch: refreshNowPlaying,
        isFetching: nowPlayingFetching
    } = useNowPlayingMovies();

    const {
        data: upcomingMovies,
        isLoading: upcomingLoading,
        isError: upcomingError,
        refetch: refreshUpcoming,
        isFetching: upcomingFetching
    } = useUpcomingMovies();

    const {
        data: topRatedMovies,
        isLoading: topRatedLoading,
        isError: topRatedError,
        refetch: refreshTopRated,
        isFetching: topRatedFetching
    } = useTopRatedMovies();

     const isFetching =
        trendingFetching ||
        popularFetching ||
        nowPlayingFetching ||
        upcomingFetching ||
        topRatedFetching;

    const refreshAll = () => {
        refreshTrending();
        refreshPopular();
        refreshNowPlaying();
        refreshUpcoming();
        refreshTopRated();
    };

    return (
        <ScrollView 
            style={styles.container}
            // contentContainerStyle={{ paddingBottom: vs(20) }}
            refreshControl={
                <RefreshControl refreshing={isFetching}
                    onRefresh={refreshAll} />
            }
        >
            {/* <Text>Explore</Text> */}
            <MoviesSection
                title="Trending Movies"
                movies={trendingMovies ?? []}
                isLoading={trendingLoading}
            />

            <MoviesSection
                title="Popular Movies"
                movies={popularMovies ?? []}
                isLoading={popularLoading}
            />

            <MoviesSection
                title="Now Playing"
                movies={nowPlayingMovies ?? []}
                isLoading={nowPlayingLoading}
            />

            <MoviesSection
                title="Upcoming Movies"
                movies={upcomingMovies ?? []}
                isLoading={upcomingLoading}
            />

            <MoviesSection
                title="Top Rated Movies"
                movies={topRatedMovies ?? []}
                isLoading={topRatedLoading}
            />
        </ScrollView>
    )
}

export default ExploreScreen;


const styles = StyleSheet.create({
    container: {
        // backgroundColor: "aqua",
        paddingHorizontal: s(8),
        marginVertical: vs(16),
    },

    loadingView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
})