import { useState } from 'react';
import { HeritageItem } from '../types/heritage';

interface HeritageMediaProps {
  item: HeritageItem;
  alt: string;
  className?: string;
  aspectClass?: string;
}

function PlateIllustration({ variant }: { variant: NonNullable<HeritageItem['plateVariant']> }) {
  const stroke = '#5C4A38';
  const accent = '#1E3A5F';
  const softFill = '#E7E1D6';
  const warmFill = '#DCD3C3';

  switch (variant) {
    case 'pattadakal':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F2EFE9" />
          <path d="M40 236 H360" stroke={stroke} strokeWidth="1" opacity="0.5" />
          {/* Left Nagara curvilinear spire */}
          <path d="M88 236 V185 Q92 125 128 92 Q164 125 168 185 V236 Z" fill={softFill} stroke={stroke} strokeWidth="1.2" />
          <path d="M102 182 H154 M96 202 H160 M108 158 H148 M116 134 H140" stroke={stroke} strokeWidth="0.9" opacity="0.65" />
          <circle cx="128" cy="84" r="6" fill={accent} opacity="0.85" />
          {/* Right Dravidian stepped shikhara */}
          <rect x="206" y="196" width="112" height="40" fill={warmFill} stroke={stroke} strokeWidth="1.2" />
          <rect x="218" y="170" width="88" height="26" fill={softFill} stroke={stroke} strokeWidth="1.2" />
          <rect x="232" y="146" width="60" height="24" fill={warmFill} stroke={stroke} strokeWidth="1.2" />
          <rect x="246" y="124" width="32" height="22" fill={softFill} stroke={stroke} strokeWidth="1.2" />
          <path d="M244 124 Q262 96 280 124 Z" fill={accent} opacity="0.22" stroke={stroke} strokeWidth="1.1" />
          <path d="M262 94 V104" stroke={accent} strokeWidth="1.5" />
          {/* Colonnade detail */}
          {[222, 242, 262, 282, 302].map((x) => (
            <line key={x} x1={x} y1="196" x2={x} y2="236" stroke={stroke} strokeWidth="0.9" opacity="0.6" />
          ))}
          <text x="128" y="258" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.6">NAGARA</text>
          <text x="262" y="258" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.6">DRAVIDIAN</text>
        </svg>
      );
    case 'shravanabelagola':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F0EDE6" />
          {/* Hill contour */}
          <path d="M20 265 Q110 212 200 206 Q290 212 380 265" fill={warmFill} stroke={stroke} strokeWidth="1" opacity="0.7" />
          {/* Monolithic halo & statue silhouette */}
          <circle cx="200" cy="108" r="56" fill="none" stroke={accent} strokeWidth="0.9" strokeDasharray="3 4" opacity="0.45" />
          <circle cx="200" cy="86" r="14" fill={softFill} stroke={stroke} strokeWidth="1.3" />
          <path d="M180 104 Q200 98 220 104 L224 164 L214 164 L211 124 L208 214 L192 214 L189 124 L186 164 L176 164 Z" fill={softFill} stroke={stroke} strokeWidth="1.3" />
          {/* Height dimension rule */}
          <line x1="274" y1="72" x2="274" y2="214" stroke={accent} strokeWidth="0.9" opacity="0.6" />
          <line x1="268" y1="72" x2="280" y2="72" stroke={accent} strokeWidth="0.9" opacity="0.6" />
          <line x1="268" y1="214" x2="280" y2="214" stroke={accent} strokeWidth="0.9" opacity="0.6" />
          <text x="286" y="146" fill={accent} fontSize="10" letterSpacing="1">57 FT</text>
          {/* Vines motif */}
          <path d="M190 212 Q184 192 192 174 M210 212 Q216 192 208 174" fill="none" stroke="#3F624D" strokeWidth="1" opacity="0.7" />
          <text x="200" y="256" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.8">VINDHYAGIRI MONOLITH</text>
        </svg>
      );
    case 'aihole':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F2EFE9" />
          {/* Apsidal Durga Temple Plan */}
          <path d="M110 198 L225 198 A65 65 0 0 0 225 68 L110 68 Z" fill={softFill} stroke={stroke} strokeWidth="1.3" />
          <path d="M132 176 L220 176 A43 43 0 0 0 220 90 L132 90 Z" fill="#F7F4EE" stroke={stroke} strokeWidth="1" />
          <rect x="148" y="108" width="52" height="50" fill={warmFill} stroke={stroke} strokeWidth="1" />
          <circle cx="232" cy="133" r="15" fill={accent} opacity="0.18" stroke={accent} strokeWidth="1" />
          {/* Perimeter columns */}
          {[122, 146, 170, 194, 218].map((x) => (
            <g key={x}>
              <circle cx={x} cy="78" r="2.8" fill={stroke} opacity="0.7" />
              <circle cx={x} cy="188" r="2.8" fill={stroke} opacity="0.7" />
            </g>
          ))}
          <text x="200" y="246" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.8">APSIDAL COLONNADE PLAN</text>
        </svg>
      );
    case 'golgumbaz':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EFECE6" />
          {/* Dome & Drum */}
          <path d="M126 144 A74 74 0 0 1 274 144 Z" fill={softFill} stroke={stroke} strokeWidth="1.4" />
          <path d="M140 144 A60 60 0 0 1 260 144" fill="none" stroke={accent} strokeWidth="0.9" strokeDasharray="3 4" opacity="0.65" />
          {/* Acoustic echo arcs */}
          <path d="M158 134 Q200 100 242 134" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.45" />
          <path d="M172 138 Q200 116 228 138" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.35" />
          {/* Cube base */}
          <rect x="118" y="144" width="164" height="90" fill={warmFill} stroke={stroke} strokeWidth="1.3" />
          <path d="M178 234 V196 A22 22 0 0 1 222 196 V234 Z" fill="#F7F4EE" stroke={stroke} strokeWidth="1.1" />
          {/* Minarets */}
          <rect x="92" y="114" width="26" height="120" fill={softFill} stroke={stroke} strokeWidth="1.2" />
          <rect x="282" y="114" width="26" height="120" fill={softFill} stroke={stroke} strokeWidth="1.2" />
          <path d="M90 114 Q105 94 120 114 Z M280 114 Q295 94 310 114 Z" fill={accent} opacity="0.2" stroke={stroke} strokeWidth="1" />
          <line x1="64" y1="234" x2="336" y2="234" stroke={stroke} strokeWidth="1" />
          <text x="200" y="258" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.6">44M UNSUPPORTED DOME · 7 ECHOES</text>
        </svg>
      );
    case 'chitradurga':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F2EFE9" />
          {/* Seven concentric fortification rings */}
          {[112, 96, 80, 64, 48, 34, 20].map((r, i) => (
            <ellipse
              key={r}
              cx="200"
              cy="142"
              rx={r * 1.15}
              ry={r * 0.72}
              fill="none"
              stroke={i % 2 === 0 ? stroke : accent}
              strokeWidth={i === 0 ? '1.6' : '0.9'}
              opacity={0.35 + i * 0.08}
            />
          ))}
          <circle cx="200" cy="142" r="5" fill={accent} />
          <text x="200" y="256" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.6">SEVEN CONCENTRIC RAMPARTS</text>
        </svg>
      );
    case 'dollukunitha':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F3EFE8" />
          {/* Acoustic rings & barrel drum motif */}
          <circle cx="200" cy="138" r="90" fill="none" stroke="#8B3A2B" strokeWidth="0.8" strokeDasharray="4 4" opacity="0.3" />
          <circle cx="200" cy="138" r="70" fill="none" stroke="#8B3A2B" strokeWidth="0.9" opacity="0.4" />
          <ellipse cx="144" cy="138" rx="18" ry="44" fill={warmFill} stroke={stroke} strokeWidth="1.3" />
          <path d="M144 94 L256 94 A18 44 0 0 1 256 182 L144 182" fill={softFill} stroke={stroke} strokeWidth="1.3" />
          <ellipse cx="256" cy="138" rx="18" ry="44" fill={warmFill} stroke={stroke} strokeWidth="1.3" />
          {/* Diagonal tension cords */}
          <path d="M158 98 L182 178 L206 98 L230 178 L244 102" fill="none" stroke="#8B3A2B" strokeWidth="1.2" opacity="0.7" />
          <text x="200" y="256" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.6">CEREMONIAL DOLLU CADENCE</text>
        </svg>
      );
    case 'kamsale':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F2EFE8" />
          {/* Paired brass cymbals */}
          <circle cx="164" cy="138" r="56" fill={warmFill} stroke="#8B5E34" strokeWidth="1.5" />
          <circle cx="164" cy="138" r="22" fill={softFill} stroke="#8B5E34" strokeWidth="1.2" />
          <circle cx="236" cy="138" r="56" fill={softFill} stroke={stroke} strokeWidth="1.4" opacity="0.9" />
          <circle cx="236" cy="138" r="22" fill={warmFill} stroke="#8B5E34" strokeWidth="1.2" />
          <circle cx="200" cy="138" r="78" fill="none" stroke="#8B5E34" strokeWidth="0.7" strokeDasharray="2 5" opacity="0.5" />
          <text x="200" y="256" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.6">PAIRED BRASS CYMBAL STUDY</text>
        </svg>
      );
    case 'veeragase':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F3EFE8" />
          {/* Shield emblem + ceremonial blade silhouette */}
          <circle cx="200" cy="138" r="66" fill={softFill} stroke="#8B3A2B" strokeWidth="1.4" />
          <circle cx="200" cy="138" r="46" fill="none" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <line x1="138" y1="202" x2="262" y2="74" stroke={stroke} strokeWidth="2.2" />
          <line x1="146" y1="168" x2="174" y2="196" stroke="#8B3A2B" strokeWidth="2" />
          <circle cx="200" cy="138" r="9" fill="#8B3A2B" opacity="0.85" />
          <text x="200" y="256" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.6">SHAIVA RITUAL EMBLEM</text>
        </svg>
      );
    case 'kambala':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#EEF1EE" />
          {/* Parallel flooded paddy tracks */}
          <path d="M55 112 H345 M55 140 H345" stroke="#2D5A3D" strokeWidth="1.4" opacity="0.65" />
          <path d="M55 168 H345 M55 196 H345" stroke="#2D5A3D" strokeWidth="1.4" opacity="0.65" />
          <rect x="55" y="112" width="290" height="28" fill="#2D5A3D" opacity="0.08" />
          <rect x="55" y="168" width="290" height="28" fill="#2D5A3D" opacity="0.08" />
          {/* Wave motion arrows */}
          <path d="M90 126 H270 M260 120 L272 126 L260 132" fill="none" stroke="#2D5A3D" strokeWidth="1.4" />
          <path d="M90 182 H295 M285 176 L297 182 L285 188" fill="none" stroke={accent} strokeWidth="1.4" />
          <line x1="318" y1="88" x2="318" y2="216" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" />
          <text x="200" y="256" textAnchor="middle" fill="#5A635A" fontSize="9" letterSpacing="1.6">PARALLEL PADDY TRACKS · TULU NADU</text>
        </svg>
      );
    case 'karaga':
      return (
        <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F2EFE8" />
          {/* Full moon circle */}
          <circle cx="200" cy="116" r="56" fill="#E8E1D3" stroke={stroke} strokeWidth="0.8" opacity="0.65" />
          {/* Floral pyramid kalasha */}
          <path d="M200 72 L166 164 L234 164 Z" fill={softFill} stroke="#8B5E34" strokeWidth="1.3" />
          <path d="M174 142 H226 M182 120 H218 M190 98 H210" stroke="#8B5E34" strokeWidth="1" opacity="0.7" />
          <ellipse cx="200" cy="190" rx="34" ry="26" fill={warmFill} stroke={stroke} strokeWidth="1.3" />
          <text x="200" y="256" textAnchor="middle" fill="#6B5E50" fontSize="9" letterSpacing="1.6">CHAITRA PURNIMA FLORAL KALASHA</text>
        </svg>
      );
  }
}

export function HeritageMedia({
  item,
  alt,
  className = '',
  aspectClass = 'aspect-[4/3]',
}: HeritageMediaProps) {
  const [failed, setFailed] = useState(false);

  if (item.image && !failed) {
    return (
      <div className={`relative overflow-hidden bg-[#ECE8E0] ${aspectClass} ${className}`}>
        <img
          src={item.image}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F2EFE9] border-b border-[#E5E0D8] ${aspectClass} ${className}`}>
      {item.plateVariant ? (
        <PlateIllustration variant={item.plateVariant} />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <span className="font-serif text-lg text-[#1C1917]">{item.title.en}</span>
          <span className="mt-1 text-xs text-[#78716C] tabular-nums">
            {item.accessionNumber}
          </span>
        </div>
      )}
    </div>
  );
}
