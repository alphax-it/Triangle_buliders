import { motion } from 'framer-motion';

// Premium SVG Architectural Gradient Icons
export function ConsultIcon({ isHovered }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" width="34" height="34" aria-hidden="true">
      <defs>
        <linearGradient id="consultGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C32C" />
          <stop offset="100%" stopColor="#D99A00" />
        </linearGradient>
        <linearGradient id="consultBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1C18" />
          <stop offset="100%" stopColor="#3A3428" />
        </linearGradient>
      </defs>

      {/* Background blueprint sheet subtle shape */}
      <motion.rect
        x="6" y="8" width="28" height="34" rx="4"
        fill="url(#consultGoldGrad)"
        fillOpacity={isHovered ? '0.22' : '0.12'}
        stroke="url(#consultGoldGrad)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />

      {/* Main consultation bubble document */}
      <motion.path
        d="M12 14 H30 C32.2 14 34 15.8 34 18 V30 C34 32.2 32.2 34 30 34 H22 L15 39 V34 H12 C9.8 34 8 32.2 8 30 V18 C8 15.8 9.8 14 12 14 Z"
        fill={isHovered ? '#FFFFFF' : '#FFFDF5'}
        stroke={isHovered ? '#B37D00' : '#D99A00'}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Discussion lines */}
      <motion.path
        d="M14 21 H28"
        stroke={isHovered ? '#B37D00' : '#D99A00'}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <motion.path
        d="M14 26 H24"
        stroke={isHovered ? '#B37D00' : '#D99A00'}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Floating Sparkle / Innovation star */}
      <motion.path
        d="M38 10 L39.5 13.5 L43 15 L39.5 16.5 L38 20 L36.5 16.5 L33 15 L36.5 13.5 Z"
        fill="url(#consultGoldGrad)"
        animate={isHovered ? { scale: [1, 1.25, 1], rotate: [0, 90, 0] } : { scale: 1 }}
        transition={{ duration: 0.6 }}
      />
    </svg>
  );
}

export function PlanIcon({ isHovered }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" width="34" height="34" aria-hidden="true">
      <defs>
        <linearGradient id="planGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C32C" />
          <stop offset="100%" stopColor="#D99A00" />
        </linearGradient>
      </defs>

      {/* Architectural blueprint sheet */}
      <motion.rect
        x="6" y="7" width="36" height="34" rx="4"
        fill={isHovered ? '#FFFFFF' : '#FFFDF5'}
        stroke="url(#planGoldGrad)"
        strokeWidth="2"
      />

      {/* Grid Floor Plan lines */}
      <motion.path
        d="M6 18 H42 M6 29 H42 M18 7 V41 M30 7 V41"
        stroke={isHovered ? '#D99A00' : '#E8CCA0'}
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />

      {/* Prominent Architectural Wall boundary */}
      <motion.path
        d="M12 13 H36 V35 H12 Z"
        fill="url(#planGoldGrad)"
        fillOpacity={isHovered ? '0.25' : '0.15'}
        stroke={isHovered ? '#B37D00' : '#D99A00'}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Architect Compass / Drafting Triangle */}
      <motion.path
        d="M24 16 L31 31 H17 Z"
        fill="none"
        stroke="#171717"
        strokeWidth="1.8"
        strokeLinejoin="round"
        animate={isHovered ? { rotate: [0, 15, -15, 0] } : {}}
        style={{ originX: '24px', originY: '23px' }}
      />
      <circle cx="24" cy="24" r="2" fill="#D99A00" />
    </svg>
  );
}

export function BuildIcon({ isHovered }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" width="34" height="34" aria-hidden="true">
      <defs>
        <linearGradient id="buildGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5C32C" />
          <stop offset="100%" stopColor="#D99A00" />
        </linearGradient>
      </defs>

      {/* Foundation Base Strata */}
      <motion.path
        d="M6 40 H42"
        stroke={isHovered ? '#B37D00' : '#D99A00'}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Heavy Engineered Building Structure */}
      <motion.path
        d="M10 40 V20 L24 9 L38 20 V40"
        fill={isHovered ? '#FFFFFF' : '#FFFDF5'}
        stroke="url(#buildGoldGrad)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Reinforced Structural Columns */}
      <motion.path
        d="M16 40 V23 M32 40 V23 M24 20 V40"
        stroke={isHovered ? '#B37D00' : '#D99A00'}
        strokeWidth="2"
        strokeDasharray={isHovered ? 'none' : '3 2'}
      />

      {/* Construction Crane Jib top */}
      <motion.path
        d="M24 9 V4 M16 4 H36 L41 8"
        stroke="#171717"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={isHovered ? { y: [-1, 1, -1] } : {}}
      />
      <motion.circle cx="36" cy="11" r="1.5" fill="#D99A00" />

      {/* Safety Construction Brick Pattern in Centre */}
      <motion.rect
        x="20" y="27" width="8" height="13" rx="1"
        fill="url(#buildGoldGrad)"
        stroke="#171717"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function HandoverIcon({ isHovered }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" width="34" height="34" aria-hidden="true">
      <defs>
        <linearGradient id="handoverGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD452" />
          <stop offset="100%" stopColor="#D99A00" />
        </linearGradient>
      </defs>

      {/* Completed Villa House silhouette */}
      <motion.path
        d="M8 20 L24 7 L40 20 V39 C40 40.1 39.1 41 38 41 H10 C8.9 41 8 40.1 8 39 V20 Z"
        fill={isHovered ? '#FFFFFF' : '#FFFDF5'}
        stroke="url(#handoverGoldGrad)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Finished Front Door with Arched Trim */}
      <motion.path
        d="M19 41 V26 C19 24.3 20.3 23 22 23 H26 C27.7 23 29 24.3 29 26 V41"
        fill="url(#handoverGoldGrad)"
        fillOpacity={isHovered ? '0.35' : '0.2'}
        stroke={isHovered ? '#B37D00' : '#D99A00'}
        strokeWidth="1.8"
      />

      {/* Golden Handover Key Element */}
      <motion.g
        animate={isHovered ? { rotate: [0, -10, 10, 0], scale: [1, 1.15, 1] } : { scale: 1 }}
        style={{ originX: '33px', originY: '25px' }}
      >
        <circle cx="33" cy="22" r="5.5" stroke="#171717" strokeWidth="2" fill="url(#handoverGoldGrad)" />
        <circle cx="33" cy="22" r="2.2" fill="#FFFFFF" />
        <path d="M33 27.5 V37 M33 33 H36 M33 36 H35" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* Quality Seal / Ribbon Badge top left */}
      <motion.circle cx="15" cy="16" r="3" fill="url(#handoverGoldGrad)" stroke="#171717" strokeWidth="1.4" />
    </svg>
  );
}
