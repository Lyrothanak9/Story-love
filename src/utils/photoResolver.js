// Automatically discovers any images placed in src/assets/
// Supported extensions: .jpg, .jpeg, .png, .webp, .avif, .gif, .svg
const assetModules = import.meta.glob(
  '/src/assets/**/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP,AVIF,GIF,SVG}',
  { eager: true, import: 'default' }
)

const byAssetPath = {}
const byFilename = {}
const byPhotoKey = {}

for (const [fullPath, url] of Object.entries(assetModules)) {
  const normalizedFull = fullPath.replace(/^\/+/, '').toLowerCase() // "src/assets/photos/..."
  const withoutSrc = normalizedFull.replace(/^src\//, '') // "assets/photos/..."
  const filename = normalizedFull.split('/').pop() || ''
  const key = filename.replace(/\.[^.]+$/, '')

  byAssetPath[normalizedFull] = url
  byAssetPath[withoutSrc] = url
  if (filename) byFilename[filename] = url
  if (key && normalizedFull.startsWith('src/assets/photos/')) {
    byPhotoKey[key] = url
  }
}

const KEY_ALIASES = {
  'phina-1': ['sindhu-1'],
  'phina-2': ['sindhu-2'],
  'phina-3': ['sindhu-3'],
  'phina-4': ['sindhu-4'],
  'rothanak-before': ['vihaan-before'],
  'rothanak-after': ['vihaan-after'],
}

/**
 * Resolves a photo source by checking:
 * 1. Explicit `image` path in storyData.js (supports "assets/photos/file.png",
 *    "src/assets/photos/file.png", "file.png", "/public-path", or HTTPS URLs)
 * 2. Matching file in src/assets/photos/<photoKey>.(jpg|jpeg|png|webp|avif)
 *    (including legacy key aliases so either filename convention works)
 * Returns null if neither exists so the artistic placeholder renders cleanly.
 */
export function resolvePhotoSrc(photoKey, explicitSrc) {
  if (explicitSrc && explicitSrc.trim() !== '') {
    const clean = explicitSrc
      .trim()
      .replace(/\\/g, '/')
      .replace(/^(\.\/|\/)+/, '')
      .toLowerCase()

    if (byAssetPath[clean]) return byAssetPath[clean]
    if (byFilename[clean]) return byFilename[clean]
    if (byPhotoKey[clean]) return byPhotoKey[clean]

    return explicitSrc
  }

  if (!photoKey) return null

  const normalized = photoKey.toLowerCase()
  if (byPhotoKey[normalized]) {
    return byPhotoKey[normalized]
  }

  const aliases = KEY_ALIASES[normalized] || []
  for (const alias of aliases) {
    if (byPhotoKey[alias]) {
      return byPhotoKey[alias]
    }
  }

  return null
}

export function getUploadedPhotoCount() {
  return Object.keys(byPhotoKey).length
}
