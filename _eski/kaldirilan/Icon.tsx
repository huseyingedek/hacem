import {
  Home,
  Umbrella,
  Droplets,
  ThermometerSnowflake,
  LayoutGrid,
  Layers,
  Paintbrush,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Home,
  Umbrella,
  Droplets,
  ThermometerSnowflake,
  LayoutGrid,
  Layers,
  Paintbrush,
  Wrench,
};

export default function Icon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const C = map[name] ?? Home;
  return <C className={className} aria-hidden />;
}
