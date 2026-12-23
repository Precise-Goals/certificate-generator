import { ribbon, rosette } from "../lib/guilloche";

const engraving =
  rosette(260, 240, 250, 95, 16, 22) +
  rosette(1360, 700, 330, 120, 20, 26) +
  rosette(1360, 700, 130, 60, 12, 14) +
  ribbon(-40, 1640, 520, 110, 5, 26);

/** The engraved scene behind the glass, plus the filter that bends it. */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg className="engraving" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
        <path d={engraving} />
      </svg>
      <svg width="0" height="0">
        <filter id="glass-body" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="7" result="flow" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="soft" />
          <feDisplacementMap in="soft" in2="flow" scale="110" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </div>
  );
}
