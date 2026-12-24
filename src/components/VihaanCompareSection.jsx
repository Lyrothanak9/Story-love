import React, { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import StoryImage from './StoryImage'
import OrnamentDivider from './OrnamentDivider'

export default function VihaanCompareSection({ data }) {
  const [position, setPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef(null)

  const updateFromClientX = (clientX) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.max(4, Math.min(96, pct)))
  }

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
    updateFromClientX(e.clientX)
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    updateFromClientX(e.clientX)
  }

  const handlePointerUp = (e) => {
    if (!isDragging) return
    e.currentTarget.releasePointerCapture(e.pointerId)
    setIsDragging(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setPosition((p) => Math.max(4, p - 5))
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      setPosition((p) => Math.min(96, p + 5))
    }
  }

  return (
    <section
      className="bg-[#EDE0F6] pt-4 pb-16 sm:pb-20 px-6"
      aria-label={data.title}
    >
      <OrnamentDivider className="mb-8 sm:mb-10" />

      <div className="max-w-xl mx-auto text-center">
        {/* Before / After Comparison Frame */}
        <div
          ref={containerRef}
          role="slider"
          tabIndex={0}
          aria-label={`Compare before and after photos in ${data.title}`}
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(position)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative w-full max-w-[430px] mx-auto aspect-[16/10] rounded-xl overflow-hidden polaroid-shadow select-none touch-none cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B]"
        >
          {/* Base layer: After ("Now") */}
          <div className="absolute inset-0">
            <StoryImage
              photoKey={data.after.photoKey}
              src={data.after.image}
              alt={data.after.alt}
              artVariant={data.after.artVariant}
              hideHint
            />
          </div>

          {/* Clipped top layer: Before ("Then") */}
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <StoryImage
              photoKey={data.before.photoKey}
              src={data.before.image}
              alt={data.before.alt}
              artVariant={data.before.artVariant}
              hideHint
            />
          </div>

          {/* Subtle corner badges */}
          <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#3E2B2B]/55 backdrop-blur-xs text-white text-[10px] font-sans-ui px-2.5 py-0.5 tracking-wide">
            {data.beforeLabel}
          </span>
          <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#3E2B2B]/55 backdrop-blur-xs text-white text-[10px] font-sans-ui px-2.5 py-0.5 tracking-wide">
            {data.afterLabel}
          </span>

          {/* Vertical Split Line & Circular Drag Handle */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white/95 shadow-[0_0_8px_rgba(0,0,0,0.25)] -translate-x-1/2"
            style={{ left: `${position}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-[#7A6262]">
              <ChevronLeft className="w-3.5 h-3.5 -mr-0.5" />
              <ChevronRight className="w-3.5 h-3.5 -ml-0.5" />
            </div>
          </div>
        </div>

        {/* Title & Subtitle */}
        <h2 className="mt-7 font-serif-display text-2xl sm:text-3xl font-semibold text-[#3E2B2B]">
          {data.title}
        </h2>
        <div className="w-8 h-px bg-[#D2BCE0] mx-auto my-2.5" />
        <p className="text-[11px] sm:text-xs text-[#7A6262] font-sans-ui">
          {data.hint}
        </p>
      </div>
    </section>
  )
}
