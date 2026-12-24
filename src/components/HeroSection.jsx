import React from 'react'
import { ArrowDown } from 'lucide-react'
import StoryImage from './StoryImage'
import OrnamentDivider from './OrnamentDivider'

export default function HeroSection({ couple, hero, onOpenPhoto }) {
  return (
    <section className="relative bg-[#FDF6EE] pt-16 sm:pt-20 pb-8 px-6 overflow-hidden">
      {/* Subtle decorative dots */}
      <span
        className="pointer-events-none absolute top-28 left-[14%] w-1.5 h-1.5 rounded-full bg-[#BA95D4]/45 animate-float-slow"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute bottom-32 left-[22%] w-1 h-1 rounded-full bg-[#A87DC7]/45 animate-float-slow"
        style={{ animationDelay: '2.2s' }}
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute top-44 right-[12%] w-1.5 h-1.5 rounded-full bg-[#BA95D4]/45 animate-float-slow"
        style={{ animationDelay: '1.2s' }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-10 items-center">
        {/* Left: Couple Names & CTA */}
        <div className="text-center flex flex-col items-center">
          <h1 className="flex flex-col items-center">
            <span className="font-script text-6xl sm:text-7xl text-[#3A2828] leading-[1.05]">
              {couple.firstName}
            </span>
            <span
              className="my-2 text-lg font-serif-display italic text-[#C07A7E] select-none"
              aria-hidden="true"
            >
              &times;
            </span>
            <span className="font-script text-6xl sm:text-7xl text-[#3A2828] leading-[1.05]">
              {couple.secondName}
            </span>
          </h1>

          <p className="mt-5 text-xs sm:text-[13px] text-[#7A6262] max-w-[270px] leading-relaxed">
            {hero.subtitle}
          </p>

          <a
            href="#timeline"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#9E3E4B] hover:bg-[#822F3A] text-white text-xs sm:text-[13px] font-sans-ui font-medium px-6 py-2.5 shadow-[0_6px_16px_-4px_rgba(158,62,75,0.45)] hover:shadow-[0_8px_20px_-4px_rgba(158,62,75,0.55)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>{hero.ctaLabel}</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Right: Tall Polaroid Frame */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() =>
              onOpenPhoto({
                photoKey: hero.photoKey,
                src: hero.image,
                alt: hero.alt,
                caption: hero.caption,
                chapterTitle: `${couple.firstName} & ${couple.secondName}`,
                artVariant: 'blossom-walk',
              })
            }
            className="block bg-white p-2.5 sm:p-3 polaroid-shadow rounded-[2px] w-56 sm:w-64 aspect-[3/4.35] transition-transform duration-300 hover:scale-[1.02] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9E3E4B]"
          >
            <div className="w-full h-full overflow-hidden bg-[#F7ECE8]">
              <StoryImage
                photoKey={hero.photoKey}
                src={hero.image}
                alt={hero.alt}
                artVariant="blossom-walk"
              />
            </div>
          </button>
        </div>
      </div>

      <OrnamentDivider className="mt-10 sm:mt-14 pb-2" />
    </section>
  )
}
