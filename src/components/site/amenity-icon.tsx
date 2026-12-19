import {
  Building2,
  Trees,
  Route,
  ShieldCheck,
  Droplets,
  Baby,
  Trophy,
  Lightbulb,
  Check,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Building2,
  Trees,
  Route,
  ShieldCheck,
  Droplets,
  Baby,
  Trophy,
  Lightbulb,
  Check,
};

export function AmenityIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? Check;
  return <Icon className={className} aria-hidden />;
}
