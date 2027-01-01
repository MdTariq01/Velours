export type JournalCategory =
  | 'Letter Writing'
  | 'Relationships'
  | 'Occasions'
  | 'Inspiration'
  | 'Digital Letters'
  | 'Guides';

export const JOURNAL_CATEGORIES: JournalCategory[] = [
  'Letter Writing',
  'Relationships',
  'Occasions',
  'Inspiration',
  'Digital Letters',
  'Guides',
];

export interface JournalSection {
  heading: string;
  paragraphs: string[];
}

export interface JournalArticle {
  slug: string;
  title: string;
  description: string;
  category: JournalCategory;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  featured?: boolean;
  published: boolean;
  excerpt: string;
  sections: JournalSection[];
  ctaLabel: string;
  ctaTo: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'how-to-write-a-heartfelt-letter',
    title: 'How to Write a Heartfelt Letter to Someone Special',
    description:
      'A practical, unhurried guide to writing a personal letter that feels honest, specific, and worth keeping.',
    category: 'Letter Writing',
    publishedAt: '2026-12-20',
    updatedAt: '2027-01-01',
    readingTime: '5 min read',
    featured: true,
    published: true,
    excerpt:
      'The best letters are rarely the most poetic—they are the most specific. Here is how to move past blank-page hesitation and write something someone will actually keep.',
    ctaLabel: 'Write a Letter in Velours',
    ctaTo: '/create',
    sections: [
      {
        heading: 'Start with a specific moment, not a grand summary',
        paragraphs: [
          'Most people freeze at the top of a blank page because they try to summarize an entire relationship in the first sentence. Instead, begin with one small, concrete memory—a quiet coffee, a conversation in the car, or the way they showed up when you needed help.',
          'Specificity is what makes a letter feel unmistakable. When someone reads a detail only the two of you share, they know the words were written for them alone.',
        ],
      },
      {
        heading: 'Say what you usually leave unsaid',
        paragraphs: [
          'In everyday text messages, we stick to logistics and quick reactions. A letter gives you permission to slow down and name what you appreciate: their patience, their humor, or the calm they bring into a room.',
          'You do not need ornate vocabulary. Simple, direct sentences written in your own voice always land deeper than borrowed clichés.',
        ],
      },
      {
        heading: 'Close with warmth and an unhurried sign-off',
        paragraphs: [
          'End by looking forward—whether that means seeing them next week or simply wishing them a peaceful evening. Pair your closing with a personal signature or a small postscript.',
        ],
      },
    ],
  },
  {
    slug: 'things-to-write-to-your-best-friend',
    title: '25 Things You Can Write in a Letter to Your Best Friend',
    description:
      'Thoughtful prompts and honest ideas for writing a letter to your closest friend—from shared memories to quiet gratitude.',
    category: 'Relationships',
    publishedAt: '2026-12-22',
    updatedAt: '2027-01-01',
    readingTime: '6 min read',
    published: true,
    excerpt:
      'We rarely tell our closest friends how much their steadiness means to us. Use these prompts to turn everyday gratitude into a keepsake letter.',
    ctaLabel: 'Explore Friendship Templates',
    ctaTo: '/templates?occasion=Friendship',
    sections: [
      {
        heading: 'Memories that still make you laugh',
        paragraphs: [
          'Recall the trip that went slightly wrong, the inside joke nobody else understands, or the late-night talk that lasted until 2 a.m. Mentioning a shared story immediately brings warmth to the page.',
        ],
      },
      {
        heading: 'What you admire about how they live',
        paragraphs: [
          'Tell them what you notice from the sidelines: how fiercely they care for the people around them, how they stay curious, or how they make ordinary afternoons feel lighter.',
        ],
      },
      {
        heading: 'Gratitude for the seasons they stayed',
        paragraphs: [
          'Acknowledge a difficult month when they checked in without being asked. Naming those quiet moments of loyalty is often the most meaningful part of a friendship letter.',
        ],
      },
    ],
  },
  {
    slug: 'digital-letters-vs-traditional-letters',
    title: 'Digital Letters vs Traditional Letters: Why Both Matter',
    description:
      'How modern digital stationery preserves the ritual, pacing, and emotional weight of a physical letter.',
    category: 'Digital Letters',
    publishedAt: '2026-12-26',
    updatedAt: '2027-01-01',
    readingTime: '4 min read',
    published: true,
    excerpt:
      'Paper and ink have an undeniable magic, but distance and timing often get in the way. Here is how thoughtful digital letters bridge the gap.',
    ctaLabel: 'Try the 3D Envelope Demo',
    ctaTo: '/open/demo',
    sections: [
      {
        heading: 'The ritual of opening matters more than the medium',
        paragraphs: [
          'What separates a letter from a text message is not just paper—it is intention and pacing. A text arrives between notifications; a letter asks the reader to pause.',
          'When a digital letter opens with a wax-sealed envelope, unhurried typography, and personal music or photos, it recreates that same sense of arrival.',
        ],
      },
      {
        heading: 'When distance makes paper impractical',
        paragraphs: [
          'Across time zones or last-minute occasions, a digital letter lets you send something deeply personal immediately—and even pair it with a voice recording or an illustrated bouquet.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-write-a-genuine-apology-letter',
    title: 'How to Write a Genuine Apology Letter',
    description:
      'How to apologize clearly, take responsibility without excuses, and rebuild trust through a thoughtful letter.',
    category: 'Guides',
    publishedAt: '2026-12-28',
    updatedAt: '2027-01-01',
    readingTime: '5 min read',
    published: true,
    excerpt:
      'A real apology letter is not about defending your intentions—it is about showing the other person that you understand the impact of your actions.',
    ctaLabel: 'Choose a Minimal Template',
    ctaTo: '/templates?occasion=Apology',
    sections: [
      {
        heading: 'Name what happened without softening it',
        paragraphs: [
          'Avoid phrases like "I am sorry if you felt..." Instead, state clearly what you did and why it was wrong. Clarity shows respect.',
        ],
      },
      {
        heading: 'Leave out the excuses',
        paragraphs: [
          'Even if you were stressed or misunderstood, adding "but" undoes the apology. Save explanations for later, if the other person asks for them.',
        ],
      },
      {
        heading: 'Give them space to respond in their own time',
        paragraphs: [
          'Close by letting them know you value the relationship and will respect whatever pace they need.',
        ],
      },
    ],
  },
  {
    slug: 'birthday-letter-ideas-that-feel-personal',
    title: 'Birthday Letter Ideas That Feel Personal',
    description:
      'Move beyond generic birthday wishes with personal letter ideas, keepsake prompts, and floral pairings.',
    category: 'Occasions',
    publishedAt: '2026-12-30',
    updatedAt: '2027-01-01',
    readingTime: '4 min read',
    published: true,
    excerpt:
      'A birthday card with a signature is nice, but a personal letter—especially paired with their favorite flowers—becomes the gift they remember.',
    ctaLabel: 'Create a Birthday Bouquet',
    ctaTo: '/bouquet/create',
    sections: [
      {
        heading: 'Reflect on who they were this past year',
        paragraphs: [
          'Mention one thing they overcame, learned, or built over the last twelve months. People love being seen for their quiet growth.',
        ],
      },
      {
        heading: 'Pair your words with a small visual keepsake',
        paragraphs: [
          'Attach a favorite photo, a song that reminds you of them, or an illustrated bouquet arranged in their favorite colors.',
        ],
      },
    ],
  },
];
