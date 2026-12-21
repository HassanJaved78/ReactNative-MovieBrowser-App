import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  Linking,
} from 'react-native';

import { s, vs } from 'react-native-size-matters';
import { useMovieDetails } from '../hooks/useMovieDetails';
import { useWishlist } from '../context/WishlistContext';

import { Heart } from 'lucide-react-native';

const MovieDetailsScreen = ({ route }) => {
  const { movieId } = route.params;

  const {
    data: movie,
    isLoading,
    isError,
    error,
    refetch,
  } = useMovieDetails(movieId);

  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } =
    useWishlist();

  // Loading state
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={'grey'} />
        <Text style={styles.loadingText}>Loading movie details...</Text>
      </View>
    );
  }

  // Error state
  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load movie details.</Text>

        <Pressable style={styles.retryButton} onPress={() => refetch()}>
          <Text style={styles.retryText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.center}>
        <Text>No movie details found.</Text>
      </View>
    );
  }

  const isSaved = movie ? isInWishlist(movie.id) : false;

  const ratings = [
    {
      name: 'IMDb',
      value: movie.ratings?.imdb,
      suffix: '/10',
    },
    {
      name: 'Rotten Tomatoes',
      value: movie.ratings?.rt,
    },
    {
      name: 'Metacritic',
      value: movie.ratings?.metacritic,
      suffix: '/100',
    },
    {
      name: 'TMDB',
      value: movie.ratings?.tmdb,
      suffix: '/10',
    },
  ].filter(item => item.value !== null && item.value !== undefined);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Movie Poster */}
      <View style={styles.posterContainer}>
        <Image
          source={{ uri: movie.poster_url }}
          style={styles.poster}
          resizeMode="contain"
        />
      </View>

      {/* Movie Title */}
      <Text style={styles.title}>{movie.title}</Text>

      {/* Basic Information */}
      <View style={styles.basicInfo}>
        <Text style={styles.infoText}>{movie.release_year}</Text>

        {movie.release_date && (
          <Text style={styles.infoText}>{movie.release_date}</Text>
        )}

        {movie.origin_countries?.length > 0 && (
          <Text style={styles.infoText}>
            {movie.origin_countries.join(', ')}
          </Text>
        )}
      </View>

      {/* Genres */}
      {movie.genres?.length > 0 && (
        <View style={styles.genreContainer}>
          {movie.genres.map((genre, index) => (
            <View key={`${genre}-${index}`} style={styles.genreBadge}>
              <Text style={styles.genreText}>{genre}</Text>
            </View>
          ))}
        </View>
      )}

      <Pressable
        onPress={() => {
          if (isSaved) {
            removeFromWishlist(movie.id);
          } else {
            addToWishlist(movie);
          }
        }}
        style={styles.wishlistButton}
      >
        <Text style={styles.wishlistButtonText}>
          {isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </Text>
        <Heart size={s(24)} color={'white'} fill={isSaved ? 'white' : 'none'} />
      </Pressable>

      {/* Ratings */}
      {ratings.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ratings</Text>

          <View style={styles.ratingsContainer}>
            {ratings.map(rating => (
              <View key={rating.name} style={styles.ratingCard}>
                <Text style={styles.ratingName}>{rating.name}</Text>

                <Text style={styles.ratingValue}>
                  {rating.value}
                  {rating.suffix || ''}
                </Text>

                {rating.name === 'IMDb' && movie.ratings?.imdbVotes && (
                  <Text style={styles.votes}>
                    {movie.ratings.imdbVotes} votes
                  </Text>
                )}
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Overview */}
      {movie.overview && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Overview</Text>

          <Text style={styles.overview}>{movie.overview}</Text>
        </View>
      )}

      {/* Awards */}
      {movie.awards && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Awards</Text>

          <Text style={styles.overview}>{movie.awards}</Text>
        </View>
      )}

      {/* Trailers */}
      {movie.trailers?.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trailers & Videos</Text>

          {movie.trailers.map((trailer, index) => (
            <Pressable
              key={trailer.key || index}
              style={styles.trailerItem}
              onPress={() => Linking.openURL(trailer.url)}
            >
              <View style={styles.playIcon}>
                <Text style={styles.playIconText}>▶</Text>
              </View>

              <Text style={styles.trailerName}>{trailer.name}</Text>
            </Pressable>
          ))}
        </View>
      )}

      {/* Watch Providers */}
      {movie.watch_providers?.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Where to Watch</Text>

          <View style={styles.providersContainer}>
            {movie.watch_providers.map((provider, index) => (
              <View key={`${provider}-${index}`} style={styles.providerBadge}>
                <Text style={styles.providerText}>{provider}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: s(15),
    paddingBottom: vs(35),
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: s(20),
    backgroundColor: '#FFFFFF',
  },
  loadingText: {
    color: '#333333',
    marginTop: s(12),
  },
  errorText: {
    color: '#d32f2f',
    fontSize: s(16),
    marginBottom: s(10),
  },
  retryButton: {
    backgroundColor: '#e50914',
    paddingHorizontal: s(22),
    paddingVertical: vs(10),
    borderRadius: s(8),
    marginTop: s(15),
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  posterContainer: {
    width: '100%',
    height: vs(380),
    backgroundColor: '#F2F2F2',
    borderRadius: s(12),
    overflow: 'hidden',
    marginBottom: vs(20),
  },
  poster: {
    width: '100%',
    height: '100%',
  },
  title: {
    color: '#222222',
    fontSize: s(26),
    fontWeight: 'bold',
    marginBottom: vs(10),
  },
  basicInfo: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: s(12),
    marginBottom: vs(15),
  },
  infoText: {
    color: '#777777',
    fontSize: s(13),
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: s(8),
    marginBottom: vs(10),
  },
  genreBadge: {
    backgroundColor: '#EEEEEE',
    paddingHorizontal: s(12),
    paddingVertical: vs(6),
    borderRadius: s(20),
  },
  genreText: {
    color: '#333333',
    fontSize: s(12),
  },
  section: {
    marginTop: vs(25),
  },
  sectionTitle: {
    color: '#222222',
    fontSize: s(20),
    fontWeight: 'bold',
    marginBottom: vs(12),
  },
  ratingsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: s(10),
  },
  ratingCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: s(10),
    padding: s(12),
    width: '47%',
  },
  ratingName: {
    color: '#777777',
    fontSize: s(12),
    marginBottom: vs(7),
  },
  ratingValue: {
    color: '#B8860B',
    fontSize: s(20),
    fontWeight: 'bold',
  },
  votes: {
    color: '#888888',
    fontSize: s(10),
    marginTop: vs(4),
  },
  overview: {
    color: '#555555',
    fontSize: s(14),
    lineHeight: vs(23),
  },
  trailerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: s(12),
    borderRadius: s(10),
    marginBottom: vs(9),
  },
  playIcon: {
    width: s(35),
    height: s(35),
    borderRadius: s(20),
    backgroundColor: '#e50914',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: s(12),
  },
  playIconText: {
    color: '#FFFFFF',
    fontSize: s(13),
  },
  trailerName: {
    color: '#333333',
    fontSize: s(13),
    flex: 1,
  },
  providersContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: s(8),
  },
  providerBadge: {
    backgroundColor: '#EEEEEE',
    paddingHorizontal: s(12),
    paddingVertical: vs(8),
    borderRadius: s(8),
  },
  providerText: {
    color: '#333333',
    fontSize: s(12),
  },
  sourceButton: {
    backgroundColor: '#e50914',
    padding: s(14),
    borderRadius: s(10),
    alignItems: 'center',
    marginTop: vs(30),
  },
  sourceButtonText: {
    color: '#FFFFFF',
    fontSize: s(15),
    fontWeight: 'bold',
  },
  wishlistButton: {
    backgroundColor: '#E50914',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: s(5),
  },

  wishlistButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default MovieDetailsScreen;
