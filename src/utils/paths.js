import config from '../config';

/**
 * Constructs a path that works in both development and production
 * @param {string} path - The relative path (e.g., '/music/song.mp3')
 * @returns {string} - The full path with proper base
 */
export const getAssetPath = (path) => {
  const basePath = config.getBasePath();
  // Remove leading slash from path if it exists
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  return `${basePath}/${cleanPath}`;
};

/**
 * Constructs a path for music files
 * @param {string} filename - The music file name
 * @returns {string} - The full path to the music file
 */
export const getMusicPath = (filename) => {
  return getAssetPath(`music/${filename}`);
};

/**
 * Constructs a path for cover images
 * @param {string} filename - The cover image file name
 * @returns {string} - The full path to the cover image
 */
export const getCoverPath = (filename) => {
  return getAssetPath(`music/covers/${filename}`);
};

export default {
  getAssetPath,
  getMusicPath,
  getCoverPath
};
