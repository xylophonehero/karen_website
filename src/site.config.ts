/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — edit this one file to change almost everything on the page
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  url: 'https://karenworrall.co.uk',
  title: 'Karen Worrall — Cruise Ship Karen',
  description:
    'Writer, traveller and cruise-ship storyteller. Join the mailing list for the book, read chapter previews, and vote on what gets built next.',
  /** Shown when someone shares the page */
  ogImage: '/og-image.png',
};

export const profile = {
  name: 'Karen Worrall',
  handle: '@cruiseshipkaren',
  avatar: '/avatar.svg',
  bio: 'Stories from a life at sea. The book is coming — join the crew below and help decide what I make next. ⚓️',
  /** Small badge under the name */
  location: 'Somewhere on the ocean 🌊',
};

/**
 * Social icon row. Supported icons: instagram, facebook, tiktok, youtube,
 * x, threads, patreon, goodreads, email, globe
 */
export const socials: { icon: string; label: string; href: string }[] = [
  { icon: 'instagram', label: 'Instagram', href: 'https://instagram.com/cruiseshipkaren' },
  { icon: 'facebook', label: 'Facebook', href: 'https://facebook.com/cruiseshipkaren' },
  { icon: 'tiktok', label: 'TikTok', href: 'https://tiktok.com/@cruiseshipkaren' },
  { icon: 'youtube', label: 'YouTube', href: 'https://youtube.com/@cruiseshipkaren' },
  { icon: 'patreon', label: 'Patreon', href: 'https://patreon.com/cruiseshipkaren' },
  { icon: 'email', label: 'Email', href: 'mailto:hello@karenworrall.co.uk' },
];

/**
 * Linktree-style link buttons, top to bottom.
 *  - `highlight: true` gives a link the big animated "featured" style
 *  - `icon` uses the same icon set as socials, plus: book, anchor, map,
 *    video, sparkles, pen
 *  - `note` renders small text under the label
 */
export const links: {
  label: string;
  href: string;
  icon?: string;
  note?: string;
  highlight?: boolean;
}[] = [
  {
    label: 'Join the mailing list for the book',
    href: '#mailing-list',
    icon: 'book',
    note: 'Be first to hear about the launch + get a free chapter',
    highlight: true,
  },
  {
    label: 'Read a chapter preview',
    href: '#chapter-preview',
    icon: 'pen',
    note: 'A taste of life below deck',
  },
  {
    label: 'Patreon — behind-the-scenes & extra chapters',
    href: 'https://patreon.com/cruiseshipkaren',
    icon: 'patreon',
    note: 'Early access, bonus stories and port diaries',
  },
  {
    label: 'Vote on what I build next',
    href: '#build-together',
    icon: 'sparkles',
    note: 'Port guides? Live webinar? You decide',
  },
];

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  MAILING LIST
 * ─────────────────────────────────────────────────────────────────────────
 * The signup form POSTs the visitor's email to `action` as form data
 * (field name `email`). Point it at your provider's form endpoint:
 *
 *   Buttondown   https://buttondown.email/api/emails/embed-subscribe/YOUR_USER
 *   MailerLite   your embedded-form action URL
 *   Mailchimp    your embedded-form action URL (field name may be EMAIL —
 *                set `emailFieldName` accordingly)
 *   n8n / Make   a webhook URL that stores the address
 *
 * Until you set a real endpoint, leave `action` empty: the form falls back
 * to opening an email draft to `fallbackEmail` so no signup is ever lost.
 */
export const mailingList = {
  action: '',
  emailFieldName: 'email',
  fallbackEmail: 'hello@karenworrall.co.uk',
  heading: 'Get the book news first',
  blurb:
    'No spam, just the good stuff: launch news, a free preview chapter, and the occasional dispatch from sea.',
  buttonText: 'Count me in',
  successMessage: "Welcome aboard! You're on the list. 🛳️",
};

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  "HELP BUILD THIS SITE" — feature voting + open suggestions
 * ─────────────────────────────────────────────────────────────────────────
 * Votes and suggestions are POSTed as JSON to `endpoint`:
 *   vote        { "type": "vote", "feature": "<id>", "page": "<url>" }
 *   suggestion  { "type": "suggestion", "text": "...", "email": "...", "page": "<url>" }
 *
 * Any of these work as an endpoint:
 *   - a Formspree form URL          (easiest, free tier is fine)
 *   - an n8n / Make / Zapier webhook (drop rows into a Google Sheet)
 *   - a Netlify/Cloudflare function you add later
 *
 * If `endpoint` is empty the section still works: votes are remembered in
 * the visitor's browser and suggestions fall back to an email draft.
 */
export const buildTogether = {
  endpoint: '',
  fallbackEmail: 'hello@karenworrall.co.uk',
  heading: 'Help build this site',
  blurb:
    "This page grows in whatever direction you point it. Vote for what you'd use most, or suggest something I haven't thought of.",
  features: [
    {
      id: 'port-guides',
      title: 'Port guides',
      description: 'Crew-eye-view guides to ports: what to see, skip, and eat in a few hours ashore.',
      emoji: '🗺️',
    },
    {
      id: 'live-webinar',
      title: 'Live webinar / Q&A',
      description: 'A live session on cruise-ship life — ask me anything, stories included.',
      emoji: '🎥',
    },
    {
      id: 'physical-book',
      title: 'Physical book',
      description: 'A printed edition you can hold, dog-ear and lend to a friend.',
      emoji: '📖',
    },
    {
      id: 'chapter-previews',
      title: 'More chapter previews',
      description: 'More early chapters published here before the book comes out.',
      emoji: '✍️',
    },
    {
      id: 'patreon-extras',
      title: 'Patreon extras',
      description: 'Bonus chapters, port diaries and behind-the-scenes content on Patreon.',
      emoji: '💛',
    },
  ],
};

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  CHAPTER PREVIEW
 * ─────────────────────────────────────────────────────────────────────────
 */
export const chapterPreview = {
  heading: 'Chapter preview',
  chapterTitle: 'Chapter One — Muster Stations',
  excerpt: [
    'Nobody tells you that a cruise ship hums. Not the engines — those you expect — but the ship itself, a low constant note you stop hearing after the first week and can never un-hear when you go home.',
    'I joined in Southampton on a Tuesday, with one suitcase, a contract I had read exactly once, and a lanyard that would open some doors and, more importantly, refuse to open others.',
    'This is the story of the doors it opened.',
  ],
  /** Shown after the excerpt */
  cta: {
    text: 'Want the rest of the chapter? It goes to the mailing list first.',
    buttonText: 'Send me the full chapter',
    href: '#mailing-list',
  },
};
