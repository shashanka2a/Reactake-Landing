import { type DeviceOS, type DeviceOrientation } from '../components/PhoneFrame'
import { type MobileLayout, type MobileSceneMedia, type Point } from '../components/MobileCanvas'

export const MEDIA = {
  // Everyday mobile creators (zero bulky headsets, zero podcast mics)
  creatorLina: '/media/social-facecam.jpg', // Sunlit living room, cream knit sweater
  creatorHannah: '/media/creator-laugh.jpg', // Warm natural laugh selfie, cropped cleanly above mic
  creatorDavid: '/media/tutorial-facecam.jpg', // Bright apartment table, glasses, casual mock-neck

  // Context-specific mobile footage
  reelCoffee: '/media/social-source.jpg', // Vertical 9:16 espresso pour-over
  skateClip: '/media/youtube-source.jpg', // Golden-hour downtown skateboard trick
  concertClip: '/media/concert-clip.jpg', // Live indie rock concert stage
  rallyGame: '/media/gaming-source.jpg', // Sci-fi canyon rally mobile game
  driftGame: '/media/drift-gameplay.jpg', // Rain-slicked switchback mobile drift game
  photoApp: '/media/tutorial-source.jpg', // Minimal dark-mode mobile photo-grading app UI
} as const

export interface HeroMobileScenario extends MobileSceneMedia {
  shortLabel: string
  category: string
  caption: string
  os: DeviceOS
  orientation: DeviceOrientation
  layout: MobileLayout
  /** Secondary depth-layered phone behind/beside main phone */
  companion: {
    os: DeviceOS
    orientation: DeviceOrientation
    layout: MobileLayout
    scene: MobileSceneMedia
  }
}

export const HERO_SCENARIOS: HeroMobileScenario[] = [
  {
    id: 'hero-reel',
    shortLabel: 'Reel reactions',
    category: 'Vertical Reel reaction',
    caption: 'Record a reaction right over a saved Reel or café clip in one handheld pass.',
    os: 'ios',
    orientation: 'portrait',
    layout: 'floating',
    tag: 'Morning Pour · Reel',
    creatorName: 'Lina',
    motif: 'reel',
    sourceSrc: MEDIA.reelCoffee,
    sourceAlt: 'Vertical smartphone clip of silky milk poured into espresso in morning window light',
    sourcePosition: '50% 52%',
    faceSrc: MEDIA.creatorLina,
    faceAlt: 'Everyday creator smiling warmly in a sunlit living room wearing a cream knit sweater',
    facePosition: '50% 30%',
    seed: 2,
    companion: {
      os: 'android',
      orientation: 'landscape',
      layout: 'floating',
      scene: {
        id: 'hero-comp-game',
        tag: 'Drift Run · Mobile',
        creatorName: 'David',
        motif: 'gameplay',
        sourceSrc: MEDIA.driftGame,
        sourceAlt: 'Arcade drift racing mobile game on a rain-slicked mountain road',
        faceSrc: MEDIA.creatorDavid,
        faceAlt: 'Creator reacting casually from his sunlit apartment',
        facePosition: '50% 28%',
        seed: 5,
      },
    },
  },
  {
    id: 'hero-gameplay',
    shortLabel: 'Gameplay',
    category: 'Mobile gameplay',
    caption: 'Flip sideways for full-screen mobile games with your facecam tucked clear of controls.',
    os: 'android',
    orientation: 'landscape',
    layout: 'floating',
    tag: 'Canyon Rally · 60fps',
    creatorName: 'David',
    motif: 'gameplay',
    sourceSrc: MEDIA.rallyGame,
    sourceAlt: 'Futuristic canyon hover-buggy mobile racing game in warm sunset light',
    sourcePosition: '50% 55%',
    faceSrc: MEDIA.creatorDavid,
    faceAlt: 'Everyday creator commenting casually in a bright minimalist apartment',
    facePosition: '50% 26%',
    seed: 6,
    companion: {
      os: 'ios',
      orientation: 'portrait',
      layout: 'split',
      scene: {
        id: 'hero-comp-reel',
        tag: 'Live Show · Reaction',
        creatorName: 'Hannah',
        motif: 'video',
        sourceSrc: MEDIA.concertClip,
        sourceAlt: 'Live indie rock guitarist silhouetted under warm spotlights',
        faceSrc: MEDIA.creatorHannah,
        faceAlt: 'Creator laughing warmly on her front camera',
        facePosition: '50% 30%',
        seed: 8,
      },
    },
  },
  {
    id: 'hero-youtube',
    shortLabel: 'YouTube',
    category: 'YouTube commentary',
    caption: 'Split your screen cleanly for crisp commentary without hauling out a desk setup.',
    os: 'ios',
    orientation: 'portrait',
    layout: 'split',
    tag: 'Skate Session · Clip',
    creatorName: 'Hannah',
    motif: 'video',
    sourceSrc: MEDIA.skateClip,
    sourceAlt: 'Skateboarder mid-trick over downtown concrete steps at golden hour',
    sourcePosition: '50% 42%',
    faceSrc: MEDIA.creatorHannah,
    faceAlt: 'Everyday creator laughing warmly in natural light on front camera',
    facePosition: '50% 32%',
    seed: 9,
    companion: {
      os: 'android',
      orientation: 'landscape',
      layout: 'floating',
      scene: {
        id: 'hero-comp-app',
        tag: 'Grade App · Tip',
        creatorName: 'Lina',
        motif: 'tutorial',
        sourceSrc: MEDIA.photoApp,
        sourceAlt: 'Minimal dark-mode mobile photo-editing app interface',
        faceSrc: MEDIA.creatorLina,
        faceAlt: 'Smiling creator explaining a mobile app tip from home',
        facePosition: '50% 30%',
        seed: 3,
      },
    },
  },
]

export interface PlaygroundMobilePreset extends MobileSceneMedia {
  label: string
  defaultOrientation: DeviceOrientation
  defaultLayout: MobileLayout
  defaultCorner: Point
}

export const PLAYGROUND_PRESETS: PlaygroundMobilePreset[] = [
  {
    id: 'pg-reel',
    label: 'Reel',
    defaultOrientation: 'portrait',
    defaultLayout: 'floating',
    defaultCorner: { x: 92, y: 80 },
    tag: 'Morning Pour · Reel',
    creatorName: 'Lina',
    motif: 'reel',
    sourceSrc: MEDIA.reelCoffee,
    sourceAlt: 'Vertical latte art pour-over filmed in natural morning light',
    sourcePosition: '50% 52%',
    faceSrc: MEDIA.creatorLina,
    faceAlt: 'Creator smiling in her sunlit living room',
    facePosition: '50% 30%',
    seed: 2,
  },
  {
    id: 'pg-gameplay',
    label: 'Gameplay',
    defaultOrientation: 'landscape',
    defaultLayout: 'floating',
    defaultCorner: { x: 94, y: 12 },
    tag: 'Canyon Rally · Mobile',
    creatorName: 'David',
    motif: 'gameplay',
    sourceSrc: MEDIA.rallyGame,
    sourceAlt: 'Futuristic canyon racing game captured on phone',
    sourcePosition: '50% 54%',
    faceSrc: MEDIA.creatorDavid,
    faceAlt: 'Creator reacting casually from his apartment table',
    facePosition: '50% 26%',
    seed: 5,
  },
  {
    id: 'pg-youtube',
    label: 'YouTube',
    defaultOrientation: 'portrait',
    defaultLayout: 'split',
    defaultCorner: { x: 8, y: 80 },
    tag: 'Skate Plaza · Reaction',
    creatorName: 'Hannah',
    motif: 'video',
    sourceSrc: MEDIA.skateClip,
    sourceAlt: 'Skateboarder leaping over concrete steps at golden hour',
    sourcePosition: '50% 42%',
    faceSrc: MEDIA.creatorHannah,
    faceAlt: 'Creator laughing on front camera in natural room light',
    facePosition: '50% 32%',
    seed: 7,
  },
  {
    id: 'pg-tutorial',
    label: 'App tutorial',
    defaultOrientation: 'portrait',
    defaultLayout: 'split',
    defaultCorner: { x: 92, y: 12 },
    tag: 'Photo Grade · Guide',
    creatorName: 'David',
    motif: 'tutorial',
    sourceSrc: MEDIA.photoApp,
    sourceAlt: 'Dark-mode mobile color-grading app screen',
    sourcePosition: '50% 50%',
    faceSrc: MEDIA.creatorDavid,
    faceAlt: 'Everyday creator walking through a mobile app setting',
    facePosition: '50% 26%',
    seed: 4,
  },
]

export const WORKFLOW_SCENES = {
  recordScreen: {
    id: 'wf-rec-screen',
    tag: 'Rally Game · Screen',
    creatorName: 'David',
    motif: 'gameplay' as const,
    sourceSrc: MEDIA.rallyGame,
    sourceAlt: 'Mobile canyon rally gameplay recorded on phone screen',
    faceSrc: MEDIA.creatorDavid,
    faceAlt: 'Casual creator recording live commentary from home',
    facePosition: '50% 26%',
    seed: 4,
  },
  recordClip: {
    id: 'wf-rec-clip',
    tag: 'Live Concert · Import',
    creatorName: 'Hannah',
    motif: 'video' as const,
    sourceSrc: MEDIA.concertClip,
    sourceAlt: 'Live indie rock concert clip imported for mobile reaction',
    faceSrc: MEDIA.creatorHannah,
    faceAlt: 'Creator laughing warmly reacting on front camera',
    facePosition: '50% 32%',
    seed: 8,
  },
  editScene: {
    id: 'wf-edit-reel',
    tag: 'Morning Pour · Edit',
    creatorName: 'Lina',
    motif: 'reel' as const,
    sourceSrc: MEDIA.reelCoffee,
    sourceAlt: 'Espresso latte art vertical clip in mobile editor',
    faceSrc: MEDIA.creatorLina,
    faceAlt: 'Creator smiling in warm living-room daylight',
    facePosition: '50% 30%',
    seed: 3,
  },
  exportScene: {
    id: 'wf-export-skate',
    tag: 'Skate Trick · Export',
    creatorName: 'Hannah',
    motif: 'video' as const,
    sourceSrc: MEDIA.skateClip,
    sourceAlt: 'Golden-hour skateboard clip adapting across export ratios',
    faceSrc: MEDIA.creatorHannah,
    faceAlt: 'Creator reacting cleanly in every aspect crop',
    facePosition: '50% 32%',
    seed: 6,
  },
}

export interface MobileUseCase {
  id: string
  index: string
  audience: string
  headline: string
  copy: string
  benefit: string
  os: DeviceOS
  orientation: DeviceOrientation
  layout: MobileLayout
  creatorLabel: string
  setting: string
  sourceSrc: string
  sourceAlt: string
  faceSrc?: string
  faceAlt?: string
  motif: 'reel' | 'gameplay' | 'video' | 'tutorial'
}

export const MOBILE_USE_CASES: MobileUseCase[] = [
  {
    id: 'uc-reels',
    index: '01',
    audience: 'Reel & TikTok creators',
    headline: 'React in the moment—not hours later.',
    copy: 'Pull a vertical clip straight from your library and capture a front-cam take from your couch or favorite café.',
    benefit: 'Portrait 9:16 · Floating PiP',
    os: 'ios',
    orientation: 'portrait',
    layout: 'floating',
    creatorLabel: 'Lina',
    setting: 'Living room · Natural daylight',
    sourceSrc: MEDIA.reelCoffee,
    sourceAlt: 'Vertical café latte art video frame',
    faceSrc: MEDIA.creatorLina,
    faceAlt: 'Everyday woman creator smiling in a sunlit living room',
    motif: 'reel',
  },
  {
    id: 'uc-gamers',
    index: '02',
    audience: 'Mobile gamers',
    headline: 'Save the clutch play with zero thumb clutter.',
    copy: 'Rotate sideways for full-screen mobile gameplay. Tuck your facecam into any open corner clear of controls.',
    benefit: 'Landscape · Corner PiP',
    os: 'android',
    orientation: 'landscape',
    layout: 'floating',
    creatorLabel: 'David',
    setting: 'Apartment desk · Handheld',
    sourceSrc: MEDIA.driftGame,
    sourceAlt: 'Rain-slicked drift racing mobile game screenshot',
    faceSrc: MEDIA.creatorDavid,
    faceAlt: 'Everyday creator reacting from his bright apartment',
    motif: 'gameplay',
  },
  {
    id: 'uc-youtube',
    index: '03',
    audience: 'YouTube commentators',
    headline: 'Give the clip and your reaction equal room.',
    copy: 'Switch into balanced split-screen for breakdowns, first impressions and outdoor clip commentary right on your phone.',
    benefit: 'Portrait · Split-screen',
    os: 'ios',
    orientation: 'portrait',
    layout: 'split',
    creatorLabel: 'Hannah',
    setting: 'Home setup · Front camera',
    sourceSrc: MEDIA.skateClip,
    sourceAlt: 'Downtown golden-hour skateboard trick footage',
    faceSrc: MEDIA.creatorHannah,
    faceAlt: 'Creator laughing warmly on her phone front camera',
    motif: 'video',
  },
  {
    id: 'uc-tutorials',
    index: '04',
    audience: 'App educators',
    headline: 'Walk through apps cleanly—face optional.',
    copy: 'Record crisp touch walkthroughs with clear voice narration when you want viewers focused purely on the interface.',
    benefit: 'Portrait · Touch + Voice',
    os: 'android',
    orientation: 'portrait',
    layout: 'floating',
    creatorLabel: 'Voice-only take',
    setting: 'Mobile app walkthrough',
    sourceSrc: MEDIA.photoApp,
    sourceAlt: 'Minimal dark-mode mobile photo-editing studio interface',
    motif: 'tutorial',
  },
]

export const PRICING_PLANS = [
  {
    id: 'free',
    tag: 'Start free',
    name: 'Free',
    price: '$0',
    note: 'No subscription required',
    summary: 'Capture reactions and explore Reactake layouts directly on your phone.',
    features: [
      'Screen & front-camera recording',
      'Floating facecam and split-screen layouts',
      'Import saved clips to react alongside',
      'Independent voice & clip balance controls',
    ],
    cta: 'Get notified at launch',
    featured: false,
  },
  {
    id: 'pro',
    tag: 'One-time unlock',
    name: 'Lifetime Pro',
    price: 'Pay once',
    note: 'Final price announced at launch',
    summary: 'Skip monthly creator subscriptions with a single one-time purchase.',
    features: [
      'Everything included in Free',
      'One-time payment, zero recurring fees',
      'Full Pro feature list published with app launch',
      'License & update policy confirmed at release',
    ],
    cta: 'Check Pro details',
    featured: true,
  },
] as const

export const FAQ_ITEMS = [
  [
    'When will Reactake be on iOS and Android?',
    'Reactake is built as a native mobile studio for iOS and Android. Store links, minimum OS versions and supported device lists will be shared at launch.',
  ],
  [
    'Can I record any app or mobile game?',
    'Supported devices allow screen capture paired with front-camera video or voice commentary, plus local clip imports. Some DRM-protected streaming apps block system screen recording.',
  ],
  [
    'Do I need a microphone or studio setup?',
    'No. Reactake is designed around your phone’s built-in front camera and mic—or everyday wireless earbuds when you’re out and about.',
  ],
  [
    'Does this preview page access my camera or screen?',
    'Never. Every phone demo on this site runs locally using sample media inside your browser with zero permissions requested.',
  ],
  [
    'Can I adjust framing after recording?',
    'Yes—your source video, facecam and audio are kept separate so you can nudge placement, switch aspect ratios and balance sound without reshooting.',
  ],
] as const
