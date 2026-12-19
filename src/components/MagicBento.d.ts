import type { FC, CSSProperties, MouseEvent, ReactNode } from "react";

export interface MagicBentoItem {
  id?: string;
  label?: string;
  title?: string;
  description?: string;
  icon?: ReactNode;
  image?: string;
  visual?: string | ReactNode;
  content?: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  colSpan?: number;
  rowSpan?: number;
}

export interface MagicBentoProps {
  items?: MagicBentoItem[];
  columns?: number;
  rowHeight?: number;
  gap?: number;
  radius?: number;
  theme?: "dark" | "light";
  glowColor?: string;
  textAutoHide?: boolean;
  enableBorderGlow?: boolean;
  enableSpotlight?: boolean;
  spotlightRadius?: number;
  enableStars?: boolean;
  particleCount?: number;
  enableTilt?: boolean;
  enableMagnetism?: boolean;
  clickEffect?: boolean;
  intro?: boolean;
  disableAnimations?: boolean;
  onItemClick?: (item: MagicBentoItem, index: number) => void;
  className?: string;
  style?: CSSProperties;
}

export interface MagicBentoEffectProps {
  theme?: "dark" | "light";
  glowColor?: string;
  spotlightRadius?: number;
  enableBorderGlow?: boolean;
  enableSpotlight?: boolean;
  clickEffect?: boolean;
}

export const MagicBentoEffect: FC<MagicBentoEffectProps>;

declare const MagicBento: FC<MagicBentoProps>;
export default MagicBento;
