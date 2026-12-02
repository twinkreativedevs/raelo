import Link from "next/link";
import { ArrowRight, Check, Plus, Sparkles } from "lucide-react";

import { formatPrice, getActivePackages, type PublicPackage } from "@/lib/packages";
import { getPublicAssistant } from "@/lib/assistant";
import { getSettingValue } from "@/lib/settings";
import { cn } from "@/lib/utils";
import { AssistantWidget } from "@/components/assistant-widget";
import { SiteFooter, SiteHeader } from "@/components/landing/site-chrome";
import {
  AudienceArt,
  CalendarSample,
  CampaignSample,
  CaptionSample,
  CarouselSample,
  DownloadSample,
  EducationalSample,
  HandledVisual,
  HeroWorkspace,
  InstagramPostSample,
  ProductSample,
  PromoSample,
  ResultPairs,
} from "@/components/landing/visuals";

// Packages come from the database; re-fetch at most every 5 minutes.
export const revalidate = 300;

const WORRIES = [
  "What should I post?",
  "When should I post?",
  "I need to design something.",
  "I don't have any ideas.",
  "I've been too busy to post.",
];

const HANDLED_THOUGHTS = [
  "My content is planned.",
  "My designs are ready.",
  "My captions are ready.",
  "My social media has direction.",
  "I don't have to worry about it every day.",
];

const PROBLEMS = [
  { title: "Inconsistent Posting", text: "You disappear when business gets busy." },
  { title: "Creative Blocks", text: "You don't always know what to post next." },
  { title: "Keeping Up", text: "Trends, formats, and platforms keep changing." },
  { title: "Too Much Time", text: "Content creation takes time away from running your business." },
];

const BENEFITS = [
  { title: "Plan", text: "Know what you're posting instead of starting from a blank screen.", tone: "bg-white/[0.06] ring-1 ring-white/10" },
  { title: "Create", text: "Get professional designs and engaging captions built around your brand.", tone: "bg-white text-[#080d16]" },
  { title: "Stay Consistent", text: "Keep showing up online without constantly thinking about your next post.", tone: "bg-[#fde8e9] text-[#080d16]" },
  { title: "Focus", text: "Spend your time running and growing your business.", tone: "bg-[#ed1c24]" },
];

const TODO = [
  { title: "Content Ideas", text: "Fresh ideas based on your business and audience." },
  { title: "Content Planning", text: "A clear direction for what your brand should post." },
  { title: "Professional Designs", text: "Visual content created to match your brand." },
  { title: "Captions", text: "Captions written to communicate clearly and engage your audience." },
  { title: "Ready-to-Use Content", text: "Your content delivered so you can download and post." },
];

const WORKFLOW = ["Content Ideas", "Planning", "Design", "Captions", "Content Delivery"];

const DELIVERY = ["Content Calendar", "Post Design", "Caption", "Ready to Download"];

const HOW_IT_WORKS = [
  { title: "Pick Your Plan", text: "Choose the package that fits your content needs." },
  { title: "Pay Securely", text: "Complete your payment securely." },
  { title: "Share Your Brand", text: "Tell us about your business, audience, style, and content needs." },
  { title: "Get Your Content", text: "Your content is prepared and delivered for you to download and use." },
];

const AUDIENCES = [
  { kind: "owner", title: "Business Owners", text: "You already have enough to think about. Let Raelo take content creation off your plate." },
  { kind: "marketer", title: "Digital Marketers", text: "Get reliable creative support without having to handle every design and caption yourself." },
  { kind: "agency", title: "Agencies", text: "Extend your content capacity without constantly expanding your internal workload." },
] as const;

const WHY = [
  { title: "Less Stress", text: "Stop worrying about what to post every day." },
  { title: "More Time", text: "Get back the hours spent planning and creating content." },
  { title: "Better Content", text: "Present your business with professional, intentional content." },
  { title: "Consistency", text: "Stay visible without constantly having to think about social media." },
];

const FAQS = [
  {
    q: "How does Raelo's social media service work?",
    a: "Pick a monthly package and pay securely online. Fill in a short brand brief, and we plan and create your posts and captions. Each month's content arrives in your private Raelo portal, ready to download and post.",
  },
  {
