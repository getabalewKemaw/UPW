"use client";

import React from "react";
import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiExpress,
  SiPrisma,
  SiPostgresql,
  SiTelegram,
  SiGmail,
  SiFfmpeg,
  SiPython,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiHuggingface,
  SiTailwindcss,
  SiSpringboot,
  SiHibernate,
  SiJsonwebtokens,
  SiRedis,
  SiApachekafka,
  SiKubernetes,
  SiGooglecloud,
  SiDocker,
} from "react-icons/si";
import {
  FaJava,
  FaDatabase,
  FaCreditCard,
  FaWaveSquare,
  FaRobot,
  FaCode,
  FaBroadcastTower,
  FaAws,
} from "react-icons/fa";

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "w-4 h-4" }: TechIconProps) {
  const norm = name.toLowerCase();

  const renderIcon = (
    Icon: IconType,
    colorClass: string
  ) => (
    <Icon
      aria-hidden={true}
      focusable="false"
      className={`${className} ${colorClass} shrink-0`}
    />
  );

  // Next.js
  if (norm.includes("next")) {
    return renderIcon(SiNextdotjs, "text-zinc-900 dark:text-zinc-100");
  }

  // React
  if (norm.includes("react")) {
    return renderIcon(SiReact, "text-[#00d8ff]");
  }

  // TypeScript
  if (norm.includes("typescript")) {
    return renderIcon(SiTypescript, "text-[#3178c6]");
  }

  // Python
  if (norm.includes("python")) {
    return renderIcon(SiPython, "text-[#3776ab]");
  }

  // Java
  if (norm.includes("java") && !norm.includes("script")) {
    return renderIcon(FaJava, "text-[#e76f00]");
  }

  // Spring Boot
  if (norm.includes("spring")) {
    return renderIcon(SiSpringboot, "text-[#6db33f]");
  }

  // PostgreSQL
  if (norm.includes("postgres")) {
    return renderIcon(SiPostgresql, "text-[#336791]");
  }

  // Tailwind CSS
  if (norm.includes("tailwind")) {
    return renderIcon(SiTailwindcss, "text-[#38bdf8]");
  }

  // Express.js
  if (norm.includes("express")) {
    return renderIcon(SiExpress, "text-zinc-700 dark:text-zinc-300");
  }

  // Prisma
  if (norm.includes("prisma")) {
    return renderIcon(SiPrisma, "text-zinc-900 dark:text-zinc-100");
  }

  // Gemini AI / Google AI
  if (norm.includes("gemini") || norm.includes("ai")) {
    return renderIcon(FaRobot, "text-amber-500");
  }

  // Telegram
  if (norm.includes("telegram")) {
    return renderIcon(SiTelegram, "text-[#229ed9]");
  }

  // Gmail
  if (norm.includes("gmail") || norm.includes("mail")) {
    return renderIcon(SiGmail, "text-[#ea4335]");
  }

  // FFmpeg & Streaming
  if (norm.includes("ffmpeg") || norm.includes("mse") || norm.includes("streaming")) {
    return renderIcon(SiFfmpeg, "text-[#007808]");
  }

  // WaveSurfer
  if (norm.includes("wave")) {
    return renderIcon(FaWaveSquare, "text-[#06b6d4]");
  }

  // Scikit-Learn
  if (norm.includes("scikit") || norm.includes("forest") || norm.includes("tfidf")) {
    return renderIcon(SiScikitlearn, "text-[#f7931e]");
  }

  // Pandas
  if (norm.includes("pandas")) {
    return renderIcon(SiPandas, "text-[#150458] dark:text-[#8b5cf6]");
  }

  // NumPy
  if (norm.includes("numpy")) {
    return renderIcon(SiNumpy, "text-[#4d77cf]");
  }

  // Hugging Face
  if (norm.includes("hugging") || norm.includes("gradio")) {
    return renderIcon(SiHuggingface, "text-[#ffcc4d]");
  }

  // Chapa / Payment
  if (norm.includes("chapa") || norm.includes("payment")) {
    return renderIcon(FaCreditCard, "text-emerald-500");
  }

  // JWT & Security / RBAC
  if (norm.includes("jwt") || norm.includes("rbac") || norm.includes("security")) {
    return renderIcon(SiJsonwebtokens, "text-[#fb015b]");
  }

  // Hibernate
  if (norm.includes("hibernate") || norm.includes("jpa")) {
    return renderIcon(SiHibernate, "text-[#bcae79]");
  }

  // Database
  if (norm.includes("database") || norm.includes("sql")) {
    return renderIcon(FaDatabase, "text-blue-500");
  }

  // RESTful APIs
  if (norm.includes("api") || norm.includes("rest")) {
    return renderIcon(FaBroadcastTower, "text-indigo-500");
  }

  // Redis
  if (norm.includes("redis")) {
    return renderIcon(SiRedis, "text-[#dc382d]");
  }

  // Apache Kafka
  if (norm.includes("kafka")) {
    return renderIcon(SiApachekafka, "text-[#231f20] dark:text-[#ededeb]");
  }

  // Kubernetes
  if (norm.includes("kuber") || norm.includes("k8s")) {
    return renderIcon(SiKubernetes, "text-[#326ce5]");
  }

  // Google Cloud
  if (norm.includes("google cloud") || norm.includes("gcp")) {
    return renderIcon(SiGooglecloud, "text-[#4285f4]");
  }

  // AWS
  if (norm.includes("aws") || norm.includes("amazon")) {
    return renderIcon(FaAws, "text-[#ff9900]");
  }

  // Docker
  if (norm.includes("docker")) {
    return renderIcon(SiDocker, "text-[#2496ed]");
  }

  // Fallback
  return renderIcon(FaCode, "text-theme-muted");
}
