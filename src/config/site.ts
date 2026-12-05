export const siteConfig = {
  name: "Socia",
  tagline: "All Your Socials. One Workspace.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://socia.app",
  title: "Socia — All Your Socials. One Workspace.",
  description:
    "Socia is an all-in-one social media management platform that enables businesses and teams to connect their social accounts, create and schedule content, manage customer conversations, and collaborate from one centralized workspace.",
  longDescription:
    "Manage your entire social media presence from one place. Connect multiple social accounts, publish and schedule content, respond to customer messages through a unified inbox, manage comments, collaborate with your team, and track performance without switching between platforms.",
  keywords: [
    "social media management",
    "social media scheduler",
    "social media publishing tool",
    "content calendar",
    "unified social inbox",
    "social media management for agencies",
    "Facebook and Instagram scheduling",
    "social media collaboration",
  ],
  locale: "en_US",
  themeColor: "#0B0C10",
} as const;

export const routes = {
  home: "/",
  login: "/login",
  signup: "/signup",
  forgotPassword: "/forgot-password",
  resetPassword: "/reset-password",
  /** Target of the link in the verification email (the backend's APP_URL + this path). */
  verifyEmail: "/verify-email",
  /** Signed-in home: where login lands and the app logo links (the Create post calendar). */
  app: "/publishing",
  /** App sections from the product navigation; screens not built yet (see `ready` in components/Sidebar). */
  accounts: "/accounts",
  /** Publishing calendar, with the "Create post" composer. */
  createPost: "/publishing",
  scheduledPosts: "/publishing/scheduled",
  drafts: "/publishing/drafts",
  publishedPosts: "/publishing/published",
  calendar: "/calendar",
  inbox: "/inbox",
  comments: "/comments",
  analytics: "/publishing/analytics",
  aiAssistant: "/ai",
  team: "/team",
  settings: "/settings",
  /** Marketing pages not built yet. */
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;

/** Landing page header navigation (in-page anchors). */
export const navLinks = [
  { label: "Publishing", href: "#publishing" },
  { label: "Inbox", href: "#inbox" },
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#teams" },
  { label: "Pricing", href: "#pricing" },
] as const;
