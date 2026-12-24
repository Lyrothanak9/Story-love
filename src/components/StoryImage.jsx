import React, { useEffect, useState } from 'react'
import { resolvePhotoSrc } from '../utils/photoResolver'
import PlaceholderArt from './PlaceholderArt'

export default function StoryImage({
  photoKey,
  src,
  alt,
  artVariant,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  compact = false,
  hideHint = false,
}) {
  const [hasError, setHasError] = useState(false)
  const resolved = resolvePhotoSrc(photoKey, src)

  useEffect(() => {
    setHasError(false)
  }, [resolved])

  if (!resolved || hasError) {
    return (
      <div className={`w-full h-full ${className}`}>
        <PlaceholderArt
          variant={artVariant}
          photoKey={photoKey}
          label={alt}
          compact={compact}
          hideHint={hideHint}
        />
      </div>
    )
  }

  return (
    <img
      src={resolved}
      alt={alt || ''}
      loading="lazy"
      onError={() => setHasError(true)}
      className={`${imgClassName} ${className}`}
    />
  )
}
