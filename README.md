# Rothanak & Phina — Love Story Website

A romantic, interactive React + Tailwind CSS storybook page featuring:
- **Sealed Envelope Letter** — Tap the crimson wax seal to unfold the letter
- **Hero Section** — Couple calligraphy names, scroll action, and portrait frame
- **6-Chapter Timeline** — Expandable memory notes and clickable tilted Polaroids
- **The Phina He Knows** — Interactive stacked Polaroid card deck
- **And Rothanak** — Draggable before/after photo comparison slider
- **Our Promises** — Interactive Promise Jar that draws new notes
- **What I Keep Close** — Interactive gold heart locket and twin keepsake heart frames

## Running Locally

```bash
npm install
npm run dev
```

## Adding Your Own Images

You have two effortless ways to add photos:

### Option 1: Drop images into `src/assets/photos/` (No code changes needed)
Place `.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif` files into `src/assets/photos/` using the matching slot name:
- `hero.jpg`
- `chapter-1-a.jpg`, `chapter-1-b.jpg` ... through `chapter-6-a.jpg`, `chapter-6-b.jpg`
- `phina-1.jpg` ... `phina-4.jpg`
- `rothanak-before.jpg`, `rothanak-after.jpg`
- `locket-left.jpg`, `locket-right.jpg`

### Option 2: Edit `src/data/storyData.js`
Set the `image` field on any photo entry (e.g. `image: '/images/my-photo.jpg'` or an image URL), and customize any titles, notes, names, or promises in `src/data/storyData.js`.
