import React, { useEffect, useState } from 'react'
import { storyConfig } from './data/storyData'
import EnvelopeBanner from './components/EnvelopeBanner'
import HeroSection from './components/HeroSection'
import TimelineSection from './components/TimelineSection'
import SindhuDeckSection from './components/SindhuDeckSection'
import VihaanCompareSection from './components/VihaanCompareSection'
import PromisesSection from './components/PromisesSection'
import KeepCloseSection from './components/KeepCloseSection'
import LightboxModal from './components/LightboxModal'

export default function App() {
  const [lightboxItem, setLightboxItem] = useState(null)

  useEffect(() => {
    document.title = `${storyConfig.couple.firstName} & ${storyConfig.couple.secondName} — Our Love Story`
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6EE] text-[#3E2B2B]">
      <main className="flex-1">
        <EnvelopeBanner data={storyConfig.envelope} />

        <HeroSection
          couple={storyConfig.couple}
          hero={storyConfig.hero}
          onOpenPhoto={setLightboxItem}
        />

        <TimelineSection
          chapters={storyConfig.timeline}
          onOpenPhoto={setLightboxItem}
        />

        <SindhuDeckSection deck={storyConfig.sindhuDeck} />

        <VihaanCompareSection data={storyConfig.vihaanCompare} />

        <PromisesSection data={storyConfig.promises} />

        <KeepCloseSection
          couple={storyConfig.couple}
          data={storyConfig.keepClose}
          onOpenPhoto={setLightboxItem}
        />
      </main>

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </div>
  )
}
