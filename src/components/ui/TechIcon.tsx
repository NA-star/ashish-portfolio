import type { ElementType } from "react";
import { Code, Database, Plug, Webhook } from "lucide-react";
import { FaAws, FaCss3Alt, FaHtml5 } from "react-icons/fa";
import {
  SiAxios,
  SiC,
  SiCodeigniter,
  SiCplusplus,
  SiExpo,
  SiExpress,
  SiJavascript,
  SiMongodb,
  SiMqtt,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiSupabase,
  SiTypescript,
} from "react-icons/si";
import { TbBrandReactNative } from "react-icons/tb";

interface IconProps {
  size?: number | string;
  color?: string;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}

const techIcons: Record<string, { icon: ElementType<IconProps>; color: string }> = {
  "React.js": { icon: SiReact, color: "#61DAFB" },
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFF8F0" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { icon: SiExpress, color: "#FFF8F0" },
  "React Native": { icon: TbBrandReactNative, color: "#61DAFB" },
  Expo: { icon: SiExpo, color: "#FFF8F0" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  Supabase: { icon: SiSupabase, color: "#3ECF8E" },
  AWS: { icon: FaAws, color: "#FF9900" },
  C: { icon: SiC, color: "#A8B9CC" },
  "C++": { icon: SiCplusplus, color: "#659AD2" },
  SQL: { icon: Database, color: "#FBBF24" },
  HTML5: { icon: FaHtml5, color: "#E34F26" },
  CSS: { icon: FaCss3Alt, color: "#33A9DC" },
  PHP: { icon: SiPhp, color: "#777BB4" },
  CodeIgniter: { icon: SiCodeigniter, color: "#EE4323" },
  "REST APIs": { icon: Webhook, color: "#FF6B35" },
  "API Integration": { icon: Plug, color: "#FBBF24" },
  Axios: { icon: SiAxios, color: "#8F6BFF" },
  MQTT: { icon: SiMqtt, color: "#C77DFF" },
};

interface TechIconProps {
  name: string;
  size?: number;
  className?: string;
}

export function TechIcon({ name, size = 28, className }: TechIconProps) {
  const entry = techIcons[name];
  const Icon = entry?.icon ?? Code;

  return (
    <Icon
      size={size}
      color={entry?.color ?? "#FBBF24"}
      className={className}
      aria-hidden="true"
    />
  );
}