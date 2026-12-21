import { type HeroScene } from '../components/HeroStage'
import { type PlaygroundScene } from '../components/InteractivePlayground'
import { FACECAM_CORNERS, type StudioSceneMedia } from '../components/StudioCanvas'

export const MEDIA = {
  gamingSource: '/media/gaming-source.jpg',
  gamingFacecam: '/media/gaming-facecam.jpg',
  youtubeSource: '/media/youtube-source.jpg',
  youtubeFacecam: '/media/youtube-facecam.jpg',
  socialSource: '/media/social-source.jpg',
  socialFacecam: '/media/social-facecam.jpg',
  tutorialSource: '/media/tutorial-source.jpg',
  tutorialFacecam: '/media/tutorial-facecam.jpg',
  concertClip: '/media/concert-clip.jpg',
  reactCreator: '/media/react-creator.jpg',
  driftGameplay: '/media/drift-gameplay.jpg',
  gamerCreator: '/media/gamer-creator.jpg',
  reviewerCreator: '/media/reviewer-creator.webp',
} as const

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'hero-gaming',
    shortLabel: 'Gaming',
    category: 'Gaming commentary',
    summary: 'Capture live canyon rally gameplay with an anchored corner facecam.',
    tag: 'Canyon Rally · Live',
    sourceLabel: 'Screen capture · 60 fps',
    creatorHandle: '@milesplays',
    badge: '16:9 · Floating PiP',
    orientation: 'landscape',
    motif: 'gaming',
    sourceSrc: MEDIA.gamingSource,
    sourceAlt: 'Futuristic desert canyon rally hover-buggy kicking up golden dust in gameplay capture',
    sourcePosition: '50% 56%',
    faceSrc: MEDIA.gamingFacecam,
    faceAlt: 'Male gaming creator wearing matte-black headphones reacting intently in a warm dark studio',
    facePosition: '50% 30%',
    seed: 1,
  },
  {
    id: 'hero-youtube',
    shortLabel: 'YouTube',
    category: 'YouTube reactions',
    summary: 'Import a clip and keep your live mic commentary crisp and balanced.',
    tag: 'Skate Session · Reaction',
    sourceLabel: 'Imported clip · Golden hour',
    creatorHandle: '@hannahreacts',
    badge: '16:9 · Broadcast Mic',
    orientation: 'landscape',
    motif: 'video',
    sourceSrc: MEDIA.youtubeSource,
    sourceAlt: 'Skateboarder mid-air executing a trick over sunlit downtown concrete steps',
    sourcePosition: '50% 42%',
    faceSrc: MEDIA.youtubeFacecam,
    faceAlt: 'Woman YouTube creator laughing warmly beside a dynamic broadcast microphone',
    facePosition: '50% 26%',
    seed: 4,
  },
  {
    id: 'hero-social',
    shortLabel: 'Vertical',
    category: 'Social reactions',
    summary: 'Frame vertical feeds with balanced split-screen focus built for thumbs.',
    tag: 'Morning Pour · Reel',
    sourceLabel: 'Vertical source · 9:16',
    creatorHandle: '@linamakes',
    badge: '9:16 · Split-Screen',
    orientation: 'portrait',
    motif: 'social',
    sourceSrc: MEDIA.socialSource,
    sourceAlt: 'Close-up vertical shot of silky steamed milk poured into espresso in morning window light',
    sourcePosition: '50% 52%',
    faceSrc: MEDIA.socialFacecam,
    faceAlt: 'Young woman creator wearing wireless earbuds smiling warmly in a sunlit ivory apartment',
    facePosition: '50% 32%',
    seed: 7,
  },
]

export const PLAYGROUND_SCENES: PlaygroundScene[] = [
  {
    id: 'pg-gameplay',
    label: 'Gameplay',
    description: 'High-contrast action frame with facecam tucked clear of game controls.',
    icon: 'gamepad',
    recommendedLayout: 'floating',
    recommendedCorner: FACECAM_CORNERS[0].point,
    tag: 'Gameplay · Canyon Run',
    sourceLabel: 'Live screen · Canyon Rally',
    creatorHandle: '@milesplays',
    motif: 'gaming',
    sourceSrc: MEDIA.gamingSource,
    sourceAlt: 'Futuristic canyon hover-buggy racing game screenshot',
    sourcePosition: '50% 55%',
    faceSrc: MEDIA.gamingFacecam,
    faceAlt: 'Focused male gamer reacting in studio headphones',
    facePosition: '50% 30%',
    seed: 2,
  },
  {
    id: 'pg-reaction',
    label: 'Video reaction',
    description: 'React to imported clips with clean framing and zero clutter over the subject.',
    icon: 'video',
    recommendedLayout: 'split',
    recommendedCorner: FACECAM_CORNERS[1].point,
    tag: 'Reaction · Street Skate',
    sourceLabel: 'Imported video · Downtown Plaza',
    creatorHandle: '@hannahreacts',
    motif: 'video',
    sourceSrc: MEDIA.youtubeSource,
    sourceAlt: 'Skateboarder mid-trick over concrete steps at golden hour',
    sourcePosition: '50% 42%',
    faceSrc: MEDIA.youtubeFacecam,
    faceAlt: 'Expressive woman reaction creator laughing with studio mic',
    facePosition: '50% 28%',
    seed: 5,
  },
  {
    id: 'pg-tutorial',
    label: 'App tutorial',
    description: 'Walk through dark-mode UI tools with calm side-by-side or floating commentary.',
    icon: 'app',
    recommendedLayout: 'spotlight',
    recommendedCorner: FACECAM_CORNERS[3].point,
    tag: 'Tutorial · Color Grading',
    sourceLabel: 'App capture · Grade Studio UI',
    creatorHandle: '@davidbuilds',
    motif: 'tutorial',
    sourceSrc: MEDIA.tutorialSource,
    sourceAlt: 'Dark-mode mobile color-grading app UI with geometric color wheels and tone curve',
    sourcePosition: '50% 50%',
    faceSrc: MEDIA.tutorialFacecam,
    faceAlt: 'Product designer wearing tortoiseshell glasses explaining an app tutorial',
    facePosition: '50% 26%',
    seed: 8,
  },
]

export const RECORD_SCENES: { gameplay: StudioSceneMedia; imported: StudioSceneMedia } = {
  gameplay: {
    id: 'rec-gameplay',
    tag: 'Live Screen · Rally',
    sourceLabel: 'Canyon Rally · Mobile screen',
    creatorHandle: '@milesplays',
    motif: 'gaming',
    sourceSrc: MEDIA.gamingSource,
    sourceAlt: 'Desert canyon rally gameplay captured alongside facecam',
    faceSrc: MEDIA.gamingFacecam,
    faceAlt: 'Gamer wearing studio headphones reacting live',
    seed: 3,
  },
  imported: {
    id: 'rec-imported',
    tag: 'Imported · Night Drift',
    sourceLabel: 'Drift Replay · Imported clip',
    creatorHandle: '@kaiafps',
    motif: 'gaming',
    sourceSrc: MEDIA.driftGameplay,
    sourceAlt: 'Carbon coupe drifting across rain-slicked mountain switchback at dusk',
    faceSrc: MEDIA.gamerCreator,
    faceAlt: 'Esports player wearing matte-black headset reacting to imported replay',
    seed: 6,
  },
}

export const EDITOR_SCENES: StudioSceneMedia[] = [
  {
    id: 'edit-tutorial',
    tag: 'Tutorial · Grade UI',
    sourceLabel: 'Color-grading walkthrough',
    creatorHandle: '@davidbuilds',
    motif: 'tutorial',
    sourceSrc: MEDIA.tutorialSource,
    sourceAlt: 'Color-grading app interface with S-curve graph and vermilion sliders',
    faceSrc: MEDIA.tutorialFacecam,
    faceAlt: 'Product designer narrating app walkthrough',
    seed: 5,
  },
  {
    id: 'edit-youtube',
    tag: 'Reaction · Skate',
    sourceLabel: 'Downtown plaza clip',
    creatorHandle: '@hannahreacts',
    motif: 'video',
    sourceSrc: MEDIA.youtubeSource,
    sourceAlt: 'Skateboarder flipping over sunlit stairs',
    faceSrc: MEDIA.youtubeFacecam,
    faceAlt: 'Creator reacting with broadcast mic',
    seed: 2,
  },
]

export const EXPORT_SCENES: StudioSceneMedia[] = [
  {
    id: 'exp-reaction',
    tag: 'Reaction · Skate',
    sourceLabel: 'Skate trick reaction',
    creatorHandle: '@hannahreacts',
    motif: 'video',
    sourceSrc: MEDIA.youtubeSource,
    sourceAlt: 'Skateboarder mid-air trick in sunlit plaza',
    faceSrc: MEDIA.youtubeFacecam,
    faceAlt: 'YouTube creator reacting warmly',
    seed: 4,
  },
  {
    id: 'exp-gaming',
    tag: 'Gaming · Rally',
    sourceLabel: 'Canyon rally run',
    creatorHandle: '@milesplays',
    motif: 'gaming',
    sourceSrc: MEDIA.gamingSource,
    sourceAlt: 'Sci-fi rally hover-buggy game capture',
    faceSrc: MEDIA.gamingFacecam,
    faceAlt: 'Male gamer reacting with headphones',
    seed: 1,
  },
  {
    id: 'exp-tutorial',
    tag: 'Tutorial · Grade UI',
    sourceLabel: 'App workflow walkthrough',
    creatorHandle: '@davidbuilds',
    motif: 'tutorial',
    sourceSrc: MEDIA.tutorialSource,
    sourceAlt: 'Minimal dark-mode photo-grading UI capture',
    faceSrc: MEDIA.tutorialFacecam,
    faceAlt: 'Designer explaining app settings',
    seed: 8,
  },
]

export interface UseCaseEntry {
  id: 'reactions' | 'gamers' | 'educators' | 'reviewers'
  index: string
  audience: string
  headline: string
  description: string
  compositionLabel: string
  ratioLabel: '16:9' | '9:16'
  creatorName: string
  creatorRole: string
  highlights: string[]
  sourceKind: 'photo' | 'diagram-ui' | 'hardware-app-ui'
  sourceSrc?: string
  sourceAlt?: string
  faceSrc: string
  faceAlt: string
  layout: 'floating' | 'split'
  corner: 'bl' | 'br' | 'tr'
}

export const USE_CASES: UseCaseEntry[] = [
  {
    id: 'reactions',
    index: '01',
    audience: 'Reaction creators',
    headline: 'Keep the moment wide open while your reaction lands.',
    description:
      'Import performances, viral clips or trailers and anchor your facecam clear of the focal action. Balance voiceover peaks against loud stage audio without re-exporting twice.',
    compositionLabel: 'Floating PiP · 16:9',
    ratioLabel: '16:9',
    creatorName: 'Theo M.',
    creatorRole: 'Music & Culture Commentary',
    highlights: ['Source + mic on separate tracks', 'Drag facecam clear of stage lights'],
    sourceKind: 'photo',
    sourceSrc: MEDIA.concertClip,
    sourceAlt: 'Live indie rock guitarist jumping mid-riff against vermilion stage spotlights',
    faceSrc: MEDIA.reactCreator,
    faceAlt: 'Bearded reaction creator wearing headphones and laughing amazed near a studio mic',
    layout: 'floating',
    corner: 'bl',
  },
  {
    id: 'gamers',
    index: '02',
    audience: 'Gamers',
    headline: 'Every drift, clutch play and live callout in one clean pass.',
    description:
      'Keep your HUD and action lane unobstructed while capturing responsive facecam commentary. Pull your corner cam to whichever side stays quietest for each title.',
    compositionLabel: 'Corner PiP · 16:9',
    ratioLabel: '16:9',
    creatorName: 'Kaia R.',
    creatorRole: 'Racing & Competitive Streams',
    highlights: ['Low-clutter corner anchoring', 'Quick vertical re-crop for highlight clips'],
    sourceKind: 'photo',
    sourceSrc: MEDIA.driftGameplay,
    sourceAlt: 'Carbon coupe drifting along a wet twilight mountain hairpin with glowing taillights',
    faceSrc: MEDIA.gamerCreator,
    faceAlt: 'Focused woman esports player wearing matte-black headset with boom mic',
    layout: 'floating',
    corner: 'tr',
  },
  {
    id: 'educators',
    index: '03',
    audience: 'Educators',
    headline: 'Walk through real workflows with your presence intact.',
    description:
      'Record interactive diagrams, slide decks or mobile apps side-by-side with clear narration. Viewers follow the cursor and your explanation at the same glance.',
    compositionLabel: 'Sidecar Split · 16:9',
    ratioLabel: '16:9',
    creatorName: 'David K.',
    creatorRole: 'Product Design Instructor',
    highlights: ['Balanced screen & presenter split', 'Crisp readable framing for UI lessons'],
    sourceKind: 'diagram-ui',
    faceSrc: MEDIA.tutorialFacecam,
    faceAlt: 'Product design educator wearing tortoiseshell glasses speaking calmly in bright studio',
    layout: 'split',
    corner: 'br',
  },
  {
    id: 'reviewers',
    index: '04',
    audience: 'Product reviewers',
    headline: 'Demo hardware companions and apps right from your pocket.',
    description:
      'Show every dial, menu and live sound check as you react candidly in portrait mode. Ready to share vertically without rebuilding the timeline in another editor.',
    compositionLabel: 'Vertical Split · 9:16',
    ratioLabel: '9:16',
    creatorName: 'Sam O.',
    creatorRole: 'Mobile Hardware & App Reviews',
    highlights: ['Native 9:16 vertical stack', 'Separate commentary & device audio'],
    sourceKind: 'hardware-app-ui',
    faceSrc: MEDIA.reviewerCreator,
    faceAlt: 'Tech reviewer wearing silver studio headphones smiling warmly during a product review',
    layout: 'split',
    corner: 'br',
  },
]

export const COMPATIBILITY_ITEMS = [
  { label: 'Mobile Studio', detail: 'iOS & Android specs at launch' },
  { label: 'Screen + Facecam', detail: 'Dual-stream capture' },
  { label: 'Clip Import', detail: 'React to local videos' },
  { label: 'Web Playground', detail: 'Try framing right here' },
] as const

export const PRICING_PLANS = [
  {
    id: 'free',
    tier: 'Starter',
    name: 'Free',
    price: '$0',
    cadence: 'Free to start',
    summary: 'Everything you need to capture clean screen + facecam takes and test every layout.',
    features: [
      { text: 'Screen and facecam recording', included: true },
      { text: 'Floating, split-screen & sidecar layouts', included: true },
      { text: 'Local clip import for reactions', included: true },
      { text: 'Independent facecam & audio tracks', included: true },
      { text: 'Multi-format framing previews (9:16, 16:9, 1:1)', included: true },
      { text: 'Pro unlock extras (details at launch)', included: false },
    ],
    cta: 'Get Reactake Free',
    featured: false,
  },
  {
    id: 'pro',
    tier: 'One-time unlock',
    name: 'Lifetime Pro',
    price: 'Pay once',
    cadence: 'Price announced at launch',
    summary: 'Built for creators who hate recurring subscriptions. One purchase, yours to keep.',
    features: [
      { text: 'Everything included in Free', included: true },
      { text: 'Single one-time payment model', included: true },
      { text: 'Zero monthly or annual subscription', included: true },
      { text: 'Full Pro feature list confirmed at launch', included: true },
      { text: 'Direct store availability notice when live', included: true },
      { text: 'Update & license terms published at launch', included: true },
    ],
    cta: 'Check Pro availability',
    featured: true,
  },
] as const

export const FAQ_ITEMS = [
  [
    'Which devices and OS versions are supported?',
    'Reactake is built as a mobile recording studio. Exact supported devices, minimum OS versions and store links will be published alongside the app release.',
  ],
  [
    'What can I capture with Reactake?',
    'You can record your screen alongside live facecam commentary on supported devices, or import a local clip and record your reaction next to it. Note that DRM-protected apps may restrict screen capture at the OS level.',
  ],
  [
    'Does this website access my camera, microphone or screen?',
    'No. Every preview, waveform and timeline interaction on this page uses bundled sample assets inside your browser. Zero permissions are requested.',
  ],
  [
    'Are screen, facecam and audio kept separate after recording?',
    'Yes—the workflow is designed around independent tracks so you can reposition your facecam, switch aspect ratios and balance commentary against source audio non-destructively.',
  ],
  [
    'What export resolutions and formats will be available?',
    'This page demonstrates 9:16 vertical, 16:9 widescreen and 1:1 square reframing. Confirmed output resolutions, frame rates and codec options will ship with the app listing.',
  ],
] as const
