// Configuration for different environments
const config = {
  // Base path for assets (music files, images, etc.)
  basePath: process.env.PUBLIC_URL || '',
  
  // Alternative method for GitHub Pages
  getBasePath: () => {
    try {
      // Check if we're on GitHub Pages
      if (typeof window !== 'undefined' && window.location.hostname === 'balaji22-lang.github.io') {
        console.log('GitHub Pages detected, using /Sample base path');
        return '/Sample';
      }
      // Check if PUBLIC_URL is set (for GitHub Pages)
      if (process.env.PUBLIC_URL) {
        console.log('PUBLIC_URL detected:', process.env.PUBLIC_URL);
        return process.env.PUBLIC_URL;
      }
      console.log('Using default base path (empty)');
      return '';
    } catch (error) {
      console.log('Error in getBasePath, using fallback:', error);
      // Fallback to PUBLIC_URL if window is not available
      return process.env.PUBLIC_URL || '';
    }
  }
};

// Log the current configuration for debugging
console.log('Config loaded:', {
  PUBLIC_URL: process.env.PUBLIC_URL,
  basePath: config.basePath,
  currentBasePath: config.getBasePath()
});

export default config;
