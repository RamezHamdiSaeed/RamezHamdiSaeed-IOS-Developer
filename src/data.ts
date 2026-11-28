export type IconKey =
  | 'Smartphone'
  | 'Code2'
  | 'Layers'
  | 'Database'
  | 'Cloud'
  | 'Cpu'
  | 'GitBranch'
  | 'TestTube'
  | 'Music'
  | 'CreditCard'
  | 'Radio'
  | 'Activity'
  | 'Wifi'
  | 'Boxes'
  | 'Compass'
  | 'Shield'
  | 'Terminal'
  | 'Zap'
  | 'Workflow'
  | 'ShoppingBag'
  | 'ScanBarcode'
  | 'Film'
  | 'MapPin'
  | 'ExternalLink'
  | 'Github'
  | 'Linkedin'
  | 'Mail'
  | 'Phone';

export interface NavItem {
  label: string;
  href: string;
}

export interface MarqueeChip {
  label: string;
  icon: IconKey;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
}

export interface EducationItem {
  institution: string;
  credential: string;
  details: string;
}

export interface ProjectMockRow {
  label: string;
  meta: string;
  accent?: string;
}

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  organization: string;
  period: string;
  description: string;
  tech: string[];
  buttonLabel: string;
  buttonHref: string;
  buttonExternal: boolean;
  buttonIcon?: IconKey;
  secondaryLink?: {
    label: string;
    href: string;
  };
  /**
   * Optional screenshot overrides for the three visual panels.
   * Leave undefined to render the CSS-generated showcase panels.
   */
  images?: {
    topLeft?: string;
    bottomLeft?: string;
    right?: string;
  };
  visuals: {
    topLeftGradient: string;
    bottomLeftGradient: string;
    rightGradient: string;
    topLeftIcon: IconKey;
    bottomLeftIcon: IconKey;
    topLeftCaption: string;
    bottomLeftCaption: string;
    mockupSubtitle: string;
    mockupRows: ProjectMockRow[];
  };
}

export interface MoreWorkItem {
  title: string;
  description: string;
  href?: string;
}

export const personalData = {
  name: 'Ramez Hamdi',
  shortName: 'ramez',
  initials: 'RH',
  role: 'iOS Developer (Swift, SwiftUI, UIKit, Flutter)',
  location: 'Cairo, Egypt',
  email: 'ramez.hamdi4work@gmail.com',
  phone: '+201092488323',
  phoneDisplay: '+20 109 248 8323',
  siteUrl: 'https://ramez-hamdi-saeed-ios-developer-tmn.vercel.app',
  linkedin: 'https://www.linkedin.com/in/ramez-hamdi',
  github: 'https://github.com/RamezHamdiSaeed',
  cvUrl: '/assets/aistudio/Ramez_Hamdi_Saeed-IOS-CV_e178c6c5.pdf',
  cvPages: ['/assets/cv-page-1.png', '/assets/cv-page-2.png'],
  portrait: '/src/assets/images/ramez_apple_portrait_1795854482585.jpg',
  heroSubtitle:
    'an iOS developer building fast, reliable and beautifully engineered mobile apps',
  aboutText:
    "I'm an iOS developer with 2+ years building and maintaining production apps with clean architecture and scalable codebases. From a gapless crossfade audio engine at E& Egypt to payment SDKs at Fawry and cross-platform apps at Momentum Solutions, I focus on reliable, high-quality mobile experiences. Let's build something great together!",
  aboutPills: ['Cairo, Egypt', '2+ years iOS · 1+ year Flutter', 'ITI Mobile Diploma'],
  contactSubtitle: 'Open to remote iOS and Flutter roles. Say hello.',
  copyright: '© 2026 Ramez Hamdi · Cairo, Egypt',
} as const;

export const navLinks: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const marqueeRowOne: MarqueeChip[] = [
  { label: 'Swift', icon: 'Code2' },
  { label: 'SwiftUI', icon: 'Smartphone' },
  { label: 'UIKit', icon: 'Layers' },
  { label: 'Objective-C', icon: 'Terminal' },
  { label: 'Combine', icon: 'Workflow' },
  { label: 'RxSwift', icon: 'Zap' },
  { label: 'Core Data', icon: 'Database' },
  { label: 'SQLite', icon: 'Database' },
  { label: 'AVAudioEngine', icon: 'Music' },
  { label: 'Xcode Instruments', icon: 'Activity' },
  { label: 'Alamofire', icon: 'Cloud' },
];

export const marqueeRowTwo: MarqueeChip[] = [
  { label: 'Flutter', icon: 'Smartphone' },
  { label: 'Dart', icon: 'Code2' },
  { label: 'Firebase', icon: 'Cloud' },
  { label: 'Pigeon', icon: 'Cpu' },
  { label: 'WebSockets', icon: 'Wifi' },
  { label: 'Clean Architecture', icon: 'Boxes' },
  { label: 'MVVM', icon: 'Layers' },
  { label: 'VIPER', icon: 'Compass' },
  { label: 'SOLID', icon: 'Shield' },
  { label: 'Git & GitHub', icon: 'GitBranch' },
  { label: 'Unit Testing', icon: 'TestTube' },
];

export const services: ServiceItem[] = [
  {
    number: '01',
    title: 'Native iOS Development',
    description:
      'Building production iOS apps with Swift, SwiftUI and UIKit using MVVM, VIPER and Clean Architecture for codebases that stay maintainable.',
  },
  {
    number: '02',
    title: 'Flutter Cross-Platform',
    description:
      'Shipping Android and iOS apps from one Flutter codebase, with native Swift integration through Pigeon platform channels when performance matters.',
  },
  {
    number: '03',
    title: 'Audio & Playback Engineering',
    description:
      'Designing reliable audio layers on AVAudioEngine, including gapless crossfade, autoplay and playback health monitoring.',
  },
  {
    number: '04',
    title: 'Payments & SDK Integration',
    description:
      'Building extensible payment SDKs and payment flows: loyalty, vouchers, single, seamless and prepaid orders, with room for third-party providers.',
  },
  {
    number: '05',
    title: 'APIs, Real-time & Analytics',
    description:
      'REST and WebSocket integrations, live tracking, and validated multi-provider analytics (Firehose, Firebase, Pinpoint).',
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: 'iOS Developer',
    company: 'Systems, E& Egypt (formerly Etisalat Misr)',
    period: 'Jun 2026 – Present',
    location: 'Cairo, Egypt',
    summary:
      'Owner of the native audio player layer of Twist, a production hybrid music streaming app (Flutter + Swift). Built a gapless crossfade engine on a shared AVAudioEngine with dual player nodes, autoplay, and a playback health monitor. Refactored the multi-provider analytics layer (Firehose, Firebase, Pinpoint) into one validated builder. Integrated with Flutter via Pigeon and profiled with Xcode Instruments.',
  },
  {
    role: 'Mobile Apps Developer',
    company: 'Momentum Solutions Co.',
    period: 'Aug 2025 - Jun 2026',
    location: 'Cairo',
    summary:
      'Native iOS (Swift, UIKit/SwiftUI) and Flutter apps for drivers and vendors: AOLC, Shelfy Merch, Luma Tech. WebSockets, map-based tracking, Clean Architecture with Provider.',
  },
  {
    role: 'iOS Developer',
    company: 'Fawry',
    period: 'Jul 2024 - Aug 2025',
    location: 'Smart Village, Giza',
    summary:
      'Native iOS Fawry Pay SDK: loyalty, vouchers and flexible payment flows, plus extensible third-party payment methods. Contributed to the Fawry Business settings module.',
  },
  {
    role: 'Mobile Apps Developer',
    company: 'YourColor',
    period: 'May 2022 - Oct 2022',
    location: 'Zagazig',
    summary:
      'Flutter developer with exposure to wider front-end work (Flutter, Dart, Firebase, GetX).',
  },
];

export const education: EducationItem[] = [
  {
    institution: 'ITI',
    credential: '9-Month Professional Diploma, Mobile Applications Development (Native)',
    details: 'Oct 2023 - Jun 2024 · Ismailia',
  },
  {
    institution: 'Al-Shorouk Academy',
    credential: 'B.Sc. Computer Science',
    details: '2016 - 2020 (graduation project: Excellent)',
  },
];

export const projects: ProjectItem[] = [
  {
    number: '01',
    name: 'Twist Music',
    category: 'Native iOS + Flutter',
    organization: 'Systems, E& Egypt',
    period: 'Jun 2026 – Present',
    description:
      'Production hybrid music streaming app. Owned the native iOS player: gapless crossfade on a shared AVAudioEngine with dual player nodes, autoplay, playback health monitor, unified analytics builder validated across song, radio, podcast and audiobook events.',
    tech: ['Swift', 'AVAudioEngine', 'Flutter', 'Pigeon', 'Firebase', 'Pinpoint'],
    buttonLabel: 'View on App Store',
    buttonHref: 'https://apps.apple.com/eg/app/twist-music-podcast-radio/id1455541837',
    buttonExternal: true,
    buttonIcon: 'ExternalLink',
    secondaryLink: {
      label: 'music.twistmena.com',
      href: 'https://music.twistmena.com',
    },
    visuals: {
      topLeftGradient:
        'linear-gradient(135deg, #0B132B 0%, #1C2541 48%, #5BC0BE 100%)',
      bottomLeftGradient:
        'linear-gradient(145deg, #0B132B 0%, #3A506B 55%, #5BC0BE 100%)',
      rightGradient:
        'linear-gradient(160deg, #0B132B 0%, #1C2541 45%, #3A506B 75%, #5BC0BE 100%)',
      topLeftIcon: 'Music',
      bottomLeftIcon: 'Radio',
      topLeftCaption: 'Gapless AVAudioEngine',
      bottomLeftCaption: 'Dual Player Nodes',
      mockupSubtitle: 'Audio Player · Swift + Pigeon',
      mockupRows: [
        { label: 'Crossfade Engine', meta: '0ms gap', accent: '#5BC0BE' },
        { label: 'Playback Monitor', meta: 'Healthy', accent: '#7CE0DE' },
        { label: 'Analytics Builder', meta: '3 sinks', accent: '#3A506B' },
      ],
    },
  },
  {
    number: '02',
    name: 'Luma Tech',
    category: 'Flutter',
    organization: 'Momentum Solutions',
    period: 'Dec 2025 - Jun 2026',
    description:
      'Cross-platform app for drivers and vendors: real-time order status, live driver tracking, map navigation, vendor monitoring of drivers per order.',
    tech: ['Flutter', 'WebSockets', 'Provider', 'Clean Architecture'],
    buttonLabel: 'Case Study',
    buttonHref: '#contact',
    buttonExternal: false,
    visuals: {
      topLeftGradient:
        'linear-gradient(135deg, #1C2541 0%, #3A506B 52%, #5BC0BE 100%)',
      bottomLeftGradient:
        'linear-gradient(155deg, #0B132B 0%, #1C2541 55%, #3A506B 100%)',
      rightGradient:
        'linear-gradient(150deg, #0B132B 0%, #3A506B 54%, #5BC0BE 100%)',
      topLeftIcon: 'MapPin',
      bottomLeftIcon: 'Wifi',
      topLeftCaption: 'Live Map Navigation',
      bottomLeftCaption: 'WebSocket Order Sync',
      mockupSubtitle: 'Fleet Dispatch · Live View',
      mockupRows: [
        { label: 'Driver Route #412', meta: 'En route', accent: '#5BC0BE' },
        { label: 'Order Socket Stream', meta: 'Live', accent: '#7CE0DE' },
        { label: 'Vendor Dispatch', meta: '14 active', accent: '#3A506B' },
      ],
    },
  },
  {
    number: '03',
    name: 'Shelfy Merch',
    category: 'Native iOS',
    organization: 'Momentum Solutions',
    period: 'Sep 2025 - Dec 2025',
    description:
      'Retail shelf management with barcode scanning, inventory tracking (available, missing, expired, quantities), analytics/reporting and representative attendance.',
    tech: ['Swift', 'UIKit'],
    buttonLabel: 'Case Study',
    buttonHref: '#contact',
    buttonExternal: false,
    visuals: {
      topLeftGradient:
        'linear-gradient(140deg, #0B132B 0%, #2C415C 50%, #5BC0BE 100%)',
      bottomLeftGradient:
        'linear-gradient(135deg, #1C2541 0%, #3A506B 60%, #4BA9A8 100%)',
      rightGradient:
        'linear-gradient(165deg, #0B132B 0%, #1C2541 42%, #3A506B 78%, #5BC0BE 100%)',
      topLeftIcon: 'ScanBarcode',
      bottomLeftIcon: 'Activity',
      topLeftCaption: 'Fast Barcode Capture',
      bottomLeftCaption: 'Shelf Audit Reports',
      mockupSubtitle: 'Retail Ops · UIKit',
      mockupRows: [
        { label: 'SKU Stock Scan', meta: '248 items', accent: '#5BC0BE' },
        { label: 'Expiry & Missing', meta: '4 flagged', accent: '#7CE0DE' },
        { label: 'Rep Attendance', meta: 'Checked in', accent: '#3A506B' },
      ],
    },
  },
  {
    number: '04',
    name: 'Fawry Pay SDK',
    category: 'Native iOS SDK',
    organization: 'Fawry',
    period: 'Jul 2024 - Jul 2025',
    description:
      'Loyalty, vouchers, and flexible payment flows (single, seamless, prepaid orders) with extensible hooks for third-party payment methods.',
    tech: ['Swift', 'UIKit', 'iOS SDK'],
    buttonLabel: 'Case Study',
    buttonHref: '#contact',
    buttonExternal: false,
    visuals: {
      topLeftGradient:
        'linear-gradient(130deg, #0B132B 0%, #3A506B 52%, #5BC0BE 100%)',
      bottomLeftGradient:
        'linear-gradient(150deg, #0B132B 0%, #1C2541 48%, #5BC0BE 100%)',
      rightGradient:
        'linear-gradient(155deg, #0B132B 0%, #1C2541 40%, #3A506B 72%, #5BC0BE 100%)',
      topLeftIcon: 'CreditCard',
      bottomLeftIcon: 'Shield',
      topLeftCaption: 'Modular Checkout SDK',
      bottomLeftCaption: 'Loyalty & Vouchers',
      mockupSubtitle: 'Payment Flows · iOS SDK',
      mockupRows: [
        { label: 'Seamless Order', meta: 'Tokenized', accent: '#5BC0BE' },
        { label: 'Loyalty & Voucher', meta: 'Applied', accent: '#7CE0DE' },
        { label: '3P Provider Hook', meta: 'Extensible', accent: '#3A506B' },
      ],
    },
  },
  {
    number: '05',
    name: 'Trendy',
    category: 'Final Project, ITI',
    organization: 'ITI',
    period: 'Jun 2024',
    description:
      'Mobile commerce app with product browsing, cart, checkout and payment integration, focused on performance and UX.',
    tech: ['Swift', 'Native iOS'],
    buttonLabel: 'View on GitHub',
    buttonHref: personalData.github,
    buttonExternal: true,
    buttonIcon: 'Github',
    visuals: {
      topLeftGradient:
        'linear-gradient(135deg, #1C2541 0%, #3A506B 48%, #5BC0BE 100%)',
      bottomLeftGradient:
        'linear-gradient(145deg, #0B132B 0%, #2B3E59 58%, #5BC0BE 100%)',
      rightGradient:
        'linear-gradient(160deg, #0B132B 0%, #3A506B 52%, #5BC0BE 100%)',
      topLeftIcon: 'ShoppingBag',
      bottomLeftIcon: 'Smartphone',
      topLeftCaption: 'Curated Storefront',
      bottomLeftCaption: 'Smooth Checkout UX',
      mockupSubtitle: 'Commerce · Native Swift',
      mockupRows: [
        { label: 'Catalog Browse', meta: '60fps list', accent: '#5BC0BE' },
        { label: 'Cart Summary', meta: '3 items', accent: '#7CE0DE' },
        { label: 'Express Checkout', meta: 'Verified', accent: '#3A506B' },
      ],
    },
  },
  {
    number: '06',
    name: 'MyCima',
    category: 'Flutter',
    organization: 'YourColor',
    period: 'May 2022 - Oct 2022',
    description:
      'Flutter mobile app built as an early version of the MyCima website.',
    tech: ['Flutter', 'Dart', 'GetX'],
    buttonLabel: 'Case Study',
    buttonHref: '#contact',
    buttonExternal: false,
    visuals: {
      topLeftGradient:
        'linear-gradient(140deg, #0B132B 0%, #1C2541 45%, #5BC0BE 100%)',
      bottomLeftGradient:
        'linear-gradient(155deg, #0B132B 0%, #3A506B 55%, #4CA7A8 100%)',
      rightGradient:
        'linear-gradient(155deg, #0B132B 0%, #1C2541 48%, #3A506B 80%, #5BC0BE 100%)',
      topLeftIcon: 'Film',
      bottomLeftIcon: 'Layers',
      topLeftCaption: 'Media Discovery',
      bottomLeftCaption: 'GetX State Flow',
      mockupSubtitle: 'Streaming Catalog · Flutter',
      mockupRows: [
        { label: 'Featured Releases', meta: 'Updated', accent: '#5BC0BE' },
        { label: 'Watchlist Sync', meta: 'GetX', accent: '#7CE0DE' },
        { label: 'Category Filters', meta: 'Instant', accent: '#3A506B' },
      ],
    },
  },
];

export const moreWork: MoreWorkItem[] = [
  {
    title: 'Ramezify',
    description: 'Spotify-style client built twice: once in SwiftUI, once in Flutter.',
    href: 'https://github.com/RamezHamdiSaeed/Ramezify_SwiftUI',
  },
  {
    title: 'StreamFlix',
    description: 'Netflix-style streaming app in Swift.',
    href: 'https://github.com/RamezHamdiSaeed/StreamFlix',
  },
  {
    title: 'AOLC',
    description: 'Momentum Solutions, technical support and client-requested updates',
    href: 'https://apps.apple.com/us/app/aolc/id6745755066',
  },
  {
    title: 'Fawry Business',
    description: 'Settings module in the native iOS app',
  },
  {
    title: 'Furniture Visualizer',
    description: 'Unity + Vuforia AR graduation project (Al-Shourouk Academy)',
  },
];
