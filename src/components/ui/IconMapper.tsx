import React from "react";
import {
  ArrowUpRight,
  Atom,
  Award,
  BellRing,
  BookOpenCheck,
  BrainCircuit,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Map,
  MessageCircleHeart,
  MessageSquare,
  Mic,
  Presentation,
  Route,
  School,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";

const ICON_MAP = {
  ArrowUpRight,
  Atom,
  Award,
  BellRing,
  BookOpenCheck,
  BrainCircuit,
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Map,
  MessageCircleHeart,
  MessageSquare,
  Mic,
  Presentation,
  Route,
  School,
  Sparkles,
  Target,
  Trophy,
  Users,
} as const;

export type IconName = keyof typeof ICON_MAP;

export function DynamicIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IconName;
  className?: string;
}) {
  const Icon = ICON_MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
