import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import StoryImage from './StoryImage'
import GlossyHeart from './GlossyHeart'

const ASPECT_CLASSES = {
  portrait: 'w-28 sm:w-32 aspect-[4/5]',
  landscape: 'w-32 sm:w-36 aspect-[4/3]',
  wide: 'w-32 sm:w-36 aspect-[16/10]',
  square: 'w-28 sm:w-32 aspect-square',
}

function ChapterCard({ chapter, onOpenPhoto }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <article className="bg-[#FFFBF6] rounded-2xl p-6 sm:p-7 story-card-shadow border border-[#E5D7EF] flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_14px_34px_-12px_rgba(105,72,125,0.14)]">
      <div>
        {chapter.title && (
          <>
            <h2 className="font-serif-display text-xl sm:text-[22px] font-semibold text-[#3E2B2B] tracking-[-0.01em]">
              {chapter.title}
            </h2>
            <div className="w-8 h-px bg-[#D2BCE0] mt-2.5 mb-3" />
          </>
        )}

        <p className="text-xs sm:text-[13px] text-[#7A6262] leading-relaxed mb-4">
          {chapter.description}
        </p>

        {/* Expandable hidden note dropdown (shown only when a note is configured) */}
        {chapter.hiddenNote && (
          <div>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md border border-[#EAD9D2] bg-white/75 hover:bg-white hover:border-[#CFA6A3] text-left text-[11px] sm:text-xs text-[#6F5858] font-sans-ui transition-colors cursor-pointer"
            >
              <span>{chapter.dropdownLabel || 'A quiet note'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#A47E7E] shrink-0 transition-transform duration-300 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ease-out ${
                expanded ? 'max-h-40 opacity-100 mt-2.5' : 'max-h-0 opacity-0 mt-0'
              }`}
            >
              <p className="text-xs italic text-[#7F5F5F] bg-[#FDF5EE] border border-[#F1E0D9] rounded-md px-3.5 py-2.5 leading-relaxed">
                “{chapter.hiddenNote}”
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Tilted Polaroids Pair */}
      <div className="flex items-center justify-center gap-4 sm:gap-5 pt-6 pb-1">
        {chapter.photos.map((photo, idx) => {
          const aspectClass = ASPECT_CLASSES[photo.aspect] || ASPECT_CLASSES.square
          return (
            <button
              key={`${photo.photoKey}-${idx}`}
              type="button"
              onClick={() =>
                onOpenPhoto({
                  photoKey: photo.photoKey,
                  src: photo.image,
                  alt: photo.alt,
                  caption: photo.caption,
                  chapterTitle: chapter.title,
                  artVariant: photo.artVariant,
                })
              }
              style={{ rotate: `${photo.rotate}deg` }}
              className="group/polaroid block bg-white p-1.5 sm:p-2 pb-4 sm:pb-5 polaroid-shadow rounded-[2px] transition-all duration-300 hover:rotate-0! hover:scale-105 hover:z-10 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B]"
            >
              <div className={`${aspectClass} overflow-hidden bg-[#F7ECE8]`}>
                <StoryImage
                  photoKey={photo.photoKey}
                  src={photo.image}
                  alt={photo.alt}
                  artVariant={photo.artVariant}
                  compact
                />
              </div>
            </button>
          )
        })}
      </div>
    </article>
  )
}

export default function TimelineSection({ chapters, onOpenPhoto }) {
  // Pair chapters into 3 rows of 2 so each row gets a spine heart
  const rows = []
  for (let i = 0; i < chapters.length; i += 2) {
    rows.push(chapters.slice(i, i + 2))
  }

  return (
    <section
      id="timeline"
      className="relative bg-[#EDE0F6] py-14 sm:py-20 px-5 sm:px-8"
      aria-label="Story timeline"
    >
      <div className="relative max-w-4xl mx-auto">
        {/* Center vertical spine line on desktop */}
        <div
          className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-[#D2BCE0] -translate-x-1/2"
          aria-hidden="true"
        />

        <div className="space-y-8 md:space-y-10">
          {rows.map((pair, rowIndex) => (
            <div
              key={rowIndex}
              className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch"
            >
              {/* Glossy heart marker on the center timeline spine */}
              <div
                className="hidden md:flex absolute left-1/2 top-7 -translate-x-1/2 z-10 w-6 h-6 items-center justify-center rounded-full bg-[#EDE0F6]"
                aria-hidden="true"
              >
                <GlossyHeart className="w-4 h-4 drop-shadow-[0_2px_4px_rgba(168,42,60,0.28)]" />
              </div>

              {pair.map((chapter) => (
                <ChapterCard
                  key={chapter.id}
                  chapter={chapter}
                  onOpenPhoto={onOpenPhoto}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
