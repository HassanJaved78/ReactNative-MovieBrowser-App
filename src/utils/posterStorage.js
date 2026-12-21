import * as RNFS from '@dr.pogodin/react-native-fs';

const POSTER_DIRECTORY = `${RNFS.DocumentDirectoryPath}/movie-posters`;

// Create the folder if it doesn't exist
export const createPosterDirectory = async () => {
  const directoryExists = await RNFS.exists(POSTER_DIRECTORY);

  if (!directoryExists) {
    await RNFS.mkdir(POSTER_DIRECTORY);
  }
};

// Download a poster and return its local file path
export const downloadPoster = async (movieId, posterUrl) => {
  try {
    if (!movieId || !posterUrl) {
      throw new Error('Movie ID or poster URL missing.');
    }

    await createPosterDirectory();

    const posterPath = `${POSTER_DIRECTORY}/${movieId}.jpg`;

    // Reuse the poster if it has already been downloaded
    const posterExists = await RNFS.exists(posterPath);

    if (posterExists) {
      return `file://${posterPath}`;
    }

    const downloadResult = await RNFS.downloadFile({
      fromUrl: posterUrl,
      toFile: posterPath,
    }).promise;

    if (downloadResult.statusCode !== 200) {
      throw new Error(`Poster download failed: ${downloadResult.statusCode}`);
    }

    return `file://${posterPath}`;
  } catch (error) {
    console.log('Error downloading poster:', error);
    throw error;
  }
};

export const deletePoster = async movieID => {
  try {
    const posterPath = `${POSTER_DIRECTORY}/${movieID}.jpg`;

    const posterExists = await RNFS.exists(posterPath);

    if (posterExists) {
      await RNFS.unlink(posterPath);
    }
  } catch (error) {
    console.log('Error deleting poster:', error);
    throw error;
  }
};

// Check whether a poster exists
export const isPosterDownloaded = async movieId => {
  const posterPath = `${POSTER_DIRECTORY}/${movieId}.jpg`;

  return await RNFS.exists(posterPath);
};
