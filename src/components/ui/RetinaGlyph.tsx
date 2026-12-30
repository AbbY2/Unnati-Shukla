'use client';

// Engraved retina specimen used in condition cards / modals / timeline.
// Ink linework (currentColor from a `text-fg` parent); the affected/treated
// region is drawn in the single reserved accent.
export default function RetinaGlyph({
  affected = false,
  treated = false,
  className = '',
}: {
  accent?: string;
  affected?: boolean;
  treated?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 200" className={`text-fg ${className}`} aria-hidden fill="none">
      {/* fundus field */}
      <circle cx="100" cy="100" r="94" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.4" />
      {/* vessels */}
      <g stroke="currentColor" strokeWidth="2" opacity="0.6" strokeLinecap="round">
        <path d="M100,100 C80,70 60,55 30,45" />
        <path d="M100,100 C120,72 150,60 175,52" />
        <path d="M100,100 C85,135 70,160 45,175" />
        <path d="M100,100 C120,140 140,160 165,172" />
      </g>
      {/* optic disc */}
      <circle cx="100" cy="100" r="11" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.3" />
      {/* macula */}
      <circle cx="132" cy="112" r="15" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.1" strokeDasharray="2 5" />

      {/* affected region — reserved accent */}
      {affected && !treated && (
        <g className="text-accent">
          <circle cx="132" cy="112" r="22" fill="currentColor" fillOpacity="0.16">
            <animate attributeName="r" values="18;26;18" dur="2.6s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.22;0.08;0.22" dur="2.6s" repeatCount="indefinite" />
          </circle>
          <circle cx="132" cy="112" r="28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.5" />
        </g>
      )}
      {treated && (
        <g className="text-accent">
          <circle cx="132" cy="112" r="6" fill="currentColor" />
          <circle cx="132" cy="112" r="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.6">
            <animate attributeName="stroke-opacity" values="0.6;0.25;0.6" dur="3s" repeatCount="indefinite" />
          </circle>
        </g>
      )}
    </svg>
  );
}
