"use client";

import type { IconType } from "react-icons";
import {
  SiAnthropic,
  SiAppium,
  SiArduino,
  SiClaude,
  SiCloudflare,
  SiCss,
  SiCypress,
  SiDocker,
  SiExpo,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithubactions,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiKubernetes,
  SiLangchain,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiRaspberrypi,
  SiReact,
  SiRedis,
  SiRos,
  SiSelenium,
  SiShopify,
  SiSwift,
  SiTailwindcss,
  SiTensorflow,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiWebflow,
  SiWoocommerce,
  SiWordpress,
} from "react-icons/si";
import {
  TbBrandAdobeAfterEffect,
  TbBrandAdobeIllustrator,
  TbBrandAdobePhotoshop,
  TbBrandAws,
  TbBrandOpenai,
} from "react-icons/tb";
import { FlaskConical, Layers, Sparkles } from "lucide-react";

const ICON_LOOKUP: Record<string, { Icon: IconType; color: string }> = {
  "React.js": { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: "#FFFFFF" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  JavaScript: { Icon: SiJavascript, color: "#F7DF1E" },
  HTML5: { Icon: SiHtml5, color: "#E34F26" },
  CSS3: { Icon: SiCss, color: "#38BDF8" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38BDF8" },
  "Node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  NestJS: { Icon: SiNestjs, color: "#E0234E" },
  "Express.js": { Icon: SiExpress, color: "#FFFFFF" },
  Python: { Icon: SiPython, color: "#3776AB" },
  PHP: { Icon: SiPhp, color: "#8892BE" },
  Laravel: { Icon: SiLaravel, color: "#FF2D20" },
  "React Native": { Icon: SiReact, color: "#61DAFB" },
  Expo: { Icon: SiExpo, color: "#FFFFFF" },
  Flutter: { Icon: SiFlutter, color: "#54C5F8" },
  Swift: { Icon: SiSwift, color: "#F05138" },
  Kotlin: { Icon: SiKotlin, color: "#A97BFF" },
  OpenAI: { Icon: TbBrandOpenai, color: "#FFFFFF" },
  Claude: { Icon: SiClaude, color: "#D97757" },
  Anthropic: { Icon: SiAnthropic, color: "#D97757" },
  TensorFlow: { Icon: SiTensorflow, color: "#FF6F00" },
  LangChain: { Icon: SiLangchain, color: "#34D399" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  MySQL: { Icon: SiMysql, color: "#4479A1" },
  Redis: { Icon: SiRedis, color: "#FF4438" },
  Firebase: { Icon: SiFirebase, color: "#FFCA28" },
  AWS: { Icon: TbBrandAws, color: "#FF9900" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  Kubernetes: { Icon: SiKubernetes, color: "#326CE5" },
  Nginx: { Icon: SiNginx, color: "#009639" },
  "GitHub Actions": { Icon: SiGithubactions, color: "#2088FF" },
  Git: { Icon: SiGit, color: "#F05032" },
  GraphQL: { Icon: SiGraphql, color: "#E10098" },
  Vercel: { Icon: SiVercel, color: "#FFFFFF" },
  Cloudflare: { Icon: SiCloudflare, color: "#F38020" },
  WordPress: { Icon: SiWordpress, color: "#3B82F6" },
  Shopify: { Icon: SiShopify, color: "#95BF47" },
  WooCommerce: { Icon: SiWoocommerce, color: "#A855F7" },
  Webflow: { Icon: SiWebflow, color: "#4353FF" },
  Figma: { Icon: SiFigma, color: "#F24E1E" },
  "Adobe Photoshop": { Icon: TbBrandAdobePhotoshop, color: "#31A8FF" },
  "Adobe Illustrator": { Icon: TbBrandAdobeIllustrator, color: "#FF9A00" },
  "After Effects": { Icon: TbBrandAdobeAfterEffect, color: "#9999FF" },
  "Three.js / WebGL": { Icon: SiThreedotjs, color: "#FFFFFF" },
  "PixiJS & Fabric.js": { Icon: Layers, color: "#FF741F" },
  "Playwright & Cypress": { Icon: SiCypress, color: "#4ADE80" },
  "Selenium & Appium": { Icon: SiSelenium, color: "#43B02A" },
  Appium: { Icon: SiAppium, color: "#663399" },
  "ESP32 & Arduino": { Icon: SiArduino, color: "#00979D" },
  "Raspberry Pi": { Icon: SiRaspberrypi, color: "#E11D48" },
  "ROS / ROS2 & PLC": { Icon: SiRos, color: "#60A5FA" },
  "QA & Testing": { Icon: FlaskConical, color: "#4ADE80" },
};

export function TechIcon({
  name,
  className = "h-5 w-5",
  monochrome = false,
}: {
  name: string;
  className?: string;
  monochrome?: boolean;
}) {
  const entry = ICON_LOOKUP[name];
  if (!entry) {
    return <Sparkles className={className} style={{ color: monochrome ? "#e4e4e7" : "#FF741F" }} />;
  }
  const { Icon, color } = entry;
  return <Icon className={className} style={{ color: monochrome ? "#f4f4f5" : color }} aria-hidden="true" />;
}

