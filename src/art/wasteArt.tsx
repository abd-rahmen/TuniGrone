import React from 'react';
import { ArtTemplate } from '../data/items';

interface WasteArtProps {
  template: ArtTemplate;
  size?: number;
  silhouette?: boolean;
  className?: string;
}

/**
 * Procedural SVG renderer for all 44 waste items from parametrized templates.
 * No text or brand names on any sprite. Supports silhouette mode for locked items.
 */
export const WasteItemArt: React.FC<WasteArtProps> = ({
  template,
  size = 64,
  silhouette = false,
  className = '',
}) => {
  const filterStyle = silhouette
    ? { filter: 'brightness(0) opacity(0.45)' }
    : undefined;

  const renderShape = () => {
    switch (template) {
      case 'small_bottle':
        return (
          <g>
            <rect x="26" y="6" width="12" height="6" rx="2" fill="#1d4ed8" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M23 18C23 14 26 12 26 12H38C38 12 41 14 41 18V52C41 55 38 57 35 57H29C26 57 23 55 23 52V18Z"
              fill="#60a5fa"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <path d="M25 27H39M25 36H39M25 45H39" stroke="#bfdbfe" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M27 16V50" stroke="#eff6ff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
          </g>
        );

      case 'large_bottle':
        return (
          <g>
            <rect x="25" y="4" width="14" height="6" rx="2" fill="#2563eb" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M20 17C20 12 25 10 25 10H39C39 10 44 12 44 17V54C44 57 41 59 37 59H27C23 59 20 57 20 54V17Z"
              fill="#38bdf8"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <rect x="21" y="25" width="22" height="10" fill="#0284c7" />
            <path d="M23 42H41M23 49H41" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M25 15V53" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
          </g>
        );

      case 'detergent':
        return (
          <g>
            <rect x="22" y="5" width="12" height="7" rx="2" fill="#ef4444" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M16 18C16 13 20 12 22 12H38C44 12 48 18 48 26V52C48 56 44 58 40 58H20C17 58 16 55 16 52V18Z"
              fill="#2563eb"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            {/* Handle cutout */}
            <rect x="36" y="20" width="7" height="14" rx="3.5" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.2" />
            <path d="M26 36C26 31 31 28 31 28C31 28 36 31 36 36C36 39 33.8 41 31 41C28.2 41 26 39 26 36Z" fill="#93c5fd" />
          </g>
        );

      case 'soda_bottle':
        return (
          <g>
            <rect x="26" y="5" width="12" height="6" rx="2" fill="#dc2626" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M22 18C22 13 26 11 26 11H38C38 11 42 13 42 18C42 24 40 28 42 36V52C42 56 38 58 32 58C26 58 22 56 22 52V36C24 28 22 24 22 18Z"
              fill="#fb7185"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <rect x="22" y="25" width="20" height="11" fill="#e11d48" stroke="#0f172a" strokeWidth="1.5" />
            <path d="M26 15V48" stroke="#ffe4e6" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          </g>
        );

      case 'yogurt_cup':
        return (
          <g>
            <ellipse cx="32" cy="16" rx="18" ry="5" fill="#f43f5e" stroke="#0f172a" strokeWidth="2.4" />
            <path
              d="M16 17L21 52C21.5 55 25 57 32 57C39 57 42.5 55 43 52L48 17"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <path d="M18 29H46L45 40H19L18 29Z" fill="#fda4af" />
          </g>
        );

      case 'shampoo':
        return (
          <g>
            <path d="M26 7H38V13H26V7ZM32 4H42" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" fill="#0d9488" />
            <rect
              x="19"
              y="13"
              width="26"
              height="44"
              rx="10"
              fill="#2dd4bf"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <ellipse cx="32" cy="35" rx="7" ry="10" fill="#ccfbf1" />
          </g>
        );

      case 'lben_bottle':
        return (
          <g>
            <rect x="25" y="6" width="14" height="6" rx="2" fill="#16a34a" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M20 18C20 13 25 12 25 12H39C39 12 44 13 44 18V53C44 56 41 58 37 58H27C23 58 20 56 20 53V18Z"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <rect x="20" y="27" width="24" height="12" fill="#86efac" />
            <path d="M25 16V52" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'plastic_cup':
        return (
          <g>
            <ellipse cx="32" cy="14" rx="16" ry="4.5" fill="#e0f2fe" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M17 15L22 53C22.5 55.5 26 57 32 57C38 57 41.5 55.5 42 53L47 15"
              fill="#bae6fd"
              fillOpacity="0.85"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <path d="M20 26H44M21 35H43M22 44H42" stroke="#7dd3fc" strokeWidth="2" />
          </g>
        );

      case 'plastic_cap':
        return (
          <g>
            <ellipse cx="32" cy="24" rx="18" ry="8" fill="#ef4444" stroke="#0f172a" strokeWidth="2.4" />
            <path
              d="M14 24V38C14 43 22 47 32 47C42 47 50 43 50 38V24"
              fill="#dc2626"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <path d="M20 30V43M28 32V45M36 32V45M44 30V43" stroke="#991b1b" strokeWidth="2" />
          </g>
        );

      case 'oil_jug':
        return (
          <g>
            <rect x="23" y="5" width="12" height="6" rx="1.5" fill="#1d4ed8" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="15" y="12" width="34" height="45" rx="7" fill="#fde047" stroke="#0f172a" strokeWidth="2.4" />
            <rect x="38" y="17" width="6" height="13" rx="3" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
            <path d="M19 36H45M19 45H45" stroke="#ca8a04" strokeWidth="2.2" />
          </g>
        );

      case 'clean_box':
        return (
          <g>
            <path
              d="M12 24L32 14L52 24V48L32 58L12 48V24Z"
              fill="#d97706"
              stroke="#451a03"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M12 24L32 34L52 24M32 34V58" stroke="#451a03" strokeWidth="2.2" />
            <path d="M12 24L6 17L26 9L32 14M52 24L58 17L38 9L32 14" fill="#f59e0b" stroke="#451a03" strokeWidth="2" strokeLinejoin="round" />
          </g>
        );

      case 'newspaper':
        return (
          <g>
            <rect
              x="12"
              y="14"
              width="38"
              height="38"
              rx="4"
              transform="rotate(-6 12 14)"
              fill="#cbd5e1"
              stroke="#0f172a"
              strokeWidth="2.2"
            />
            <rect
              x="14"
              y="12"
              width="38"
              height="38"
              rx="4"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <rect x="19" y="18" width="14" height="10" rx="1.5" fill="#64748b" />
            <path d="M37 20H47M37 26H47M19 34H47M19 40H43" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );

      case 'notebook':
        return (
          <g>
            <rect x="16" y="9" width="34" height="46" rx="4" fill="#3b82f6" stroke="#0f172a" strokeWidth="2.4" />
            <rect x="24" y="17" width="18" height="11" rx="2" fill="#eff6ff" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M13 15H19M13 23H19M13 31H19M13 39H19M13 47H19" stroke="#0f172a" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        );

      case 'cereal_box':
        return (
          <g>
            <rect x="16" y="8" width="32" height="48" rx="4" fill="#fb923c" stroke="#431407" strokeWidth="2.4" />
            <circle cx="32" cy="32" r="10" fill="#fef08a" stroke="#431407" strokeWidth="2" />
            <path d="M22 16H42M24 48H40" stroke="#fff7ed" strokeWidth="3" strokeLinecap="round" />
          </g>
        );

      case 'shoe_box':
        return (
          <g>
            <rect x="10" y="24" width="44" height="28" rx="3" fill="#b45309" stroke="#451a03" strokeWidth="2.4" />
            <rect x="8" y="16" width="48" height="10" rx="2.5" fill="#f59e0b" stroke="#451a03" strokeWidth="2.4" />
            <circle cx="46" cy="38" r="3" fill="#451a03" />
          </g>
        );

      case 'paper_bag':
        return (
          <g>
            <path d="M24 18V11C24 7 27 5 32 5C37 5 40 7 40 11V18" stroke="#78350f" strokeWidth="3" fill="none" />
            <path
              d="M15 17H49L52 55H12L15 17Z"
              fill="#d97706"
              stroke="#451a03"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M18 24V50" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          </g>
        );

      case 'egg_carton':
        return (
          <g>
            <path
              d="M8 28L14 18H50L56 28V42C56 45 53 48 49 48H15C11 48 8 45 8 42V28Z"
              fill="#a8a29e"
              stroke="#292524"
              strokeWidth="2.4"
            />
            <circle cx="20" cy="36" r="5" fill="#d6d3d1" stroke="#292524" strokeWidth="1.8" />
            <circle cx="32" cy="36" r="5" fill="#d6d3d1" stroke="#292524" strokeWidth="1.8" />
            <circle cx="44" cy="36" r="5" fill="#d6d3d1" stroke="#292524" strokeWidth="1.8" />
          </g>
        );

      case 'envelope':
        return (
          <g>
            <rect x="8" y="16" width="48" height="34" rx="4" fill="#f8fafc" stroke="#0f172a" strokeWidth="2.4" />
            <path d="M9 17L32 35L55 17" stroke="#0f172a" strokeWidth="2.4" strokeLinejoin="round" fill="#e2e8f0" />
          </g>
        );

      case 'pastry_box':
        return (
          <g>
            <rect x="12" y="20" width="40" height="32" rx="4" fill="#fef3c7" stroke="#78350f" strokeWidth="2.4" />
            <path d="M12 36H52M32 20V52" stroke="#ef4444" strokeWidth="2.5" />
            <path d="M32 20C25 11 19 15 26 20C33 15 39 11 32 20Z" fill="#ef4444" stroke="#78350f" strokeWidth="2" />
          </g>
        );

      case 'cardboard_roll':
        return (
          <g>
            <ellipse cx="32" cy="14" rx="13" ry="5" fill="#78350f" stroke="#451a03" strokeWidth="2.4" />
            <path
              d="M19 14V50C19 53 25 56 32 56C39 56 45 53 45 50V14"
              fill="#d97706"
              stroke="#451a03"
              strokeWidth="2.4"
            />
            <path d="M19 28L45 38" stroke="#92400e" strokeWidth="2" />
          </g>
        );

      case 'harissa_jar':
        return (
          <g>
            <rect x="19" y="8" width="26" height="6" rx="2" fill="#eab308" stroke="#0f172a" strokeWidth="2.2" />
            <rect
              x="16"
              y="14"
              width="32"
              height="42"
              rx="8"
              fill="#dc2626"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <rect x="20" y="24" width="24" height="18" rx="3" fill="#fef2f2" stroke="#0f172a" strokeWidth="1.8" />
            {/* Chili pepper graphic */}
            <path
              d="M26 35C30 37 36 35 39 29"
              stroke="#dc2626"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path d="M39 29L41 27" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'olive_oil_glass':
        return (
          <g>
            <rect x="27" y="5" width="10" height="8" rx="2" fill="#365314" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M27 13L21 24V53C21 56 24 58 28 58H36C40 58 43 56 43 53V24L37 13H27Z"
              fill="#4d7c0f"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <rect x="24" y="30" width="16" height="16" rx="2" fill="#ecfccb" />
            <circle cx="32" cy="38" r="4" fill="#65a30d" />
          </g>
        );

      case 'lemonade_glass':
        return (
          <g>
            <path
              d="M28 5H36L38 18L43 28V53C43 56 40 58 36 58H28C24 58 21 56 21 53V28L26 18L28 5Z"
              fill="#86efac"
              stroke="#14532d"
              strokeWidth="2.4"
            />
            <circle cx="32" cy="39" r="6" fill="#facc15" stroke="#14532d" strokeWidth="1.8" />
            <path d="M25 29V51" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
          </g>
        );

      case 'jam_jar':
        return (
          <g>
            <rect x="18" y="9" width="28" height="6" rx="2" fill="#f43f5e" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="16" y="15" width="32" height="40" rx="8" fill="#be123c" stroke="#0f172a" strokeWidth="2.4" />
            <ellipse cx="32" cy="35" rx="10" ry="8" fill="#ffe4e6" />
            <circle cx="32" cy="35" r="4" fill="#f43f5e" />
          </g>
        );

      case 'honey_jar':
        return (
          <g>
            <rect x="19" y="8" width="26" height="6" rx="2" fill="#78350f" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="15" y="14" width="34" height="41" rx="10" fill="#f59e0b" stroke="#451a03" strokeWidth="2.4" />
            <path d="M22 28L27 25L32 28V34L27 37L22 34V28ZM32 28L37 25L42 28V34L37 37L32 34V28Z" fill="#fef08a" stroke="#78350f" strokeWidth="1.6" />
          </g>
        );

      case 'flower_water':
        return (
          <g>
            <rect x="28" y="5" width="8" height="9" rx="2" fill="#0284c7" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M28 14C28 19 16 25 16 39C16 50 23 57 32 57C41 57 48 50 48 39C48 25 36 19 36 14H28Z"
              fill="#38bdf8"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <circle cx="32" cy="40" r="6" fill="#ffffff" />
            <circle cx="32" cy="40" r="2.5" fill="#facc15" />
          </g>
        );

      case 'olives_jar':
        return (
          <g>
            <rect x="19" y="8" width="26" height="6" rx="2" fill="#15803d" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="16" y="14" width="32" height="42" rx="8" fill="#dcfce7" stroke="#14532d" strokeWidth="2.4" />
            {[
              { x: 25, y: 26 },
              { x: 37, y: 28 },
              { x: 28, y: 38 },
              { x: 38, y: 42 },
              { x: 23, y: 46 },
            ].map((o, i) => (
              <ellipse key={i} cx={o.x} cy={o.y} rx="5" ry="6.5" fill="#65a30d" stroke="#14532d" strokeWidth="1.8" />
            ))}
          </g>
        );

      case 'capers_jar':
        return (
          <g>
            <rect x="21" y="10" width="22" height="6" rx="2" fill="#166534" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="18" y="16" width="28" height="38" rx="7" fill="#bbf7d0" stroke="#14532d" strokeWidth="2.4" />
            {[
              { x: 26, y: 26 },
              { x: 36, y: 27 },
              { x: 31, y: 34 },
              { x: 25, y: 41 },
              { x: 37, y: 42 },
              { x: 31, y: 47 },
            ].map((c, i) => (
              <circle key={i} cx={c.x} cy={c.y} r="3.5" fill="#15803d" />
            ))}
          </g>
        );

      case 'syrup_glass':
        return (
          <g>
            <rect x="27" y="5" width="10" height="7" rx="2" fill="#9f1239" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M27 12L21 24V53C21 56 24 58 28 58H36C40 58 43 56 43 53V24L37 12H27Z"
              fill="#e11d48"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <path d="M25 27V51" stroke="#fecdd3" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'sun_tomato_jar':
        return (
          <g>
            <rect x="19" y="9" width="26" height="6" rx="2" fill="#b45309" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="16" y="15" width="32" height="40" rx="8" fill="#fed7aa" stroke="#7c2d12" strokeWidth="2.4" />
            <path d="M23 28C27 24 35 24 39 28C35 34 27 34 23 28ZM24 41C28 37 36 37 40 41C36 47 28 47 24 41Z" fill="#b91c1c" />
          </g>
        );

      case 'banana_peel':
        return (
          <g>
            <path
              d="M32 10C32 10 34 26 24 38C16 47 10 46 8 43C14 40 22 32 27 14"
              fill="#facc15"
              stroke="#713f12"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M32 10C32 10 30 26 40 38C48 47 54 46 56 43C50 40 42 32 37 14"
              fill="#eab308"
              stroke="#713f12"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M32 10C32 25 32 42 32 53"
              stroke="#fef08a"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <rect x="29" y="6" width="6" height="6" rx="1.5" fill="#713f12" />
          </g>
        );

      case 'veg_peels':
        return (
          <g>
            <path d="M14 28C22 18 36 18 46 26" stroke="#16a34a" strokeWidth="6" strokeLinecap="round" />
            <path d="M18 40C28 32 42 34 50 44" stroke="#ea580c" strokeWidth="6" strokeLinecap="round" />
            <path d="M12 46C22 48 34 44 42 30" stroke="#65a30d" strokeWidth="5" strokeLinecap="round" />
          </g>
        );

      case 'orange_peels':
        return (
          <g>
            <path
              d="M16 36C14 22 26 14 38 18C48 22 50 36 40 44C30 52 20 46 24 36C27 28 36 28 36 34"
              stroke="#f97316"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M20 34C20 24 30 18 38 22" stroke="#ffedd5" strokeWidth="2" strokeLinecap="round" />
          </g>
        );

      case 'date_pits':
        return (
          <g>
            {[
              { cx: 22, cy: 26, r: -20 },
              { cx: 38, cy: 24, r: 15 },
              { cx: 26, cy: 42, r: 25 },
              { cx: 42, cy: 40, r: -15 },
            ].map((p, i) => (
              <g key={i} transform={`rotate(${p.r} ${p.cx} ${p.cy})`}>
                <ellipse cx={p.cx} cy={p.cy} rx="5.5" ry="11" fill="#78350f" stroke="#451a03" strokeWidth="2" />
                <line x1={p.cx} y1={p.cy - 8} x2={p.cx} y2={p.cy + 8} stroke="#451a03" strokeWidth="1.5" />
              </g>
            ))}
          </g>
        );

      case 'olive_pits':
        return (
          <g>
            {[
              { cx: 22, cy: 26 },
              { cx: 39, cy: 25 },
              { cx: 25, cy: 42 },
              { cx: 41, cy: 41 },
            ].map((p, i) => (
              <ellipse
                key={i}
                cx={p.cx}
                cy={p.cy}
                rx="6.5"
                ry="9"
                fill="#a16207"
                stroke="#451a03"
                strokeWidth="2"
              />
            ))}
          </g>
        );

      case 'coffee_grounds':
        return (
          <g>
            <path
              d="M10 46C14 30 22 22 32 22C42 22 50 30 54 46Z"
              fill="#451a03"
              stroke="#292524"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="24" cy="38" r="2" fill="#78350f" />
            <circle cx="35" cy="34" r="2.5" fill="#78350f" />
            <circle cx="40" cy="41" r="2" fill="#78350f" />
          </g>
        );

      case 'egg_shells':
        return (
          <g>
            <path
              d="M12 34C12 46 20 52 28 52C36 52 42 46 42 34L36 39L30 32L24 39L18 32L12 34Z"
              fill="#fef3c7"
              stroke="#78350f"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M28 24C28 14 35 10 42 10C49 10 54 14 54 24L48 20L42 26L36 20L28 24Z"
              fill="#fde68a"
              stroke="#78350f"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </g>
        );

      case 'couscous_leftovers':
        return (
          <g>
            <path d="M12 42H52C50 51 42 55 32 55C22 55 14 51 12 42Z" fill="#0284c7" stroke="#0f172a" strokeWidth="2.4" />
            <path d="M14 42C16 28 24 22 32 22C40 22 48 28 50 42H14Z" fill="#facc15" stroke="#78350f" strokeWidth="2.2" />
            <circle cx="26" cy="32" r="3" fill="#ea580c" />
            <circle cx="37" cy="34" r="3.5" fill="#16a34a" />
            <circle cx="31" cy="27" r="2.5" fill="#dc2626" />
          </g>
        );

      case 'mint_leaves':
        return (
          <g>
            <path
              d="M32 48V18M32 28C20 26 12 18 16 10C26 10 32 18 32 28ZM32 32C44 30 52 22 48 14C38 14 32 22 32 32ZM32 42C22 42 14 36 16 28C24 28 30 34 32 42Z"
              fill="#22c55e"
              stroke="#14532d"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        );

      case 'prickly_pear':
        return (
          <g>
            <ellipse cx="26" cy="34" rx="11" ry="15" fill="#f97316" stroke="#7c2d12" strokeWidth="2.4" />
            <ellipse cx="40" cy="38" rx="10" ry="13" fill="#84cc16" stroke="#365314" strokeWidth="2.4" />
            <circle cx="23" cy="28" r="1.5" fill="#431407" />
            <circle cx="29" cy="38" r="1.5" fill="#431407" />
            <circle cx="41" cy="35" r="1.5" fill="#1a2e05" />
          </g>
        );

      case 'apple_core':
        return (
          <g>
            <path d="M32 8V14" stroke="#78350f" strokeWidth="3" strokeLinecap="round" />
            <path d="M22 14H42C36 22 36 40 42 48H22C28 40 28 22 22 14Z" fill="#fef08a" stroke="#78350f" strokeWidth="2.4" />
            <path d="M20 14C24 11 40 11 44 14M20 48C24 52 40 52 44 48" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
            <circle cx="30" cy="30" r="1.8" fill="#451a03" />
            <circle cx="34" cy="33" r="1.8" fill="#451a03" />
          </g>
        );

      case 'dry_brick':
        return (
          <g>
            <path d="M14 44L32 14L50 44H14Z" fill="#fde68a" stroke="#92400e" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M22 40L34 22L44 40H22Z" fill="#fcd34d" stroke="#92400e" strokeWidth="1.8" />
          </g>
        );

      case 'dirty_pizza_box':
        return (
          <g>
            {/* Open greasy pizza box */}
            <path
              d="M10 34L32 22L54 34L32 48L10 34Z"
              fill="#d97706"
              stroke="#451a03"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M12 22L32 10L52 22L32 34L12 22Z"
              fill="#f59e0b"
              stroke="#451a03"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Greasy stains & leftover slice */}
            <circle cx="32" cy="35" r="9" fill="#78350f" opacity="0.65" />
            <circle cx="24" cy="33" r="4" fill="#92400e" opacity="0.6" />
            <path d="M28 30L39 34L31 41Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="1.5" />
          </g>
        );

      case 'ramadan_bread':
        return (
          <g>
            {/* Golden glow ring */}
            <circle cx="32" cy="32" r="26" fill="#fef08a" opacity="0.45" />
            {/* Round golden Khobz Tabouna / Ramadan bread */}
            <ellipse
              cx="32"
              cy="33"
              rx="22"
              ry="17"
              fill="#f59e0b"
              stroke="#78350f"
              strokeWidth="2.6"
            />
            <ellipse cx="32" cy="30" rx="18" ry="12" fill="#fbbf24" />
            {/* Score marks & sesame / nigella seeds */}
            <path
              d="M20 26L28 34M28 23L36 33M36 24L43 32"
              stroke="#92400e"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="25" cy="29" r="1.3" fill="#451a03" />
            <circle cx="33" cy="26" r="1.3" fill="#451a03" />
            <circle cx="39" cy="31" r="1.3" fill="#451a03" />
            <circle cx="30" cy="35" r="1.3" fill="#fef3c7" />
          </g>
        );

      case 'rigouta_tub':
        return (
          <g>
            {/* Traditional Béja Rigouta plastic tub */}
            <ellipse cx="32" cy="20" rx="20" ry="6" fill="#38bdf8" stroke="#0f172a" strokeWidth="2.3" />
            <path
              d="M14 21L18 49C18.5 53 24 55 32 55C40 55 45.5 53 46 49L50 21"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <path d="M16 32H48L47 42H17L16 32Z" fill="#dcfce7" />
            <circle cx="32" cy="37" r="4" fill="#22c55e" />
          </g>
        );

      case 'citronnade_bottle':
        return (
          <g>
            {/* Sahel fresh yellow citronnade bottle */}
            <rect x="26" y="5" width="12" height="6" rx="2" fill="#16a34a" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M21 18C21 13 26 11 26 11H38C38 11 43 13 43 18V53C43 56 40 58 36 58H28C24 58 21 56 21 53V18Z"
              fill="#fde047"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <rect x="21" y="27" width="22" height="12" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
            <circle cx="32" cy="33" r="4.5" fill="#fef9c3" stroke="#15803d" strokeWidth="1.8" />
          </g>
        );

      case 'legmi_bottle':
        return (
          <g>
            {/* Southern oasis palm sap (Legmi) bottle */}
            <rect x="26" y="5" width="12" height="6" rx="2" fill="#b45309" stroke="#0f172a" strokeWidth="2.2" />
            <path
              d="M22 18C22 13 26 11 26 11H38C38 11 42 13 42 18V53C42 56 39 58 35 58H29C25 58 22 56 22 53V18Z"
              fill="#fef3c7"
              stroke="#0f172a"
              strokeWidth="2.4"
            />
            <rect x="22" y="28" width="20" height="12" fill="#d97706" />
            <path d="M32 30V38M29 33L32 30L35 33" stroke="#fef3c7" strokeWidth="2" strokeLinecap="round" />
          </g>
        );

      case 'zlabia_bag':
        return (
          <g>
            {/* Béja Mkharek & Zlabia kraft paper cone */}
            <path
              d="M14 18L50 18L36 56H28L14 18Z"
              fill="#f59e0b"
              stroke="#451a03"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="26" cy="15" r="5" fill="#ea580c" stroke="#451a03" strokeWidth="2" />
            <circle cx="37" cy="15" r="5" fill="#d97706" stroke="#451a03" strokeWidth="2" />
            <path d="M22 28H42M25 38H39" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
          </g>
        );

      case 'makroudh_box':
        return (
          <g>
            {/* Kairouan Makroudh pastry box with diamond motif */}
            <rect x="10" y="18" width="44" height="34" rx="4" fill="#fef3c7" stroke="#78350f" strokeWidth="2.4" />
            <path d="M32 23L42 35L32 47L22 35L32 23Z" fill="#d97706" stroke="#451a03" strokeWidth="2" />
            <circle cx="32" cy="35" r="3" fill="#fef08a" />
          </g>
        );

      case 'halwa_box':
        return (
          <g>
            {/* Sfax Halwa Chamia cardboard box */}
            <rect x="12" y="16" width="40" height="36" rx="5" fill="#dbeafe" stroke="#1e3a8a" strokeWidth="2.4" />
            <rect x="17" y="22" width="30" height="16" rx="2" fill="#fbbf24" stroke="#78350f" strokeWidth="1.8" />
            <circle cx="27" cy="30" r="2" fill="#16a34a" />
            <circle cx="37" cy="30" r="2" fill="#16a34a" />
          </g>
        );

      case 'dates_box':
        return (
          <g>
            {/* Tozeur Deglet Nour date carton box */}
            <rect x="10" y="20" width="44" height="30" rx="4" fill="#fde68a" stroke="#78350f" strokeWidth="2.4" />
            <ellipse cx="32" cy="35" rx="14" ry="8" fill="#fef3c7" stroke="#92400e" strokeWidth="1.8" />
            <ellipse cx="27" cy="35" rx="3" ry="5" fill="#92400e" />
            <ellipse cx="33" cy="35" rx="3" ry="5" fill="#78350f" />
            <ellipse cx="39" cy="35" rx="3" ry="5" fill="#92400e" />
          </g>
        );

      case 'henna_bag':
        return (
          <g>
            {/* Gabès Henna kraft pouch */}
            <path
              d="M16 14H48L50 54H14L16 14Z"
              fill="#d97706"
              stroke="#451a03"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="35" r="9" fill="#15803d" stroke="#052e16" strokeWidth="2" />
            <path d="M29 35L32 30L35 35L32 40Z" fill="#86efac" />
          </g>
        );

      case 'geranium_flask':
        return (
          <g>
            {/* Traditional Nabeul long-neck Fashka glass flask */}
            <rect x="29" y="5" width="6" height="11" rx="2" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
            <path
              d="M29 16C28 23 17 28 17 41C17 51 24 57 32 57C40 57 47 51 47 41C47 28 36 23 35 16H29Z"
              fill="#6ee7b7"
              stroke="#064e3b"
              strokeWidth="2.4"
            />
            <circle cx="32" cy="41" r="6" fill="#ecfdf5" />
            <circle cx="32" cy="41" r="2.8" fill="#f43f5e" />
          </g>
        );

      case 'tuna_jar':
        return (
          <g>
            {/* Bizerte glass tuna jar */}
            <rect x="18" y="9" width="28" height="6" rx="2" fill="#0284c7" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="15" y="15" width="34" height="40" rx="8" fill="#fef9c3" stroke="#0f172a" strokeWidth="2.4" />
            <rect x="19" y="25" width="26" height="16" rx="3" fill="#0ea5e9" />
            <path d="M24 33C28 29 34 29 38 33L42 30V36L38 33C34 37 28 37 24 33Z" fill="#ffffff" />
          </g>
        );

      case 'octopus_jar':
        return (
          <g>
            {/* Kerkennah marinated octopus glass jar */}
            <rect x="19" y="9" width="26" height="6" rx="2" fill="#7c2d12" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="16" y="15" width="32" height="40" rx="8" fill="#ffedd5" stroke="#0f172a" strokeWidth="2.4" />
            <circle cx="32" cy="31" r="6" fill="#ea580c" />
            <path d="M26 36C24 41 22 44 20 45M30 37V46M34 37V46M38 36C40 41 42 44 44 45" stroke="#ea580c" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );

      case 'bsissa_jar':
        return (
          <g>
            {/* Tataouine Bsissa glass jar */}
            <rect x="19" y="8" width="26" height="6" rx="2" fill="#92400e" stroke="#0f172a" strokeWidth="2.2" />
            <rect x="16" y="14" width="32" height="41" rx="8" fill="#d97706" stroke="#451a03" strokeWidth="2.4" />
            <rect x="20" y="25" width="24" height="16" rx="3" fill="#fef3c7" />
            <path d="M26 33H38M32 28V38" stroke="#92400e" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );

      case 'brik_tunis':
        return (
          <g>
            {/* Golden triangular La Goulette Brik with parsley & lemon */}
            <path
              d="M10 46L32 14L54 46H10Z"
              fill="#f59e0b"
              stroke="#78350f"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="35" r="5.5" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.8" />
            <circle cx="32" cy="35" r="2.5" fill="#ea580c" />
          </g>
        );

      case 'zgougou_shells':
        return (
          <g>
            {/* Aleppo pine seed shells (Zgougou from Tabarka/Béja) */}
            {[
              { x: 22, y: 25, r: -25 },
              { x: 38, y: 24, r: 20 },
              { x: 28, y: 39, r: 10 },
              { x: 42, y: 40, r: -15 },
              { x: 20, y: 43, r: 30 },
            ].map((s, idx) => (
              <ellipse
                key={idx}
                cx={s.x}
                cy={s.y}
                rx="4.5"
                ry="8"
                transform={`rotate(${s.r} ${s.x} ${s.y})`}
                fill="#451a03"
                stroke="#1c1917"
                strokeWidth="1.8"
              />
            ))}
          </g>
        );

      case 'olive_pomace':
        return (
          <g>
            {/* Sfax olive mill pomace (Fitoura) mound with olive leaf */}
            <path
              d="M10 47C15 29 23 22 32 22C41 22 49 29 54 47Z"
              fill="#365314"
              stroke="#1a2e05"
              strokeWidth="2.4"
            />
            <path d="M32 22C32 14 40 10 46 12C44 18 38 22 32 22Z" fill="#65a30d" stroke="#1a2e05" strokeWidth="2" />
            <circle cx="25" cy="37" r="2.2" fill="#1a2e05" />
            <circle cx="36" cy="35" r="2.5" fill="#1a2e05" />
            <circle cx="31" cy="42" r="2" fill="#65a30d" />
          </g>
        );

      case 'almond_shells':
        return (
          <g>
            {/* Almond & pistachio shells from Centre */}
            <ellipse cx="23" cy="28" rx="8" ry="11" fill="#d97706" stroke="#78350f" strokeWidth="2.2" />
            <ellipse cx="40" cy="36" rx="8" ry="11" fill="#f59e0b" stroke="#78350f" strokeWidth="2.2" />
            <circle cx="22" cy="25" r="1.5" fill="#78350f" />
            <circle cx="25" cy="31" r="1.5" fill="#78350f" />
            <circle cx="39" cy="34" r="1.5" fill="#78350f" />
            <circle cx="42" cy="40" r="1.5" fill="#78350f" />
          </g>
        );

      case 'palm_fronds':
        return (
          <g>
            {/* Dry oasis palm fronds (Jérid) from Tozeur */}
            <path d="M14 50L50 14" stroke="#a16207" strokeWidth="3.2" strokeLinecap="round" />
            <path
              d="M22 42L14 32M28 36L20 24M34 30L26 18M40 24L34 12M22 42L32 50M28 36L40 44M34 30L46 38M40 24L52 30"
              stroke="#ca8a04"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>
        );

      case 'rouz_jerbi':
        return (
          <g>
            {/* Djerbian steamed spiced rice with greens & chickpeas */}
            <path d="M12 42H52C50 51 42 55 32 55C22 55 14 51 12 42Z" fill="#b45309" stroke="#451a03" strokeWidth="2.4" />
            <path d="M14 42C16 27 24 21 32 21C40 21 48 27 50 42H14Z" fill="#fde047" stroke="#78350f" strokeWidth="2.2" />
            <circle cx="25" cy="33" r="3" fill="#15803d" />
            <circle cx="36" cy="31" r="3" fill="#15803d" />
            <circle cx="32" cy="37" r="2.5" fill="#dc2626" />
            <circle cx="41" cy="37" r="2.5" fill="#ea580c" />
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      style={filterStyle}
    >
      {renderShape()}
    </svg>
  );
};
