import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';

import { s, vs } from 'react-native-size-matters';
import { Heart } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

import { useWishlist } from '../context/WishlistContext';
import MoviesCard from '../components/MovieCard';

const WishlistScreen = () => {
  const navigation = useNavigation();

  const { wishlist, isLoaded } = useWishlist();

  if (!isLoaded) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#E50914" />
        <Text style={styles.loadingText}>Loading your wishlist...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.heading}>My Wishlist</Text>
          <Text style={styles.subtitle}>
            Your saved movies, all in one place.
          </Text>
        </View>

        <Heart size={s(28)} color="#E50914" />
      </View>

      {/* Movie count */}
      <Text style={styles.movieCount}>
        {wishlist.length} {wishlist.length === 1 ? 'Movie' : 'Movies'} Saved
      </Text>

      {/* Wishlist movies */}
      <FlatList
        data={wishlist}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <MoviesCard movie={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={
          wishlist.length === 0 ? styles.emptyList : styles.listContent
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Heart size={s(55)} color="#E50914" />

            <Text style={styles.emptyTitle}>Your wishlist is empty</Text>

            <Text style={styles.emptyDescription}>
              Save movies you love and they will appear here.
            </Text>

            <Pressable
              style={styles.exploreButton}
              onPress={() => navigation.navigate('Explore')}
            >
              <Text style={styles.exploreButtonText}>Explore Movies</Text>
            </Pressable>
          </View>
        }
        columnWrapperStyle={{
          marginBottom: vs(20),
        }}
        numColumns={2}
        decelerationRate="normal"
        snapToAlignment="start"
        disableIntervalMomentum={false}
      />
    </View>
  );
};

export default WishlistScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: s(16),
    paddingTop: vs(20),
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(20),
  },

  heading: {
    fontSize: s(25),
    fontWeight: 'bold',
    color: '#1A1A1A',
  },

  subtitle: {
    fontSize: s(13),
    color: '#777777',
    marginTop: vs(5),
  },

  movieCount: {
    fontSize: s(14),
    fontWeight: '600',
    color: '#555555',
    marginBottom: vs(12),
  },

  listContent: {
    paddingBottom: vs(25),
  },

  emptyList: {
    flexGrow: 1,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(25),
    paddingBottom: vs(60),
  },

  emptyTitle: {
    fontSize: s(19),
    fontWeight: 'bold',
    color: '#222222',
    marginTop: vs(18),
  },

  emptyDescription: {
    fontSize: s(13),
    color: '#777777',
    textAlign: 'center',
    marginTop: vs(8),
    lineHeight: vs(20),
  },

  exploreButton: {
    backgroundColor: '#E50914',
    paddingVertical: vs(12),
    paddingHorizontal: s(25),
    borderRadius: s(8),
    marginTop: vs(20),
  },

  exploreButtonText: {
    color: '#FFFFFF',
    fontSize: s(14),
    fontWeight: 'bold',
  },

  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  loadingText: {
    color: '#777777',
    fontSize: s(14),
    marginTop: vs(12),
  },
});
