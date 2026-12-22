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

export interface RemotionModule {
  id: string;
  order: number;
  name: string;
  category: string;
  description: string;
  highlights: readonly [string, string, string];
  accentHex: string;
  icon: LucideIcon;
}

export const REMOTION_MODULES: readonly RemotionModule[] = [
  {
    id: "meet",
    order: 1,
    name: "Meet",
    category: "Social Discovery",
    description: "Discover people, activities, events and meaningful social experiences.",
    highlights: ["Upcoming Activities", "Event Cards", "Kitty Groups"],
    accentHex: "#7c6ef6",
    icon: Users,
  },
  {
    id: "circles",
    order: 2,
    name: "Circles",
    category: "Communities",
    description: "Connect with communities, share discussions and discover opportunities.",
    highlights: ["Community Feed", "Discussions", "Opportunities"],
    accentHex: "#8b7cf8",
    icon: CircleDot,
  },
  {
    id: "my-day",
    order: 3,
    name: "My Day",
    category: "Daily Planning",
    description: "Organise tasks, reminders, calendars and everyday responsibilities.",
    highlights: ["Daily Tasks", "Calendar Preview", "Reminders"],
    accentHex: "#e2a952",
    icon: CalendarCheck2,
  },
  {
    id: "home",
    order: 4,
    name: "Home",
    category: "Household",
    description: "Keep household information, expenses, properties and utilities organised.",
    highlights: ["Household Overview", "Utility Records", "Expense Summary"],
    accentHex: "#6d5ef2",
    icon: Home,
  },
  {
    id: "borrow-and-lend",
    order: 5,
    name: "Borrow & Lend",
    category: "Peer Sharing",
    description: "Share useful items and borrow or lend within your community.",
    highlights: ["Available Items", "Item Details", "Borrow Requests"],
    accentHex: "#34d399",
    icon: ArrowLeftRight,
  },
  {
    id: "my-wardrobe",
    order: 6,
    name: "My Wardrobe",
    category: "Lifestyle",
    description: "Organise your wardrobe, plan outfits and discover clothing.",
    highlights: ["Digital Closet", "Outfit Combos", "Marketplace"],
    accentHex: "#a78bfa",
    icon: Shirt,
  },
  {
    id: "check-warranty",
    order: 7,
    name: "Check Warranty",
    category: "Protection",
    description: "Track product warranties, complaints and service follow-ups.",
    highlights: ["Registered Products", "Warranty Status", "Service Alerts"],
    accentHex: "#e2a952",
    icon: ShieldCheck,
  },
  {
    id: "family",
    order: 8,
    name: "Family",
    category: "Family Space",
    description: "Bring family memories, albums, milestones and shared spaces together.",
    highlights: ["Family Members", "Shared Albums", "Milestones"],
    accentHex: "#f472b6",
    icon: HeartHandshake,
  },
  {
    id: "neighbourhood",
    order: 9,
    name: "Neighbourhood",
    category: "Local Discovery",
    description: "Discover useful local services, businesses and nearby facilities.",
    highlights: ["Local Listings", "Nearby Services", "Businesses"],
    accentHex: "#60a5fa",
    icon: MapPin,
  },
  {
    id: "explore-and-ask",
    order: 10,
    name: "Explore & Ask",
    category: "AI Assistant",
    description: "Find information across your app through a unified intelligent assistant.",
    highlights: ["Unified Search", "Suggested Prompts", "Conversational AI"],
    accentHex: "#7c6ef6",
    icon: Compass,
  },
];
