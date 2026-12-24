import React, { useEffect } from 'react'
import { X, ImagePlus } from 'lucide-react'
import StoryImage from './StoryImage'
import { resolvePhotoSrc } from '../utils/photoResolver'

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  const hasPhoto = Boolean(resolvePhotoSrc(item.photoKey, item.src))

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E1E1E]/65 backdrop-blur-xs p-4 sm:p-6 animate-note-reveal"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption || item.chapterTitle || 'Photo preview'}
    >
      <div
        className="relative max-w-md w-full bg-white p-3.5 sm:p-4 pb-6 rounded-[3px] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo preview"
          className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#9E3E4B] hover:bg-[#822F3A] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-full h-80 sm:h-96 overflow-hidden bg-[#F7ECE8] flex items-center justify-center">
          <StoryImage
            photoKey={item.photoKey}
            src={item.src}
            alt={item.alt}
            artVariant={item.artVariant}
            imgClassName="w-full h-full object-contain"
            hideHint
          />
        </div>

        <div className="mt-4 text-center px-2">
          {item.chapterTitle && (
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#A47E7E] font-sans-ui mb-1">
              {item.chapterTitle}
            </p>
          )}
          {item.caption && (
            <p className="font-serif-body italic text-sm sm:text-base text-[#3E2B2B]">
              {item.caption}
            </p>
          )}
          {item.photoKey && !hasPhoto && (
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] text-[#8E7373] bg-[#FDF6EE] border border-[#EFE0D8] px-3 py-1 rounded-full font-sans-ui">
              <ImagePlus className="w-3 h-3 text-[#9E3E4B]" />
              <span>
                Slot: <code>src/assets/photos/{item.photoKey}.jpg</code>
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
