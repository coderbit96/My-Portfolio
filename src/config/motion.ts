export const motion = {
  preloader: false,
  heroIntro: false,
  navPill: true,
  scrollProgress: true,
  cursor: true,
  aboutScrub: true,
  headingReveal: true,
  skillsMarquee: true,
  projectsStack: true,
  experienceTimeline: true,
  educationFan: true,
  contactMotion: true,
  footerReveal: true,
  sectionGlow: true
} as const;

export type MotionFlag = keyof typeof motion;
