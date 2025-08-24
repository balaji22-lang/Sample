# GitHub Pages Deployment Guide

## Issue Fixed
The website couldn't load images and songs on GitHub Pages because the file paths were relative and didn't account for the `/Sample` subdirectory.

## Solution Implemented
1. **Dynamic Base Path Detection**: The app now automatically detects when it's running on GitHub Pages and adjusts file paths accordingly.
2. **Environment-Aware Paths**: Uses `PUBLIC_URL` environment variable for proper asset loading.
3. **Utility Functions**: Created helper functions to construct proper paths for different environments.

## Files Modified
- `src/config.js` - Base path configuration
- `src/utils/paths.js` - Path utility functions
- `src/data/musicData.js` - Updated to use utility functions
- `package.json` - Added build script with PUBLIC_URL

## Deployment Steps

### 1. Build the Project
```bash
npm run build
```
This will create a `build` folder with the correct paths.

### 2. Deploy to GitHub Pages
```bash
npm run deploy
```
This will:
- Build the project with correct paths
- Deploy to the `gh-pages` branch
- Make the site available at `https://balaji22-lang.github.io/Sample`

### 3. Verify Deployment
- Check that images load properly
- Check that music files can be accessed
- Verify all paths work correctly

## How It Works
1. **Development**: Uses relative paths (e.g., `/music/song.mp3`)
2. **Production**: Automatically prepends `/Sample` to all asset paths
3. **Fallback**: Uses `PUBLIC_URL` environment variable if available

## Troubleshooting
If assets still don't load:
1. Check the browser console for path-related errors
2. Verify the `gh-pages` branch has the correct file structure
3. Ensure the repository name matches the `homepage` in `package.json`
4. Wait a few minutes for GitHub Pages to update

## File Structure on GitHub Pages
```
/Sample/
├── index.html
├── static/
└── music/
    ├── covers/
    └── *.mp3
```
