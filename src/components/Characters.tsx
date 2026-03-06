"use client";

import { motion } from "framer-motion";

export function RobotCharacter({ className = "", size = 60 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect x="25" y="30" width="50" height="45" rx="8" fill="#6BC5FF" stroke="#1A1A2E" strokeWidth="3" />
      <rect x="35" y="10" width="30" height="25" rx="6" fill="#FFE566" stroke="#1A1A2E" strokeWidth="3" />
      <circle cx="43" cy="22" r="4" fill="#1A1A2E" />
      <circle cx="57" cy="22" r="4" fill="#1A1A2E" />
      <motion.circle
        cx="43" cy="22" r="4" fill="#1A1A2E"
        animate={{ scaleY: [1, 0.1, 1] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
      />
      <motion.circle
        cx="57" cy="22" r="4" fill="#1A1A2E"
        animate={{ scaleY: [1, 0.1, 1] }}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
      />
      <rect x="44" y="26" width="12" height="3" rx="1" fill="#1A1A2E" />
      <rect x="15" y="40" width="12" height="8" rx="3" fill="#FF6B9D" stroke="#1A1A2E" strokeWidth="2" />
      <rect x="73" y="40" width="12" height="8" rx="3" fill="#FF6B9D" stroke="#1A1A2E" strokeWidth="2" />
      <rect x="30" y="45" width="15" height="12" rx="3" fill="#FFF8E7" stroke="#1A1A2E" strokeWidth="2" />
      <rect x="55" y="45" width="15" height="12" rx="3" fill="#FFF8E7" stroke="#1A1A2E" strokeWidth="2" />
      <motion.rect
        x="33" y="48" width="4" height="4" rx="1" fill="#7FE5A2"
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
      />
      <motion.rect
        x="40" y="48" width="4" height="4" rx="1" fill="#FF6B6B"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <rect x="32" y="75" width="14" height="15" rx="3" fill="#B388FF" stroke="#1A1A2E" strokeWidth="2" />
      <rect x="54" y="75" width="14" height="15" rx="3" fill="#B388FF" stroke="#1A1A2E" strokeWidth="2" />
      <line x1="50" y1="5" x2="50" y2="12" stroke="#1A1A2E" strokeWidth="2" />
      <motion.circle
        cx="50" cy="4" r="3" fill="#FF6B9D" stroke="#1A1A2E" strokeWidth="2"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
    </motion.svg>
  );
}

export function GearCharacter({ className = "", size = 50 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
    >
      <path
        d="M50 15 L55 25 L65 20 L63 32 L75 32 L68 42 L78 48 L68 52 L75 62 L63 60 L65 72 L55 67 L50 78 L45 67 L35 72 L37 60 L25 62 L32 52 L22 48 L32 42 L25 32 L37 32 L35 20 L45 25 Z"
        fill="#FFE566"
        stroke="#1A1A2E"
        strokeWidth="3"
      />
      <circle cx="50" cy="48" r="14" fill="#FFF8E7" stroke="#1A1A2E" strokeWidth="3" />
      <circle cx="50" cy="48" r="6" fill="#1A1A2E" />
    </motion.svg>
  );
}

export function StarCharacter({ className = "", size = 30 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      <polygon
        points="50,5 63,35 95,40 72,62 78,95 50,78 22,95 28,62 5,40 37,35"
        fill="#FFA64D"
        stroke="#1A1A2E"
        strokeWidth="3"
      />
      <circle cx="42" cy="45" r="4" fill="#1A1A2E" />
      <circle cx="58" cy="45" r="4" fill="#1A1A2E" />
      <path d="M42 58 Q50 66 58 58" fill="none" stroke="#1A1A2E" strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  );
}

export function BoltCharacter({ className = "", size = 35 }: { className?: string; size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      animate={{ y: [0, -5, 0], opacity: [0.8, 1, 0.8] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <polygon
        points="55,5 25,52 45,52 38,95 75,42 52,42"
        fill="#FFE566"
        stroke="#1A1A2E"
        strokeWidth="3"
      />
    </motion.svg>
  );
}

export function FloatingParticles() {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 4 + Math.random() * 8,
    color: ["#FFE566", "#FF6B9D", "#6BC5FF", "#7FE5A2", "#B388FF", "#FFA64D"][i % 6],
    duration: 3 + Math.random() * 4,
    delay: Math.random() * 2,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full border-2 border-brutDark"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 10, -10, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
