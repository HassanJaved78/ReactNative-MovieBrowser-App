const queryKeys = {
  movies: {
    all: ['movies'],
    trending: () => [...queryKeys.movies.all, 'trending'],
    popular: () => [...queryKeys.movies.all, 'popular'],
    details: id => [...queryKeys.movies.all, 'details', id],
    search: query => [...queryKeys.movies.all, 'search', query],
  },
};

export default queryKeys;