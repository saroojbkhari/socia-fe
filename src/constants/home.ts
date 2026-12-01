import { routes } from "@/config/site";
import type { IAudience, IPricingPlan, ISecurityPoint } from "@/typings/content";

/**
 * Landing page copy and the sample content drawn in its product mockups.
 * Mockup data is illustrative only (a fictional coffee shop); it is never used by the app.
 */

export const publishingPoints = [
  "Per-platform captions, media formats and previews",
  "Drafts, duplicates and edits to scheduled posts",
  "Month, week and day views with platform, account and status filters",
  "Live publishing status, with clear errors and retries",
];

export type CalendarPost = {
  platforms: string;
  label: string;
  title: string;
  status: "scheduled" | "published" | "review" | "failed" | "draft";
  /** ghost = where a dragged post came from; dragging = the post mid-drag. */
  variant?: "ghost" | "dragging";
};

type CalendarDay = { date: number; outside?: boolean; today?: boolean; dropTarget?: boolean; post?: CalendarPost };

const s = (platforms: string, label: string, title: string): CalendarPost => ({ platforms, label, title, status: "scheduled" });

/** December 2026, Monday first. */
export const calendarWeeks: CalendarDay[][] = [
  [
    { date: 30, outside: true, post: { platforms: "FB", label: "Published", title: "Weekend recap", status: "published" } },
    { date: 1, today: true, post: { platforms: "IG", label: "Published", title: "Milk texture tips", status: "published" } },
    { date: 2, post: s("LI", "10:00 AM", "We're hiring") },
    { date: 3 },
    { date: 4, post: s("FB IG", "9:00 AM", "Winter Reserve") },
    { date: 5 },
    { date: 6, post: s("TT", "6:00 PM", "Latte art in 30s") },
  ],
  [
    { date: 7 },
    { date: 8, post: s("IG", "9:00 AM", "Behind the bar") },
    { date: 9, post: { platforms: "FB", label: "Failed · Retry", title: "Holiday hours", status: "failed" } },
    { date: 10, post: { ...s("IG", "11:00 AM", "Gift cards"), variant: "ghost" } },
    { date: 11, dropTarget: true, post: { ...s("IG", "11:00 AM", "Gift cards"), variant: "dragging" } },
    { date: 12, post: { platforms: "TT", label: "In review", title: "Roastery tour", status: "review" } },
    { date: 13 },
  ],
  [
    { date: 14 },
    { date: 15, post: s("IG", "9:00 AM", "Customer stories") },
    { date: 16 },
    { date: 17, post: s("X", "1:00 PM", "Pop-up market") },
    { date: 18, post: s("FB IG", "9:00 AM", "Gift guide") },
    { date: 19 },
    { date: 20 },
  ],
  [
    { date: 21, post: { platforms: "TH", label: "Draft", title: "Shortest-day brew", status: "draft" } },
    { date: 22, post: s("LI", "9:00 AM", "Team thank-you") },
    { date: 23, post: s("IG", "5:00 PM", "Holiday hours") },
    { date: 24 },
    { date: 25 },
    { date: 26, post: s("FB", "10:00 AM", "We're open again") },
    { date: 27 },
  ],
  [
    { date: 28, post: { platforms: "LI", label: "In review", title: "Year in review", status: "review" } },
    { date: 29 },
    { date: 30, post: s("TT", "6:00 PM", "Top 5 drinks") },
    { date: 31, post: s("FB IG", "6:00 PM", "New Year hours") },
    { date: 1, outside: true },
    { date: 2, outside: true },
    { date: 3, outside: true },
  ],
];

export type InboxConversation = {
  initials: string;
  tone: number;
  name: string;
  platform: string;
  time: string;
  preview: string;
  unread?: boolean;
  selected?: boolean;
  tag?: { label: string; kind: "lead" | "neutral" | "positive" };
  assignee?: { initials: string; tone: number };
};

export const inboxConversations: InboxConversation[] = [
  {
    initials: "AK", tone: 0, name: "Amira Khan", platform: "IG", time: "10:46", preview: "Yes please! Can they arrive before the 20th?",
    unread: true, selected: true, tag: { label: "Sales lead", kind: "lead" }, assignee: { initials: "MR", tone: 5 },
  },
  {
    initials: "JL", tone: 1, name: "Jordan Lee", platform: "FB", time: "10:15", preview: "My order still hasn't arrived. It's been a week.",
    tag: { label: "Order", kind: "neutral" }, assignee: { initials: "DO", tone: 6 },
  },
  { initials: "PS", tone: 2, name: "Priya Shah", platform: "IG", time: "9:58", preview: "Loved the oat latte this morning, thank you!", tag: { label: "Positive", kind: "positive" } },
  { initials: "TR", tone: 3, name: "Tomás Rivera", platform: "FB", time: "9:30", preview: "Are you open on the 26th?", unread: true },
  { initials: "CW", tone: 4, name: "Chen Wei", platform: "IG", time: "Yesterday", preview: "Could we book the back room for a small meetup?" },
];

export const securityPoints: ISecurityPoint[] = [
  { icon: "key", title: "No password sharing", description: "You sign in on each platform's own screen. Socia never sees your social media passwords." },
  { icon: "lock", title: "Tokens stay server-side", description: "Access tokens are stored securely on Socia's servers and never exposed in the browser." },
  { icon: "shield", title: "Only what's permitted", description: "Each account gets only the features its platform officially supports and approves." },
  { icon: "refresh", title: "Connection health at a glance", description: "If access expires or is revoked, Socia flags the account so you can reconnect it." },
];

export type MockAccountRow = {
  code: string;
  name: string;
  type: string;
  capabilities: string[];
  status: "connected" | "expired" | "none";
};

export const accountRows: MockAccountRow[] = [
  { code: "FB", name: "Harbor Coffee Co.", type: "Facebook Page", capabilities: ["Publish", "Inbox", "Comments"], status: "connected" },
  { code: "IG", name: "@harborcoffee", type: "Instagram Business", capabilities: ["Publish", "Inbox", "Comments"], status: "connected" },
  { code: "IG", name: "@harbor.roastery", type: "Instagram Creator", capabilities: ["Publish", "Comments"], status: "connected" },
  { code: "LI", name: "Harbor Coffee Co.", type: "LinkedIn organization", capabilities: [], status: "expired" },
  { code: "TT", name: "TikTok", type: "Not connected", capabilities: [], status: "none" },
];

export const audiences: IAudience[] = [
  { icon: "store", title: "Small and medium businesses", description: "Stay active on every channel without a full-time social media team." },
  { icon: "megaphone", title: "Marketing teams", description: "Plan campaigns together with a shared calendar, roles and approvals." },
  { icon: "briefcase", title: "Digital marketing agencies", description: "Give each client their own workspace, with the right people on every account." },
  { icon: "user", title: "Freelancers and social media managers", description: "Run several clients' accounts from a single login." },
  { icon: "layers", title: "Multi-brand and multi-location", description: "Manage each brand or location in its own workspace, side by side." },
];

export const teamRoles = ["Owner", "Admin", "Manager", "Editor", "Support agent"];

/** Prices are placeholders until pricing is decided. Subscriptions are a later phase. */
export const plans: IPricingPlan[] = [
  { name: "Free", price: "$0", period: "/ month", summary: "A limited number of social accounts and scheduled posts to get started.", cta: { label: "Start free", href: `${routes.signup}?plan=free` } },
  { name: "Starter", price: "[PRICE]", period: "/ month", summary: "For individual users and small businesses.", cta: { label: "Choose Starter", href: `${routes.signup}?plan=starter` } },
  {
    name: "Professional", price: "[PRICE]", period: "/ month", summary: "For growing businesses and marketing teams.",
    cta: { label: "Choose Professional", href: `${routes.signup}?plan=professional` }, featured: true,
  },
  { name: "Agency", price: "[PRICE]", period: "/ month", summary: "Multiple workspaces, clients and team members.", cta: { label: "Choose Agency", href: `${routes.signup}?plan=agency` } },
  { name: "Enterprise", price: "Let's talk", summary: "Advanced permissions, reporting and support.", cta: { label: "Contact sales", href: routes.contact } },
];

/** Replace with a real customer quote before launch; the section renders it as a dashed placeholder until then. */
export const testimonial = {
  quote: "[Add a quote from an early customer about what changed once their team moved into Socia.]",
  name: "[Customer name]",
  role: "[Role, company]",
};

export const footerColumns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Publishing", href: "/#publishing" },
      { label: "Content calendar", href: "/#publishing" },
      { label: "Unified inbox", href: "/#inbox" },
      { label: "Comments", href: "/#features" },
      { label: "Analytics", href: "/#features" },
      { label: "AI assistant", href: "/#features" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Small businesses", href: "/#teams" },
      { label: "Marketing teams", href: "/#teams" },
      { label: "Agencies", href: "/#teams" },
      { label: "Freelancers", href: "/#teams" },
      { label: "Multi-location brands", href: "/#teams" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Pricing", href: "/#pricing" },
      { label: "Security", href: "/#security" },
      { label: "Contact", href: routes.contact },
      { label: "Privacy", href: routes.privacy },
      { label: "Terms", href: routes.terms },
    ],
  },
];
