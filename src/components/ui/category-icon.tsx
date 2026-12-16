import {
  BedDouble,
  Briefcase,
  Camera,
  Car,
  Dumbbell,
  Flower2,
  GraduationCap,
  HandHeart,
  HeartPulse,
  House,
  Monitor,
  PartyPopper,
  PawPrint,
  Sparkles,
  SprayCan,
  Ticket,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { CategoryIconName } from "@/lib/data/types";

const icons: Record<CategoryIconName, LucideIcon> = {
  sparkles: Sparkles,
  "heart-pulse": HeartPulse,
  flower: Flower2,
  dumbbell: Dumbbell,
  utensils: UtensilsCrossed,
  bed: BedDouble,
  ticket: Ticket,
  "graduation-cap": GraduationCap,
  "paw-print": PawPrint,
  car: Car,
  house: House,
  camera: Camera,
  "spray-can": SprayCan,
  "party-popper": PartyPopper,
  monitor: Monitor,
  briefcase: Briefcase,
  "hand-heart": HandHeart,
};

export function CategoryIcon({
  name,
  className,
}: {
  name: CategoryIconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" strokeWidth={1.75} />;
}
