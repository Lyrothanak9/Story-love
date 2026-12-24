import React, { useState } from 'react'
import StoryImage from './StoryImage'
import OrnamentDivider from './OrnamentDivider'

export default function SindhuDeckSection({ deck }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const total = deck.cards.length

  const handleNext = () => {
    if (isFlipping || total <= 1) return
    setIsFlipping(true)
    setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total)
      setIsFlipping(false)
    }, 180)
  }

  // Render up to 3 visible cards from back to front
  const visibleOffsets = total >= 3 ? [2, 1, 0] : total === 2 ? [1, 0] : [0]
  const rotations = {
    0: -1.5,
    1: 4,
    2: -5,
  }
  const offsets = {
    0: { x: 0, y: 0 },
    1: { x: 10, y: 4 },
    2: { x: -10, y: 8 },
  }

  return (
    <section
      className="bg-[#FDF6EE] pt-4 pb-16 sm:pb-20 px-6 overflow-hidden"
      aria-label={deck.title}
    >
      <OrnamentDivider className="mb-8 sm:mb-10" />

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center">
        {/* Left: Title & hint */}
        <div className="text-center flex flex-col items-center">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#3E2B2B] leading-snug max-w-[230px]">
            {deck.title}
          </h2>
          <div className="w-8 h-px bg-[#D2BCE0] my-3" />
          <p className="text-[11px] sm:text-xs text-[#7A6262] font-sans-ui">
            {deck.hint}
          </p>
          <div className="flex items-center gap-1.5 mt-3" aria-hidden="true">
            {deck.cards.map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-4 bg-[#9E3E4B]'
                    : 'w-1.5 bg-[#D2BCE0]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right: Stacked Polaroid Card Deck */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={handleNext}
            aria-label={`${deck.title} — show next photo (${activeIndex + 1} of ${total})`}
            className="relative w-56 h-68 sm:w-64 sm:h-76 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B] rounded-sm group"
          >
            {visibleOffsets.map((offset) => {
              const cardIndex = (activeIndex + offset) % total
              const card = deck.cards[cardIndex]
              const isFront = offset === 0
              const rot = rotations[offset]
              const pos = offsets[offset]

              return (
                <div
                  key={`${card.photoKey}-${offset}`}
                  style={{
                    rotate: isFlipping && isFront ? '6deg' : `${rot}deg`,
                    transform:
                      isFront && isFlipping
                        ? 'translate(22px, -10px) scale(0.97)'
                        : `translate(${pos.x}px, ${pos.y}px)`,
                    zIndex: 10 - offset,
                  }}
                  className={`absolute inset-0 flex flex-col bg-white p-2.5 sm:p-3 pb-3 sm:pb-3.5 polaroid-shadow rounded-[2px] transition-all duration-300 ${
                    isFront
                      ? 'group-hover:scale-[1.02] group-hover:rotate-0!'
                      : 'opacity-95'
                  }`}
                >
                  <div className="flex-1 min-h-0 w-full overflow-hidden bg-[#F7ECE8]">
                    <StoryImage
                      photoKey={card.photoKey}
                      src={card.image}
                      alt={card.alt}
                      artVariant={card.artVariant}
                      hideHint={!isFront}
                    />
                  </div>
                  <p className="mt-2.5 shrink-0 text-center font-serif-body italic text-[11px] sm:text-xs text-[#6E5656] truncate">
                    {card.caption}
                  </p>
                </div>
              )
            })}
          </button>
        </div>
      </div>
    </section>
  )
}
