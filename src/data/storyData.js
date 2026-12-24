/**
 * Central configuration for Rothanak & Phina's love story website.
 *
 * HOW TO ADD YOUR IMAGES:
 * Option 1 (Easiest - no code changes needed):
 *   Drop your images into `src/assets/photos/` using the `photoKey` name
 *   for each slot (for example: `hero.jpg`, `chapter-1-a.png`, `phina-1.webp`).
 *   They will automatically replace the placeholders!
 *
 * Option 2 (Custom path or URL):
 *   Set the `image` property on any item below (for example:
 *   `image: "assets/photos/her_birthday.png"` or an HTTPS image URL).
 */

export const storyConfig = {
  couple: {
    firstName: 'Rothanak',
    secondName: 'Phina',
    initials: 'R + P',
    locketSecretDate: 'Held forever',
    footerNote: 'Made with love, for Rothanak & Phina',
  },

  envelope: {
    eyebrow: 'A letter for you',
    prompt: 'Tap the wax seal to open this letter',
    openPrompt: 'Tap to fold the letter back',
    salutation: 'My dearest Phina,',
    paragraphs: [
      "Merry Christmas Babe, Babe kur oy bos b💜. O thom hz babe tvr ey trov jes kit take care kom kit jrern pek. O jes mnus pises somrab B rhot tus mean rg ey B sl O, B sonya tha future B ng norm O jol rong ka jmuy knea, Babe trov merl thae Pa O eng pg kort kr mean sompeat dea O tvr jea kon laor bos kort Babe.💜",
    ],
    signOff: 'Always yours, Rothanak',
  },

  hero: {
    subtitle:
      'Every story begins somewhere. Ours started quietly, in the spaces between words, and grew into home.',
    ctaLabel: 'Read our story',
    photoKey: 'hero',
    image: 'assets/photos/her_birthday.png',
    alt: 'Rothanak and Phina walking together under cherry blossoms',
    caption: 'Walking side by side under spring blossoms',
  },

  timeline: [
    {
      id: 'first-date',
      title: 'The first date',
      description:
        "Our first date at Mi Hil ❤️ The place where I saw you for the very first time. A simple moment, but one that became a beautiful memory in my heart. I'll always remember the day our story began. 🥰❤️",
      dropdownLabel: 'A quiet memory from then',
      hiddenNote:
        'Even before we knew how to truly listen, those first afternoons left a mark that time could never erase. At Mi Hil, where I saw you for the first time, an ordinary day quietly became one of my most unforgettable memories. ❤️',
      photos: [
        {
          photoKey: 'chapter-1-a',
          image: 'assets/photos/firstDate.png',
          alt: 'First meeting memory',
          caption: 'Where it all quietly began',
          rotate: -3.5,
          aspect: 'landscape',
          artVariant: 'blossom-meet',
        },
        {
          photoKey: 'chapter-1-b',
          image: 'assets/photos/firstDate_2.png',
          alt: 'Childhood notebooks and sunshine',
          caption: 'Pages shared across the desk',
          rotate: 3,
          aspect: 'square',
          artVariant: 'notebook-sunlight',
        },
      ],
    },
    {
      id: 'Valentine Day',
      title: 'Valentine Day',
      description:
        'A day of love, memories, and feelings that words could never fully express. ❤️🌹',
      dropdownLabel: 'The love I still remember',
      hiddenNote:
        'Valentine’s Day was more than just a date on the calendar. It was a moment filled with warmth, shy smiles, and feelings we were still learning to understand. Even as time passed, that day remained a beautiful chapter in my heart—a reminder that some moments may fade from sight, but never from memory. ❤️',
      photos: [
        {
          photoKey: 'valentine-1',
          image: 'assets/photos/valentine_day.png',
          alt: 'Distant seasons passing',
          caption: 'Seasons apart, thoughts nearby',
          rotate: -2.5,
          aspect: 'portrait',
          artVariant: 'Dating',
        },
        {
          photoKey: 'chapter-2-b',
          image: 'assets/photos/valentine_day-2.png',
          alt: '',
          caption: '',
          rotate: 3.5,
          aspect: 'square',
          artVariant: '',
        },
      ],
    },
    {
      id: 'Her Birthday',
      title: 'Her Birthday',
      description:
        '17-03-2026 | The day we began our journey together. Happy birthday to the girl who became one of my happiest memories. ❤️🎂',
      dropdownLabel: 'The beginning of us',
      hiddenNote:
        'On your special day, surrounded by birthday wishes and happiness, something beautiful happened in my life. We started dating, and that day became more than just your birthday—it became the beginning of our story. I was so happy to celebrate your birthday, but even happier to have you by my side. If I could make one wish that day, it would be to create many more beautiful memories with you. Happy birthday, my love. ❤️',
      photos: [
        {
          photoKey: 'her_birthday',
          image: 'src/assets/photos/her_birthday.png',
          alt: 'Reuniting in a sunlit corridor',
          caption: 'Crossing paths again',
          rotate: -3,
          aspect: 'portrait',
          artVariant: '',
        },
        {
          photoKey: 'her_birthday_2',
          image: 'src/assets/photos/her_birthday_2.webp ',
          alt: '',
          caption: '',
          rotate: 2.5,
          aspect: 'wide',
          artVariant: '',
        },
      ],
    },
    {
      id: 'coffee date',
      title: 'Coffee Dating',
      description:
        'Study dating with my girl friend ❤️',
      dropdownLabel: '',
      hiddenNote:
        'But Puk yg kuy yy knea lg😊😍',
      photos: [
        {
          photoKey: 'coffee_date',
          image: 'assets/photos/coffee_date.png',
          alt: '',
          caption: '',
          rotate: -2.5,
          aspect: 'portrait',
          artVariant: 'bridge-koi',
        },
        {
          photoKey: 'coffee_date_2',
          image: 'assets/photos/coffee_date_2.webp',
          alt: '',
          caption: '',
          rotate: 3,
          aspect: 'landscape',
          artVariant: 'signing-together',
        },
      ],
    },
    {
      id: 'Blogs-1',
      title: '',
      description:
        'Story Love',
      dropdownLabel: 'Blogs-1',
      hiddenNote:
        '',
      photos: [
        {
          photoKey: 'blog-1',
          image: 'assets/photos/phina_2.png',
          alt: '',
          caption: '',
          rotate: -3,
          aspect: 'square',
          artVariant: '',
        },
        {
          photoKey: 'blog-1',
          image: 'assets/photos/my_Image.png',
          alt: 'Watching fireworks together',
          caption: 'Side by side in the night',
          rotate: 3.5,
          aspect: 'square',
          artVariant: 'fireworks-night',
        },
      ],
    },

    {
      id: 'Blogs-2',
      title: '',
      description:
        'Story Love',
      dropdownLabel: 'Blogs-2',
      hiddenNote:
        '',
      photos: [
        {
          photoKey: 'blog-2',
          image: 'assets/photos/image_2.png',
          alt: '',
          caption: '',
          rotate: -3,
          aspect: 'square',
          artVariant: '',
        },
        {
          photoKey: 'blog-2',
          image: 'assets/photos/image_3.png',
          alt: 'Watching fireworks together',
          caption: 'Side by side in the night',
          rotate: 3.5,
          aspect: 'square',
          artVariant: 'fireworks-night',
        },
      ],
    },
    
  ],

  sindhuDeck: {
    title: 'The Phina he knows',
    hint: 'Tap photo to see next memory',
    cards: [
      {
        photoKey: 'phina-1',
        image: 'assets/photos/phina_1.png',
        artVariant: 'sindhu-portrait-1',
      },
      {
        photoKey: 'phina-2',
        image: 'assets/photos/phina_2.png',
        artVariant: 'blossom-meet',
      },
      {
        photoKey: 'phina-3',
        image: 'assets/photos/phina_3.png',
        artVariant: 'festival-glow',
      },
      {
        photoKey: 'phina-4',
        image: 'assets/photos/phina_4.png',
        artVariant: 'golden-sunset',
      },
    ],
  },

  vihaanCompare: {
    title: 'And Rothanak',
    hint: 'Drag the slider to compare then & now',
    beforeLabel: 'Then',
    afterLabel: 'Now',
    before: {
      photoKey: 'rothanak-before',
      image: 'assets/photos/my_Image.png',
      artVariant: 'vihaan-then',
    },
    after: {
      photoKey: 'rothanak-after',
      image: 'assets/photos/my_Image_2.png',
      artVariant: 'vihaan-now',
    },
  },

  promises: {
    title: 'Our promises',
    hint: 'Tap the jar for a new promise',
    items: [
      'I will always listen to what you don’t say.',
      'I will keep learning your language, every single day.',
      'No matter how loud the world gets, my hand is always yours to hold.',
      'Even on quiet or rainy evenings, I will walk beside you.',
      'I promise to protect your smile like the rarest light.',
      'Every ordinary day with you is the life I will always choose.',
    ],
  },

  keepClose: {
    title: 'What I keep close',
    locketClosedHint: 'Tap to open locket',
    locketOpenHint: 'Tap to close locket',
    caption: "The part I've held in my heart, always.",
    leftHeart: {
      photoKey: 'locket-left',
      image: 'assets/photos/my_Image_2.png',
      alt: 'Rothanak portrait inside keepsake heart',
      label: 'Rothanak',
      artVariant: 'vihaan-now',
    },
    rightHeart: {
      photoKey: 'locket-right',
      image: 'assets/photos/phina_4.png',
      alt: 'Phina portrait inside keepsake heart',
      label: 'Phina',
      artVariant: 'sindhu-portrait-1',
    },
  },
}
