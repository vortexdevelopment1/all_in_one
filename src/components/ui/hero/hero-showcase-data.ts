import {
  ArrowLeftRight,
  CalendarCheck2,
  CircleDot,
  Compass,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Shirt,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface HeroShowcaseModule {
  id: string;
  order: number;
  name: string;
  description: string;
  previewSummary: string;
  highlights: readonly [string, string, string];
  icon: LucideIcon;
}

export const HERO_SHOWCASE_MODULES: readonly HeroShowcaseModule[] = [
  {
    id: "meet",
    order: 1,
    name: "Meet",
    description: "Discover people, activities, events and social experiences.",
    previewSummary: "Events, activities and social discovery.",
    highlights: ["Upcoming Events", "Activities", "Social Discovery"],
    icon: Users,
  },
  {
    id: "circles",
    order: 2,
    name: "Circles",
    description: "Connect with communities, discussions and opportunities.",
    previewSummary: "Community feed, discussions and opportunities.",
    highlights: ["Community Feed", "Discussions", "Opportunities"],
    icon: CircleDot,
  },
  {
    id: "my-day",
    order: 3,
    name: "My Day",
    description: "Organise tasks, reminders, calendars and daily responsibilities.",
    previewSummary: "Daily tasks, calendar and reminders.",
    highlights: ["Daily Tasks", "Calendar", "Reminders"],
    icon: CalendarCheck2,
  },
  {
    id: "home",
    order: 4,
    name: "Home",
    description: "Manage household information, utilities, properties and expenses.",
    previewSummary: "Household dashboard and utility records.",
    highlights: ["Household Overview", "Utility Records", "Expenses"],
    icon: Home,
  },
  {
    id: "borrow-and-lend",
    order: 5,
    name: "Borrow & Lend",
    description: "Share useful items and borrow or lend within your community.",
    previewSummary: "Available items and borrowing requests.",
    highlights: ["Available Items", "Item Sharing", "Borrow Requests"],
    icon: ArrowLeftRight,
  },
  {
    id: "my-wardrobe",
    order: 6,
    name: "My Wardrobe",
    description: "Organise your wardrobe and discover outfit possibilities.",
    previewSummary: "Digital wardrobe and outfit combinations.",
    highlights: ["Digital Wardrobe", "Outfit Combos", "Categories"],
    icon: Shirt,
  },
  {
    id: "check-warranty",
    order: 7,
    name: "Check Warranty",
    description: "Track product warranties, complaints and service follow-ups.",
    previewSummary: "Registered products and warranty status.",
    highlights: ["Registered Products", "Warranty Status", "Follow-ups"],
    icon: ShieldCheck,
  },
  {
    id: "family",
    order: 8,
    name: "Family",
    description: "Bring family memories, albums and milestones together.",
    previewSummary: "Family spaces and shared albums.",
    highlights: ["Family Spaces", "Shared Albums", "Milestones"],
    icon: HeartHandshake,
  },
  {
    id: "neighbourhood",
    order: 9,
    name: "Neighbourhood",
    description: "Discover useful local services and nearby businesses.",
    previewSummary: "Nearby services and local discovery.",
    highlights: ["Nearby Services", "Local Businesses", "Discovery"],
    icon: MapPin,
  },
  {
    id: "explore-and-ask",
    order: 10,
    name: "Explore & Ask",
    description: "Find information across your app using a unified intelligent assistant.",
    previewSummary: "Search, suggested questions and assistant interface.",
    highlights: ["Unified Search", "Suggested Prompts", "AI Assistant"],
    icon: Compass,
  },
];
