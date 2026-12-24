import React, { useId } from 'react'
import { ImagePlus } from 'lucide-react'

const SCENE_PALETTES = {
  'blossom-walk': {
    bgFrom: '#D9E8F6',
    bgTo: '#FCE2E4',
    accent: '#E8A5B2',
    ground: '#D6C7C2',
    silhouette: '#4A3A3D',
    highlight: '#FFF6F5',
    petals: true,
    moon: false,
  },
  'blossom-meet': {
    bgFrom: '#FCE6E8',
    bgTo: '#F9F0E6',
    accent: '#E698A7',
    ground: '#DFCFC9',
    silhouette: '#5B4548',
    highlight: '#FFFDFB',
    petals: true,
    moon: false,
  },
  'notebook-sunlight': {
    bgFrom: '#FAF1E4',
    bgTo: '#F4DFD0',
    accent: '#D8A38E',
    ground: '#E7D1C3',
    silhouette: '#5C4441',
    highlight: '#FFFBF6',
    petals: false,
    moon: false,
  },
  'window-rain': {
    bgFrom: '#DCE4EC',
    bgTo: '#EFE8EB',
    accent: '#9CB2C9',
    ground: '#BDC7D1',
    silhouette: '#404B57',
    highlight: '#F8FAFC',
    petals: false,
    moon: false,
  },
  'quiet-reflection': {
    bgFrom: '#E6E2EE',
    bgTo: '#F5E4E6',
    accent: '#B9A9C9',
    ground: '#D4C8D8',
    silhouette: '#463C4E',
    highlight: '#FAF7FC',
    petals: false,
    moon: false,
  },
  'hallway-reunion': {
    bgFrom: '#F7EBD9',
    bgTo: '#F2D8D5',
    accent: '#E0AE9B',
    ground: '#D9BFB3',
    silhouette: '#503C3B',
    highlight: '#FFF9F0',
    petals: false,
    moon: false,
  },
  'bridge-koi': {
    bgFrom: '#E2EEF2',
    bgTo: '#F9EAE6',
    accent: '#9DC4CE',
    ground: '#C7DBD8',
    silhouette: '#455459',
    highlight: '#F7FCFD',
    petals: true,
    moon: false,
  },
  'signing-together': {
    bgFrom: '#E3EEF5',
    bgTo: '#FBE8E4',
    accent: '#A9C8DF',
    ground: '#C9D7E0',
    silhouette: '#424C57',
    highlight: '#F9FCFE',
    petals: false,
    moon: false,
  },
  'festival-glow': {
    bgFrom: '#2F273B',
    bgTo: '#623E4B',
    accent: '#F5BE73',
    ground: '#432D3B',
    silhouette: '#221B29',
    highlight: '#FFE7B3',
    petals: false,
    moon: true,
  },
  'fireworks-night': {
    bgFrom: '#222136',
    bgTo: '#4B3448',
    accent: '#F3B486',
    ground: '#302538',
    silhouette: '#191724',
    highlight: '#FCE2C4',
    petals: false,
    moon: true,
  },
  'golden-sunset': {
    bgFrom: '#FDE7CF',
    bgTo: '#F7C9C5',
    accent: '#F2A985',
    ground: '#E6BDAF',
    silhouette: '#5A3E3B',
    highlight: '#FFF6EB',
    petals: true,
    moon: false,
  },
  'sindhu-portrait-1': {
    bgFrom: '#FCE8EA',
    bgTo: '#F7EFE9',
    accent: '#E39FA8',
    ground: '#EBD3D5',
    silhouette: '#5C4448',
    highlight: '#FFF9FA',
    petals: true,
    moon: false,
  },
  'vihaan-then': {
    bgFrom: '#D9E5F0',
    bgTo: '#EFE8EC',
    accent: '#9AB2CB',
    ground: '#C3CFD9',
    silhouette: '#3E4B59',
    highlight: '#F5F9FC',
    petals: false,
    moon: false,
  },
  'vihaan-now': {
    bgFrom: '#DDECEB',
    bgTo: '#F8EAE6',
    accent: '#9EC2BE',
    ground: '#CAD9D7',
    silhouette: '#3F4F4E',
    highlight: '#F7FBFA',
    petals: true,
    moon: false,
  },
}

export default function PlaceholderArt({
  variant = 'blossom-walk',
  photoKey,
  label,
  compact = false,
  hideHint = false,
}) {
  const uid = useId()
  const palette = SCENE_PALETTES[variant] || SCENE_PALETTES['blossom-walk']
  const gradId = `grad-${uid}`

  return (
    <div className="relative w-full h-full overflow-hidden group select-none">
      <svg
        viewBox="0 0 240 240"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-label={label || `Placeholder for ${photoKey}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.bgFrom} />
            <stop offset="100%" stopColor={palette.bgTo} />
          </linearGradient>
        </defs>

        <rect width="240" height="240" fill={`url(#${gradId})`} />

        {/* Soft atmospheric sun or moon glow */}
        <circle
          cx={palette.moon ? 178 : 172}
          cy={palette.moon ? 56 : 64}
          r={palette.moon ? 22 : 34}
          fill={palette.highlight}
          opacity={palette.moon ? 0.25 : 0.55}
        />
        {palette.moon && (
          <>
            <circle cx="52" cy="44" r="2" fill="#FFE7B3" opacity="0.7" />
            <circle cx="96" cy="30" r="1.5" fill="#FFE7B3" opacity="0.6" />
            <circle cx="132" cy="68" r="1.8" fill="#FFE7B3" opacity="0.65" />
            <circle cx="204" cy="96" r="1.5" fill="#FFE7B3" opacity="0.5" />
            {/* Warm lantern / firework burst */}
            <circle cx="72" cy="78" r="16" fill="none" stroke={palette.accent} strokeWidth="1" strokeDasharray="2 4" opacity="0.75" />
            <circle cx="72" cy="78" r="8" fill="none" stroke={palette.highlight} strokeWidth="1" strokeDasharray="1.5 3" opacity="0.7" />
          </>
        )}

        {/* Distant rolling hills / horizon */}
        <path
          d="M0 175 Q65 148 128 166 T240 162 L240 240 L0 240 Z"
          fill={palette.ground}
          opacity="0.5"
        />
        <path
          d="M0 192 Q85 174 165 190 T240 184 L240 240 L0 240 Z"
          fill={palette.accent}
          opacity="0.22"
        />

        {/* Delicate blossom branch or floral silhouette */}
        {palette.petals && (
          <g opacity="0.72">
            <path
              d="M-8 36 Q48 52 96 28"
              fill="none"
              stroke={palette.silhouette}
              strokeWidth="1.5"
              opacity="0.35"
            />
            <circle cx="24" cy="42" r="9" fill={palette.accent} opacity="0.55" />
            <circle cx="46" cy="44" r="11" fill={palette.highlight} opacity="0.7" />
            <circle cx="64" cy="36" r="8" fill={palette.accent} opacity="0.6" />
            <circle cx="88" cy="28" r="7" fill={palette.highlight} opacity="0.65" />
            <ellipse cx="145" cy="92" rx="4" ry="2.2" transform="rotate(28 145 92)" fill={palette.accent} opacity="0.6" />
            <ellipse cx="118" cy="126" rx="3.2" ry="1.8" transform="rotate(-18 118 126)" fill={palette.highlight} opacity="0.75" />
            <ellipse cx="195" cy="134" rx="3.5" ry="2" transform="rotate(42 195 134)" fill={palette.accent} opacity="0.55" />
          </g>
        )}

        {/* Romantic subtle couple / heart watermark silhouette */}
        <g transform="translate(120, 146)" opacity="0.22">
          <path
            d="M0 20 C0 20 -22 5 -22 -9 C-22 -17 -16 -22 -9 -22 C-4 -22 -1 -19 0 -16 C1 -19 4 -22 9 -22 C16 -22 22 -17 22 -9 C22 5 0 20 0 20 Z"
            fill={palette.silhouette}
          />
        </g>
      </svg>

      {/* Subtle hover indicator so user knows which file name replaces this slot */}
      {!hideHint && photoKey && (
        <div
          className={`absolute inset-x-0 bottom-0 flex items-center justify-center transition-opacity duration-200 pointer-events-none ${
            compact ? 'p-1' : 'p-2'
          } opacity-0 group-hover:opacity-100`}
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-[#3E2B2B]/75 backdrop-blur-xs text-white px-2.5 py-0.5 text-[10px] font-sans-ui tracking-wide shadow-sm">
            <ImagePlus className="w-2.5 h-2.5 shrink-0" />
            <span>{photoKey}</span>
          </span>
        </div>
      )}
    </div>
  )
}
