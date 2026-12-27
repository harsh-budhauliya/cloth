import { useId } from 'react';

interface JaguarBackdropProps {
  variant?: 'ivory' | 'charcoal';
  className?: string;
}

/**
 * Subtle organic jaguar-rosette jacquard background pattern inspired by the
 * HOWLX chrome-and-leopard emblem and shearling trim.
 */
export function JaguarBackdrop({ variant = 'ivory', className = '' }: JaguarBackdropProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const isCharcoal = variant === 'charcoal';

  const ringColor = isCharcoal ? '#c9964c' : '#2c2218';
  const fillColor = isCharcoal ? '#8d6229' : '#a87638';
  const dotColor = isCharcoal ? '#0e0c0a' : '#231b12';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        maskImage:
          'radial-gradient(92% 84% at 52% 48%, rgba(0,0,0,0.92) 30%, rgba(0,0,0,0.28) 78%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(92% 84% at 52% 48%, rgba(0,0,0,0.92) 30%, rgba(0,0,0,0.28) 78%, transparent 100%)',
      }}
    >
      <svg className="size-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id={`jaguar-${uid}`}
            width="240"
            height="240"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(-12)"
          >
            {/* Rosette 1 */}
            <g transform="translate(38 42)">
              <circle cx="0" cy="0" r="14" fill={fillColor} fillOpacity="0.48" />
              <path
                d="M-12,-8 C-16,-2 -15,8 -8,13 M6,-13 C13,-9 16,1 11,9 M-2,15 C5,16 10,12 12,8"
                fill="none"
                stroke={ringColor}
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <circle cx="-1" cy="1" r="2.6" fill={dotColor} fillOpacity="0.7" />
            </g>

            {/* Rosette 2 */}
            <g transform="translate(132 28) rotate(35)">
              <ellipse cx="0" cy="0" rx="16" ry="12" fill={fillColor} fillOpacity="0.42" />
              <path
                d="M-13,-6 C-17,2 -12,11 -4,12 M5,-12 C14,-10 18,-1 14,7 M-11,-9 C-4,-14 3,-13 7,-10"
                fill="none"
                stroke={ringColor}
                strokeWidth="4.4"
                strokeLinecap="round"
              />
              <circle cx="2" cy="0" r="2.2" fill={dotColor} fillOpacity="0.7" />
            </g>

            {/* Rosette 3 */}
            <g transform="translate(204 76) rotate(-25)">
              <circle cx="0" cy="0" r="13" fill={fillColor} fillOpacity="0.45" />
              <path
                d="M-11,-7 C-14,1 -11,10 -3,13 M6,-12 C14,-8 15,3 9,10 M-5,-12 C0,-14 4,-13 7,-11"
                fill="none"
                stroke={ringColor}
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <circle cx="-2" cy="2" r="2.3" fill={dotColor} fillOpacity="0.68" />
            </g>

            {/* Rosette 4 */}
            <g transform="translate(76 122) rotate(18)">
              <ellipse cx="0" cy="0" rx="17" ry="14" fill={fillColor} fillOpacity="0.46" />
              <path
                d="M-14,-8 C-18,1 -14,11 -5,14 M4,-14 C13,-12 18,-2 13,8 M-8,14 C0,16 7,14 11,10"
                fill="none"
                stroke={ringColor}
                strokeWidth="4.6"
                strokeLinecap="round"
              />
              <circle cx="1" cy="-1" r="2.8" fill={dotColor} fillOpacity="0.75" />
            </g>

            {/* Rosette 5 */}
            <g transform="translate(174 168) rotate(52)">
              <circle cx="0" cy="0" r="15" fill={fillColor} fillOpacity="0.44" />
              <path
                d="M-13,-6 C-16,3 -10,12 -2,14 M7,-13 C15,-8 16,2 11,10 M-10,-10 C-4,-15 3,-15 8,-12"
                fill="none"
                stroke={ringColor}
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              <circle cx="0" cy="2" r="2.4" fill={dotColor} fillOpacity="0.7" />
            </g>

            {/* Rosette 6 */}
            <g transform="translate(46 204) rotate(-40)">
              <ellipse cx="0" cy="0" rx="14" ry="11" fill={fillColor} fillOpacity="0.42" />
              <path
                d="M-12,-5 C-15,3 -10,10 -2,12 M5,-11 C13,-8 15,1 10,8"
                fill="none"
                stroke={ringColor}
                strokeWidth="3.9"
                strokeLinecap="round"
              />
              <circle cx="-1" cy="0" r="2.1" fill={dotColor} fillOpacity="0.72" />
            </g>

            {/* Organic solid jaguar flecks */}
            <ellipse cx="96" cy="64" rx="4.5" ry="3.2" transform="rotate(22 96 64)" fill={ringColor} fillOpacity="0.72" />
            <ellipse cx="152" cy="108" rx="5.2" ry="3.5" transform="rotate(-35 152 108)" fill={ringColor} fillOpacity="0.72" />
            <ellipse cx="26" cy="148" rx="4" ry="2.8" transform="rotate(42 26 148)" fill={ringColor} fillOpacity="0.68" />
            <ellipse cx="122" cy="198" rx="4.8" ry="3.4" transform="rotate(-15 122 198)" fill={ringColor} fillOpacity="0.74" />
            <ellipse cx="216" cy="208" rx="4.2" ry="3" transform="rotate(28 216 208)" fill={ringColor} fillOpacity="0.66" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#jaguar-${uid})`} />
      </svg>
    </div>
  );
}
