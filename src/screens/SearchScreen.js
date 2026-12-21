import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { Search, X } from 'lucide-react-native';
import { s, vs } from 'react-native-size-matters';

import { useSearchMovies } from '../hooks/useSearchMovies';
import MovieCard from '../components/MovieCard';

const SearchScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Wait until the user pauses typing before searching
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchText.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [searchText]);

  const {
    data: movies,
    isLoading,
    isFetching,
    isError,
  } = useSearchMovies(debouncedQuery);

  const renderContent = () => {
    if (searchText.trim().length < 2) {
      return (
        <View style={styles.messageContainer}>
          <Search size={s(35)} color="#999" />
          <Text style={styles.messageText}>
            Search for your favorite movies
          </Text>
        </View>
      );
    }

    if (isLoading || (isFetching && !movies)) {
      return (
        <View style={styles.messageContainer}>
          <ActivityIndicator size="large" color="#E50914" />
          <Text style={styles.messageText}>Searching movies...</Text>
        </View>
      );
    }

    if (isError) {
      return (
        <View style={styles.messageContainer}>
          <Text style={styles.messageText}>
            Something went wrong. Please try again.
          </Text>
        </View>
      );
    }

    if (!movies || movies.length === 0) {
      return (
        <View style={styles.messageContainer}>
          <Text style={styles.messageText}>No movies found.</Text>
        </View>
      );
    }

    return (
      <FlatList
        key="movie-grid"
        data={movies}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <MovieCard movie={item} />}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
      />
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Search Movies</Text>

      <View style={styles.searchContainer}>
        <Search size={s(20)} color="#777" />

        <TextInput
          style={styles.input}
          placeholder="Search movies..."
          placeholderTextColor="#999"
          value={searchText}
          onChangeText={setSearchText}
          autoCapitalize="none"
          returnKeyType="search"
        />

        {searchText.length > 0 && (
          <Pressable onPress={() => setSearchText('')}>
            <X size={s(20)} color="#777" />
          </Pressable>
        )}
      </View>

      {renderContent()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: s(15),
    paddingTop: vs(15),
  },
  heading: {
    fontSize: s(23),
    fontWeight: 'bold',
    color: '#222',
    marginBottom: vs(15),
  },
  searchContainer: {
    height: vs(48),
    backgroundColor: '#F2F2F2',
    borderRadius: s(10),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(12),
    marginBottom: vs(15),
  },
  input: {
    flex: 1,
    marginLeft: s(10),
    color: '#222',
    fontSize: s(14),
    paddingVertical: 0,
  },
  row: {
    justifyContent: 'space-between',
  },
  listContent: {
    paddingBottom: vs(25),
  },
  messageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(20),
  },
  messageText: {
    color: '#777',
    fontSize: s(14),
    marginTop: vs(12),
    textAlign: 'center',
  },
});

export default SearchScreen;
