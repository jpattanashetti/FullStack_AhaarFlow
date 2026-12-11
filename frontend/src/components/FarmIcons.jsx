import React from "react";

/**
 * Rich, duotone farmstead SVG icon library for AhaarFlow.
 * Replaces generic emojis and glyphs with crisp botanical & harvest icons.
 */

export function BrandWheatLogo({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 28V9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M16 22C11.5 22 8.5 18.8 8.5 14.5C12.8 14.5 16 17.5 16 22Z" fill="#D99B38" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M16 20C20.5 20 23.5 16.8 23.5 12.5C19.2 12.5 16 15.5 16 20Z" fill="#6F9A58" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M16 14C12.2 14 9.8 11.4 9.8 7.8C13.4 7.8 16 10.2 16 14Z" fill="#D99B38" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16 12C19.8 12 22.2 9.4 22.2 5.8C18.6 5.8 16 8.2 16 12Z" fill="#6F9A58" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M16 9C14.2 6.8 14.5 4.2 16 2.8C17.5 4.2 17.8 6.8 16 9Z" fill="#D99B38" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

export function HarvestBasketIcon({ size = 28, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M10.5 14C10.5 9.8 12.9 6.5 16 6.5C19.1 6.5 21.5 9.8 21.5 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3" fill="#B8502B" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="20" cy="12" r="3" fill="#D99B38" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.7" />
      <path d="M16 13.5C16 10.5 18 8.5 20.5 8.5C20.5 11.2 18.8 13.5 16 13.5Z" fill="#5D8A4E" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M5 14.5H27L24.2 25.2C23.8 26.6 22.5 27.5 21.1 27.5H10.9C9.5 27.5 8.2 26.6 7.8 25.2L5 14.5Z" fill="#D99B38" fillOpacity="0.26" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M7 19.5H25M11.5 14.5L12.5 27.5M20.5 14.5L19.5 27.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
    </svg>
  );
}

export function BarnCrateIcon({ size = 26, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4.5" y="9" width="23" height="18" rx="3" fill="#D99B38" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" />
      <path d="M4.5 14.5H27.5M4.5 21.5H27.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M10 9V27M22 9V27" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
      <path d="M11 9C11 6.5 13 5 16 5C19 5 21 6.5 21 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SproutLeafIcon({ size = 26, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M16 27V12" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M16 17C10.5 17 6.5 13.5 6.5 8C12 8 16 11.5 16 17Z" fill="#6F9A58" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M16 14C21.5 14 25.5 10.5 25.5 5C20 5 16 8.5 16 14Z" fill="#D99B38" fillOpacity="0.38" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M10 27H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SunCheckIcon({ size = 26, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="8.5" fill="#D99B38" fillOpacity="0.3" stroke="currentColor" strokeWidth="2" />
      <path d="M16 3.5V5.5M16 26.5V28.5M3.5 16H5.5M26.5 16H28.5M7.2 7.2L8.6 8.6M23.4 23.4L24.8 24.8M24.8 7.2L23.4 8.6M8.6 23.4L7.2 24.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M12.2 16.2L14.9 18.8L20.1 13.2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FarmSoupPotIcon({ size = 26, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M12 6.5C12 5 13 4.5 13 3.5M16 7C16 5.2 17 4.7 17 3.5M20 6.5C20 5 21 4.5 21 3.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M6.5 13H25.5V19.5C25.5 23.6 22.1 27 18 27H14C9.9 27 6.5 23.6 6.5 19.5V13Z" fill="#B8502B" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M4 15.5H6.5M25.5 15.5H28" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <path d="M5.5 13H26.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function FreshProduceIcon({ size = 26, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M19 6C19 9.2 16.8 11.2 14.5 11.2C14.5 8 16.5 6 19 6Z" fill="#6F9A58" fillOpacity="0.5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M23 9C20 9 18 11 18 13.5C21 13.5 23 11.5 23 9Z" fill="#6F9A58" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M14.5 11.5C10.8 11.5 8.5 14.2 8.5 18.2C8.5 23 12.2 27.5 16 27.5C19.8 27.5 23.5 23 23.5 18.2C23.5 14.2 21.2 11.5 17.5 11.5H14.5Z" fill="#B8502B" fillOpacity="0.28" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

export function BakeryLoafIcon({ size = 26, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M5.5 19.5C5.5 13.8 10.2 9.5 16 9.5C21.8 9.5 26.5 13.8 26.5 19.5C26.5 22.2 24.4 24 21.5 24H10.5C7.6 24 5.5 22.2 5.5 19.5Z" fill="#D99B38" fillOpacity="0.34" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M11 12.5L13.5 17M16 11L18.5 16.5M21 12.8L22.8 16.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SundialClockIcon({ size = 22, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12.5" r="8.5" fill="#D99B38" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5V12.5L15.5 14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 2.5H14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function FieldPinIcon({ size = 22, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 21C12 21 18.5 14.8 18.5 9.8C18.5 6.2 15.6 3.5 12 3.5C8.4 3.5 5.5 6.2 5.5 9.8C5.5 14.8 12 21 12 21Z" fill="#6F9A58" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <circle cx="12" cy="9.5" r="2.6" fill="#D99B38" fillOpacity="0.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function CompassMapIcon({ size = 22, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M3.5 6.5L9 4L15 6.5L20.5 4V17.5L15 20L9 17.5L3.5 20V6.5Z" fill="#D99B38" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 4V17.5M15 6.5V20" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function BellChimeIcon({ size = 22, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6.5 10.5C6.5 7.2 8.9 4.5 12 4.5C15.1 4.5 17.5 7.2 17.5 10.5V15L19.5 17.5H4.5L6.5 15V10.5Z" fill="#D99B38" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M10 19.5C10.5 20.5 11.2 21 12 21C12.8 21 13.5 20.5 14 19.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function SeedlingHeartIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 20.5C12 20.5 4.5 15.6 4.5 9.8C4.5 7.1 6.6 5 9.2 5C10.7 5 11.6 5.8 12 6.7C12.4 5.8 13.3 5 14.8 5C17.4 5 19.5 7.1 19.5 9.8C19.5 15.6 12 20.5 12 20.5Z" fill="#B8502B" fillOpacity="0.26" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 14.5V9.5M12 12C10.2 12 9 10.8 9 9.2C10.6 9.2 12 10.4 12 12Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NgoCommunityIcon({ size = 26, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M4.5 15L16 6L27.5 15V26.5H4.5V15Z" fill="#6F9A58" fillOpacity="0.24" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12.5 26.5V19.5C12.5 17.8 14 16.5 16 16.5C18 16.5 19.5 17.8 19.5 19.5V26.5" fill="#D99B38" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16" cy="11.5" r="1.8" fill="currentColor" />
    </svg>
  );
}

export function DonorUserIcon({ size = 22, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" fill="#D99B38" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 19.5C5.5 16 8.4 14 12 14C15.6 14 18.5 16 19 19.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function AlertWheatIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 3.5L21 19.5H3L12 3.5Z" fill="#B8502B" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M12 9.5V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="16.8" r="1" fill="currentColor" />
    </svg>
  );
}

export function SearchSproutIcon({ size = 24, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="#D99B38" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.9" />
      <path d="M16 16L20.5 20.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4.5 10H15.5M11.5 6L15.5 10L11.5 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 15, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M6 14L14 6M8 6H14V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlusIcon({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M10 4.5V15.5M4.5 10H15.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 18, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M5.5 7.5L10 12L14.5 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckLeafIcon({ size = 16, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M4.5 10.5L8.2 14.2L15.5 6.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function EditQuillIcon({ size = 15, className = "" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path d="M13.5 3.5L16.5 6.5L7.5 15.5L3.5 16.5L4.5 12.5L13.5 3.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export function GoogleMarkIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1C3.3 21.3 7.3 24 12 24z" />
      <path fill="#FBBC05" d="M5.3 14.2c-.2-.7-.4-1.4-.4-2.2s.1-1.5.4-2.2V6.7H1.3C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l4-3.1z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l4 3.1c.9-2.9 3.6-5 6.7-5z" />
    </svg>
  );
}

/**
 * Picks an expressive farmstead icon matching the food category.
 */
export function CategoryFoodIcon({ category = "", size = 24, className = "" }) {
  const normalized = String(category).toLowerCase();
  if (normalized.includes("veget") || normalized.includes("fruit")) {
    return <FreshProduceIcon size={size} className={className} />;
  }
  if (normalized.includes("baker") || normalized.includes("bread")) {
    return <BakeryLoafIcon size={size} className={className} />;
  }
  if (normalized.includes("pack")) {
    return <BarnCrateIcon size={size} className={className} />;
  }
  if (normalized.includes("cook") || normalized.includes("meal")) {
    return <FarmSoupPotIcon size={size} className={className} />;
  }
  return <HarvestBasketIcon size={size} className={className} />;
}
