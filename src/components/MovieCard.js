import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { s, vs } from 'react-native-size-matters';
import { Star, Heart } from 'lucide-react-native';

import { useWishlist } from '../context/WishlistContext';

function MovieCard({ movie }) {
  const navigation = useNavigation();

  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const isSaved = isInWishlist(movie.id);

  const handleWishlist = () => {
    if (isSaved) {
      removeFromWishlist(movie.id);
    } else {
      addToWishlist(movie);
    }
  };

  return (
    <Pressable
      onPress={() =>
        navigation.navigate('MovieDetails', {
          movieId: movie.id,
        })
      }
      style={({ pressed }) => ({
        opacity: pressed ? 0.7 : 1,
        transform: [{ scale: pressed ? 0.97 : 1 }],
      })}
    >
      <View style={styles.container}>
        <Pressable onPress={handleWishlist} style={styles.wishlistButton}>
          <Heart
            size={s(20)}
            color={isSaved ? '#E50914' : '#FFFFFF'}
            fill={isSaved ? '#E50914' : 'transparent'}
          />
        </Pressable>

        <Image
          style={styles.image}
          source={{ uri: movie.localPosterPath || movie.poster_url }}
        />
        <Text style={styles.title} numberOfLines={1}>
          {movie.title}
        </Text>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: s(2),
          }}
        >
          <Text style={styles.year}>{movie.release_year}</Text>
          <Text style={styles.rating}>
            Imdb: {movie.imdb_rating ?? movie.ratings?.imdb ?? 'N/A'}
            <Star size={s(12)} color={'yellow'} fill="yellow" />
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: s(150),
    // height: vs(300),
    marginHorizontal: s(5),
  },
  image: {
    width: '100%',
    aspectRatio: 2 / 3,
    borderRadius: 10,
    backgroundColor: '#25252B',
  },
  title: {
    // minHeight: vs(30),
    fontSize: vs(12),
    fontWeight: '600',
  },
  rating: {
    justifyContent: 'center',
    alignItems: 'center',
    fontStyle: 'italic',
    color: 'rgba(0,0,0, 0.5)',
    // fontSize: s(14),
    borderColor: 'red',
  },
  year: {
    fontStyle: 'italic',
    color: 'rgba(0,0,0, 0.5)',
  },
  wishlistButton: {
    position: 'absolute',
    top: s(8),
    right: s(8),
    backgroundColor: 'rgba(0,0,0,0.55)',
    padding: s(7),
    borderRadius: s(20),
    zIndex: 1,
  },
});

export default MovieCard;
