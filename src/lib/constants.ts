export const SITE_NAME = "ClipBlox";
export const SITE_DESCRIPTION =
  "ClipBlox is a creator-led marketing and short-form content distribution agency specializing in gaming and Roblox. We connect brands with creators to produce and distribute short-form content across TikTok, Instagram Reels, and YouTube Shorts.";
export const BUSINESS_EMAIL = "clipbloxnation@gmail.com";

export type SocialLink = {
  label: string;
  href: string;
  icon: "whop" | "discord" | "youtube" | "tiktok" | "instagram" | "x";
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "Whop", href: "https://whop.com/clipbloxnation", icon: "whop" },
  { label: "Discord", href: "https://discord.gg/Z5Gt5Rvgd9", icon: "discord" },
  { label: "YouTube", href: "https://youtube.com/@clipbloxagency", icon: "youtube" },
  { label: "TikTok", href: "https://www.tiktok.com/@clipblox.agency", icon: "tiktok" },
  { label: "Instagram", href: "https://www.instagram.com/clipblox.nation", icon: "instagram" },
  { label: "X", href: "https://x.com/clipbloxnation", icon: "x" },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Contact", href: "/contact" },
] as const;

export type ServiceItem = {
  slug: string;
  title: string;
  short: string;
  description: string;
  points: string[];
};

export const SERVICES: ServiceItem[] = [
  {
    slug: "short-form-content-distribution",
    title: "Short-Form Content Distribution",
    short:
      "We produce and distribute short-form content across TikTok, Instagram Reels, and YouTube Shorts — putting your brand in front of audiences where they already scroll.",
    description:
      "Short-form is where attention lives. ClipBlox plans, produces, and distributes short-form promotional content at scale across TikTok, Instagram Reels, and YouTube Shorts. Every piece is designed to feel native to its platform while carrying your brand's message.",
    points: [
      "TikTok, Instagram Reels, and YouTube Shorts",
      "Platform-native content built for reach",
      "Coordinated publishing schedules",
      "Distribution through our creator network",
    ],
  },
  {
    slug: "creator-marketing-campaigns",
    title: "Creator Marketing Campaigns",
    short:
      "We match brands with the right creators, then run the campaign end to end — briefs, coordination, publishing, and reporting.",
    description:
      "Creator marketing works when the fit is right. We match your brand with creators whose audiences align with your goals, build clear briefs, and manage the campaign from first post to final report — so you get authentic content without the coordination overhead.",
    points: [
      "Creator matching based on audience fit",
      "Campaign briefs and content guidelines",
      "End-to-end campaign coordination",
      "Clear reporting and communication",
    ],
  },
  {
    slug: "gaming-roblox-marketing",
    title: "Gaming & Roblox Marketing",
    short:
      "Specialized campaigns for games and gaming-adjacent brands, built around the Roblox ecosystem and its creator communities.",
    description:
      "Gaming audiences are our home turf. ClipBlox specializes in marketing for games and gaming-adjacent brands, with deep focus on the Roblox ecosystem — its creators, its communities, and the content formats that perform there.",
    points: [
      "Roblox-focused creator and clipper network",
      "Gaming-native content strategy",
      "Campaigns tuned to gaming audiences",
      "Experience with game launches and always-on promotion",
    ],
  },
  {
    slug: "content-creator-network",
    title: "Content Creator Network",
    short:
      "An active community of editors and clippers — the ClipBlox network — ready to produce authentic, high-volume short-form content.",
    description:
      "Behind ClipBlox is a growing community of editors and clippers who create, post, and earn every day. That network is your production engine: high-volume, authentic short-form content from people who understand gaming culture and platform trends.",
    points: [
      "Active community of editors and clippers",
      "High-volume content production capacity",
      "Creators who understand gaming culture",
      "Community-managed quality and coordination",
    ],
  },
  {
    slug: "campaign-management",
    title: "Campaign Management",
    short:
      "One team owns the workflow: onboarding, creator coordination, content review, scheduling, updates, and reporting.",
    description:
      "Great campaigns need more than great content — they need great operations. ClipBlox runs the full workflow: campaign onboarding, creator coordination, content review, scheduling, ongoing updates, and consistent communication from start to finish.",
    points: [
      "Campaign onboarding and setup",
      "Creator coordination and scheduling",
      "Content review and quality control",
      "Ongoing updates and communication",
    ],
  },
  {
    slug: "brand-promotion",
    title: "Brand Promotion",
    short:
      "Ongoing content pushes that keep your brand visible — from launch moments to sustained, always-on distribution.",
    description:
      "Visibility is a habit, not a one-time event. ClipBlox keeps your brand present with structured promotional pushes — for launches, announcements, or sustained always-on distribution — so your audience keeps seeing you in the places that matter.",
    points: [
      "Launch and announcement pushes",
      "Always-on visibility programs",
      "Consistent brand presence across platforms",
      "Flexible scopes for any campaign size",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Submit a Business Inquiry",
    description:
      "Tell us about your brand, your goals, and what you want to achieve through short-form content.",
  },
  {
    step: "02",
    title: "We Review Your Requirements",
    description:
      "Our team reviews your inquiry and evaluates how ClipBlox can best support your campaign.",
  },
  {
    step: "03",
    title: "Scope & Budget Discussion",
    description:
      "We discuss the campaign scope, deliverables, timeline, and budget so everything is clear up front.",
  },
  {
    step: "04",
    title: "Campaign Onboarding & Setup",
    description:
      "Once approved, we set up the campaign: briefs, creator assignments, tracking, and workflows.",
  },
  {
    step: "05",
    title: "Creators Produce & Distribute",
    description:
      "Our creator network produces and publishes short-form content across TikTok, Instagram, and YouTube.",
  },
  {
    step: "06",
    title: "Management & Updates",
    description:
      "We manage the campaign end to end and keep you updated as content rolls out and the campaign grows.",
  },
];

/** Official ClipBlox statistics (source: ClipBlox Whop presence). */
export const COMMUNITY_STATS = [
  { value: "2,700+", label: "Community members" },
  { value: "4.7/5", label: "Rating on Whop" },
  { value: "Daily", label: "Clipper payouts" },
];

export const INQUIRY_SERVICES = [
  "Short-Form Content Marketing",
  "Creator Promotion",
  "Brand Promotion",
  "Gaming & Roblox Promotion",
  "Social Media Marketing",
  "Content Distribution",
  "Other",
] as const;

/** Campaign budgets in USD. Minimum campaign budget is $1,000. */
export const INQUIRY_BUDGETS = [
  "$1,000",
  "$2,000",
  "$5,000",
  "$10,000",
  "$25,000+",
  "Custom amount",
] as const;

export const INQUIRY_INDUSTRIES = [
  "Roblox",
  "Gaming",
  "Game Development",
  "Gaming Platforms",
  "Esports",
  "Game Studios",
  "AI & Technology",
  "Creator Platforms",
  "Software & SaaS",
  "Other",
] as const;

export const PROJECT_STATUSES = ["Active", "Ongoing", "Completed"] as const;

/** Verified campaign seed — the only seeded portfolio record. */
export const SEED_PROJECT = {
  title: "Nilo.io | Roblox Clipping Campaign",
  slug: "nilo-io-roblox-clipping-campaign",
  client: "Nilo.io",
  description:
    "An active clipping campaign for Nilo.io in the Roblox / AI tools niche. The ClipBlox creator network produces and publishes short-form clips across TikTok, Instagram, and YouTube, with CPM-based rewards for participating clippers. The campaign budget has been refilled and the campaign remains active.",
  objective:
    "Drive awareness and reach for Nilo.io through high-volume, authentic short-form content distributed by the ClipBlox community.",
  platforms: ["TikTok", "Instagram", "YouTube"],
  status: "Active",
} as const;
