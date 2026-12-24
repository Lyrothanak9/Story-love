import React, { useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import GlossyHeart from './GlossyHeart'

export default function EnvelopeBanner({ data }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-[#EFE3F8] via-[#E9D9F5] to-[#E3CEF2] pt-12 pb-14 px-6 text-center"
      aria-label="Sealed love letter"
    >
      {/* Subtle floating lavender specks */}
      <span
        className="pointer-events-none absolute top-14 left-[22%] w-1.5 h-1.5 rounded-full bg-[#B690D1]/55 animate-float-slow"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-20 left-[30%] w-1 h-1 rounded-full bg-[#A57BC7]/45 animate-float-slow"
        style={{ animationDelay: '1.8s' }}
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-16 right-[25%] w-1.5 h-1.5 rounded-full bg-[#B690D1]/55 animate-float-slow"
        style={{ animationDelay: '3.1s' }}
        aria-hidden="true"
      />

      <p className="text-[11px] sm:text-xs tracking-[0.12em] text-[#7D6060] font-sans-ui mb-5">
        {data.eyebrow}
      </p>

      {/* Interactive Envelope */}
      <div className="flex flex-col items-center">
        <div className="relative inline-flex items-center justify-center">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            className="group relative w-52 h-44 sm:w-60 sm:h-52 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B] rounded-md cursor-pointer transition-transform duration-300 hover:-translate-y-1"
          >
            {/* Envelope body */}
            <div className="relative w-full h-full rounded-[4px] bg-[#F3DFCB] border border-[#E2C7AE] shadow-[0_14px_30px_-10px_rgba(95,55,55,0.22)]">
              {/* Inner pocket & side/bottom paper folds */}
              <div className="absolute inset-0 overflow-hidden rounded-[4px]">
                {/* Subtle peek of letter inside when opened */}
                <div
                  className={`absolute inset-x-3 top-2 bottom-4 rounded-[2px] bg-[#FFFDF9] border border-[#EBD8CE] transition-transform duration-500 ease-out ${
                    isOpen ? '-translate-y-4 opacity-100' : 'translate-y-2 opacity-0'
                  }`}
                  aria-hidden="true"
                />
                <svg
                  viewBox="0 0 240 200"
                  preserveAspectRatio="none"
                  className="relative z-10 w-full h-full"
                  aria-hidden="true"
                >
                  {/* Left flap */}
                  <polygon points="0,0 120,104 0,200" fill="#EED7BF" />
                  {/* Right flap */}
                  <polygon points="240,0 120,104 240,200" fill="#ECD3B9" />
                  {/* Bottom flap */}
                  <polygon points="0,200 120,96 240,200" fill="#F2DEC7" />
                  {/* Subtle crease lines */}
                  <line x1="0" y1="0" x2="120" y2="104" stroke="#DEC1A5" strokeWidth="1" />
                  <line x1="240" y1="0" x2="120" y2="104" stroke="#DEC1A5" strokeWidth="1" />
                  <line x1="0" y1="200" x2="120" y2="96" stroke="#DEC1A5" strokeWidth="1" />
                  <line x1="240" y1="200" x2="120" y2="96" stroke="#DEC1A5" strokeWidth="1" />
                </svg>
              </div>

              {/* Top triangular flap (unclipped so it flips upward cleanly when open) */}
              <svg
                viewBox="0 0 240 112"
                preserveAspectRatio="none"
                className={`absolute top-0 left-0 z-20 w-full h-[56%] origin-top transition-transform duration-500 ease-out ${
                  isOpen ? '-scale-y-55' : 'scale-y-100'
                }`}
                aria-hidden="true"
              >
                <polygon
                  points="0,0 240,0 120,108"
                  fill="#F6E6D5"
                  stroke="#DFC3A8"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Soft pulsing halo around the wax seal when closed */}
              {!isOpen && (
                <span
                  className="pointer-events-none absolute left-1/2 top-1/2 z-25 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border border-[#A33E49]/40 animate-ping"
                  style={{ animationDuration: '2.6s' }}
                  aria-hidden="true"
                />
              )}

              {/* Crimson Wax Seal */}
              <div
                className={`absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
                  isOpen
                    ? 'scale-75 opacity-0 pointer-events-none'
                    : 'scale-100 opacity-100 group-hover:scale-105'
                }`}
              >
                <svg
                  width="58"
                  height="58"
                  viewBox="0 0 64 64"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="drop-shadow-[0_4px_8px_rgba(110,35,44,0.35)]"
                >
                  {/* Organic irregular wax edge */}
                  <path
                    d="M32 5C39 4.5 46 8.5 51 13.5C56 18.5 59.5 25 59 32.5C58.5 40 54.5 47 49 52.5C43.5 58 37 59.5 30 59C23 58.5 16 55 11.5 49.5C7 44 4.5 37 5 30C5.5 23 8.5 16 14 11C19.5 6 25 5.5 32 5Z"
                    fill="#A33E49"
                  />
                  {/* Embossed inner wax ring */}
                  <circle
                    cx="32"
                    cy="32"
                    r="18"
                    fill="#963440"
                    stroke="#BA545F"
                    strokeWidth="1.5"
                  />
                  {/* Embossed heart */}
                  <path
                    d="M32 39.5C32 39.5 23.5 33.8 23.5 28.4C23.5 25.8 25.5 24 27.9 24C29.7 24 31.2 25 32 26.5C32.8 25 34.3 24 36.1 24C38.5 24 40.5 25.8 40.5 28.4C40.5 33.8 32 39.5 32 39.5Z"
                    fill="#F1CFD2"
                  />
                </svg>
              </div>
            </div>
          </button>

          {/* Curved Hand-Drawn UI Arrow Callout pointing to the Wax Seal (Desktop/Tablet) */}
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open the letter"
            className={`hidden sm:flex flex-col items-start gap-0.5 absolute left-full ml-3 top-5 cursor-pointer select-none focus:outline-none transition-all duration-300 ${
              isOpen
                ? 'opacity-0 translate-x-2 pointer-events-none'
                : 'opacity-100 translate-x-0'
            }`}
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBF6]/90 border border-[#E5C5C1] px-2.5 py-0.5 text-[11px] font-serif-body italic text-[#9E3E4B] shadow-xs whitespace-nowrap hover:bg-white transition-colors">
              Open letter
            </span>
            <svg
              width="66"
              height="44"
              viewBox="0 0 66 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="-ml-4 text-[#9E3E4B] animate-arrow-nudge drop-shadow-xs"
              aria-hidden="true"
            >
              {/* Curved dashed/solid hand-drawn stroke pointing toward wax seal */}
              <path
                d="M54 5C42 22 25 32 6 33"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="4 3"
              />
              {/* Arrowhead */}
              <path
                d="M14 26L5.5 33.2L15 39"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Clickable Arrow Prompt below the envelope (all screen sizes) */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] sm:text-xs font-sans-ui transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B] bg-[#FFFBF6]/75 hover:bg-[#FFFBF6] border border-[#E5C8C5] text-[#8A414A] shadow-2xs"
        >
          {!isOpen && (
            <ArrowUp
              className="w-3.5 h-3.5 text-[#9E3E4B] animate-arrow-up-nudge shrink-0"
              aria-hidden="true"
            />
          )}
          <span>{isOpen ? data.openPrompt : data.prompt}</span>
        </button>

        {/* Unfolded Letter Drawer */}
        <div
          className={`w-full max-w-md overflow-hidden transition-all duration-500 ease-out ${
            isOpen ? 'max-h-[420px] opacity-100 mt-6' : 'max-h-0 opacity-0 mt-0'
          }`}
        >
          <div className="relative bg-[#FFFBF6] border border-[#E7CFC8] rounded-xl p-6 sm:p-7 text-left shadow-md">
            <GlossyHeart className="absolute top-4 right-5 w-6 h-6 rotate-6 drop-shadow-xs" />
            <p className="font-script text-3xl text-[#3E2B2B] mb-3 pr-8">
              {data.salutation}
            </p>
            <div className="space-y-3 text-xs sm:text-sm text-[#6B5454] leading-relaxed">
              {data.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-[#F0DFD9] flex items-center justify-between gap-4">
              <span className="font-script text-2xl text-[#9E3E4B]">
                {data.signOff}
              </span>
              <a
                href="#timeline"
                className="inline-flex items-center gap-1.5 text-xs font-sans-ui font-medium text-[#9E3E4B] hover:text-[#7D2B36] transition-colors"
              >
                <span>Scroll to story</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
