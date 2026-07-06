"use client";

import { motion, useAnimation } from "framer-motion";
import { useState, useCallback } from "react";

// ─── Individual hand-drawn SVG floating icons ───

function CherryBlossom({ size = 40 }: { size?: number }) {
  const controls = useAnimation();
  const [petalsScattered, setPetalsScattered] = useState(false);

  const onInteract = useCallback(() => {
    setPetalsScattered(true);
    controls.start({
      rotate: [0, 360],
      scale: [1, 1.3, 0.9, 1.1, 1],
      transition: { duration: 1.2, ease: "easeOut" },
    });
    setTimeout(() => setPetalsScattered(false), 1500);
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 50 50" fill="none" width={size} height={size}>
        {/* Five petals */}
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <motion.ellipse
            key={i}
            cx="25"
            cy="12"
            rx="7"
            ry="12"
            fill="#F7D6E0"
            stroke="#E8A0B4"
            strokeWidth="0.8"
            transform={`rotate(${angle}, 25, 25)`}
            animate={
              petalsScattered
                ? {
                  x: [0, Math.cos((angle * Math.PI) / 180) * 8, 0],
                  y: [0, Math.sin((angle * Math.PI) / 180) * 8, 0],
                  opacity: [1, 0.5, 1],
                }
                : {}
            }
            transition={{ duration: 0.8, delay: i * 0.05 }}
          />
        ))}
        {/* Center */}
        <circle cx="25" cy="25" r="5" fill="#FAEDCD" stroke="#D4A34B" strokeWidth="0.8" />
        <circle cx="24" cy="24" r="1.5" fill="#F0C86E" />
        <circle cx="26" cy="26" r="1" fill="#F0C86E" />
      </svg>
      {/* Scattered petals */}
      {petalsScattered &&
        [0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            animate={{
              opacity: 0,
              scale: 0.3,
              x: (i - 1) * 30 + Math.random() * 20,
              y: 20 + Math.random() * 30,
              rotate: Math.random() * 360,
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <svg viewBox="0 0 12 20" width="10" height="16" fill="none">
              <ellipse cx="6" cy="10" rx="5" ry="9" fill="#F7D6E0" opacity="0.7" />
            </svg>
          </motion.div>
        ))}
    </motion.div>
  );
}

function CoffeeCup({ size = 36 }: { size?: number }) {
  const controls = useAnimation();
  const [steaming, setSteaming] = useState(false);

  const onInteract = useCallback(() => {
    setSteaming(true);
    controls.start({
      rotate: [0, -15, 10, -5, 0],
      transition: { duration: 0.8 },
    });
    setTimeout(() => setSteaming(false), 2000);
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer relative"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 44 50" fill="none" width={size} height={size}>
        {/* Steam lines */}
        {[0, 1, 2].map((i) => (
          <motion.path
            key={i}
            d={`M${16 + i * 6} 12 Q${18 + i * 6} 6, ${16 + i * 6} 0`}
            stroke="#9B8B7E"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity={0.4}
            animate={
              steaming
                ? {
                  opacity: [0.2, 0.8, 0.2],
                  y: [0, -6, -12],
                  x: [0, (i - 1) * 2, 0],
                }
                : { opacity: [0.2, 0.5, 0.2], y: [0, -3, 0] }
            }
            transition={{
              duration: steaming ? 0.8 : 3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
        {/* Cup body */}
        <path
          d="M8 16 L8 38 Q8 44 16 44 L28 44 Q36 44 36 38 L36 16 Z"
          fill="#FAEDCD"
          stroke="#B8976E"
          strokeWidth="1.8"
        />
        {/* Coffee surface */}
        <ellipse cx="22" cy="18" rx="13" ry="3" fill="#D4A34B" opacity="0.4" />
        {/* Cup handle */}
        <path
          d="M36 22 Q44 22 44 30 Q44 38 36 38"
          stroke="#B8976E"
          strokeWidth="1.8"
          fill="none"
        />
        {/* Cute face on cup */}
        <circle cx="18" cy="30" r="1.5" fill="#8B7355" />
        <circle cx="26" cy="30" r="1.5" fill="#8B7355" />
        <path d="M19 34 Q22 37 25 34" stroke="#8B7355" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        {/* Blush */}
        <circle cx="15" cy="33" r="2.5" fill="#F7D6E0" opacity="0.5" />
        <circle cx="29" cy="33" r="2.5" fill="#F7D6E0" opacity="0.5" />
      </svg>
    </motion.div>
  );
}

function Butterfly({ size = 36 }: { size?: number }) {
  const controls = useAnimation();
  const [fluttering, setFluttering] = useState(false);

  const onInteract = useCallback(() => {
    setFluttering(true);
    controls.start({
      x: [0, 30, -20, 40, 0],
      y: [0, -20, -10, -30, 0],
      rotate: [0, 10, -10, 5, 0],
      transition: { duration: 2, ease: "easeInOut" },
    });
    setTimeout(() => setFluttering(false), 2500);
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 50 40" fill="none" width={size} height={size * 0.8}>
        {/* Left wings */}
        <motion.ellipse
          cx="17"
          cy="14"
          rx="12"
          ry="10"
          fill="#E8DFF5"
          stroke="#B8A9D4"
          strokeWidth="1"
          animate={
            fluttering
              ? { scaleX: [1, 0.3, 1, 0.3, 1] }
              : { scaleX: [1, 0.7, 1] }
          }
          transition={{
            duration: fluttering ? 0.4 : 2,
            repeat: Infinity,
          }}
          style={{ transformOrigin: "25px 20px" }}
        />
        <motion.ellipse
          cx="19"
          cy="28"
          rx="9"
          ry="8"
          fill="#D8E2DC"
          stroke="#9BB3A3"
          strokeWidth="1"
          animate={
            fluttering
              ? { scaleX: [1, 0.3, 1, 0.3, 1] }
              : { scaleX: [1, 0.7, 1] }
          }
          transition={{
            duration: fluttering ? 0.4 : 2,
            repeat: Infinity,
            delay: 0.05,
          }}
          style={{ transformOrigin: "25px 20px" }}
        />
        {/* Right wings */}
        <motion.ellipse
          cx="33"
          cy="14"
          rx="12"
          ry="10"
          fill="#F7D6E0"
          stroke="#E8A0B4"
          strokeWidth="1"
          animate={
            fluttering
              ? { scaleX: [1, 0.3, 1, 0.3, 1] }
              : { scaleX: [1, 0.7, 1] }
          }
          transition={{
            duration: fluttering ? 0.4 : 2,
            repeat: Infinity,
          }}
          style={{ transformOrigin: "25px 20px" }}
        />
        <motion.ellipse
          cx="31"
          cy="28"
          rx="9"
          ry="8"
          fill="#FAEDCD"
          stroke="#D4A34B"
          strokeWidth="1"
          animate={
            fluttering
              ? { scaleX: [1, 0.3, 1, 0.3, 1] }
              : { scaleX: [1, 0.7, 1] }
          }
          transition={{
            duration: fluttering ? 0.4 : 2,
            repeat: Infinity,
            delay: 0.05,
          }}
          style={{ transformOrigin: "25px 20px" }}
        />
        {/* Wing patterns */}
        <circle cx="15" cy="13" r="3" fill="#B8A9D4" opacity="0.4" />
        <circle cx="35" cy="13" r="3" fill="#E8A0B4" opacity="0.4" />
        {/* Body */}
        <ellipse cx="25" cy="20" rx="2.5" ry="14" fill="#8B7355" />
        {/* Antennae */}
        <path d="M24 7 Q20 2 17 3" stroke="#8B7355" strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M26 7 Q30 2 33 3" stroke="#8B7355" strokeWidth="1" fill="none" strokeLinecap="round" />
        <circle cx="17" cy="3" r="1.5" fill="#F0C86E" />
        <circle cx="33" cy="3" r="1.5" fill="#F0C86E" />
      </svg>
    </motion.div>
  );
}

function Notebook({ size = 34 }: { size?: number }) {
  const controls = useAnimation();
  const [isOpen, setIsOpen] = useState(false);

  const onInteract = useCallback(() => {
    setIsOpen(true);
    controls.start({
      rotateY: [0, -20, 0],
      scale: [1, 1.15, 1],
      transition: { duration: 0.8 },
    });
    setTimeout(() => setIsOpen(false), 1500);
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size, perspective: 400 }}
    >
      <svg viewBox="0 0 40 50" fill="none" width={size} height={size * 1.25}>
        {/* Book cover */}
        <rect x="6" y="3" width="30" height="42" rx="3" fill="#F3E9DC" stroke="#B8976E" strokeWidth="1.5" />
        {/* Spine */}
        <rect x="6" y="3" width="5" height="42" rx="2" fill="#D4A34B" opacity="0.4" />
        {/* Lines */}
        {[14, 20, 26, 32, 38].map((ly) => (
          <motion.line
            key={ly}
            x1="15"
            y1={ly}
            x2="32"
            y2={ly}
            stroke="#C5B8A5"
            strokeWidth="0.8"
            animate={isOpen ? { x2: [15, 32] } : {}}
            transition={{ duration: 0.3, delay: (ly - 14) * 0.05 }}
          />
        ))}
        {/* Heart doodle */}
        <motion.path
          d="M22 9 C22 7 19 6 19 8 C19 10 22 13 22 13 C22 13 25 10 25 8 C25 6 22 7 22 9 Z"
          fill="#F7D6E0"
          stroke="#E8A0B4"
          strokeWidth="0.6"
          animate={isOpen ? { scale: [1, 1.3, 1] } : {}}
          transition={{ duration: 0.5 }}
          style={{ transformOrigin: "22px 10px" }}
        />
        {/* Pencil */}
        <motion.g
          animate={isOpen ? { rotate: [-5, 5, -5], x: [0, 2, 0] } : {}}
          transition={{ duration: 0.6, repeat: isOpen ? 2 : 0 }}
          style={{ transformOrigin: "35px 45px" }}
        >
          <rect x="33" y="20" width="3" height="22" rx="1" fill="#FAEDCD" stroke="#B8976E" strokeWidth="0.8" />
          <polygon points="33,42 36,42 34.5,47" fill="#F3E9DC" stroke="#B8976E" strokeWidth="0.6" />
          <rect x="33" y="20" width="3" height="3" rx="0.5" fill="#E88B7A" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function CloudPuff({ size = 48 }: { size?: number }) {
  const controls = useAnimation();

  const onInteract = useCallback(() => {
    controls.start({
      scale: [1, 1.4, 1.1, 1],
      opacity: [0.7, 0.3, 0.6, 0.7],
      x: [0, 15, -5, 0],
      transition: { duration: 1.5, ease: "easeOut" },
    });
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size * 0.6 }}
    >
      <svg viewBox="0 0 60 35" fill="none" width={size} height={size * 0.6}>
        <circle cx="20" cy="20" r="12" fill="#F8F5F2" stroke="#E0D6CC" strokeWidth="1" />
        <circle cx="35" cy="18" r="14" fill="#FFF9F5" stroke="#E0D6CC" strokeWidth="1" />
        <circle cx="48" cy="22" r="10" fill="#F8F5F2" stroke="#E0D6CC" strokeWidth="1" />
        <circle cx="28" cy="12" r="10" fill="#FFF9F5" stroke="#E0D6CC" strokeWidth="1" />
        {/* Cute face */}
        <circle cx="30" cy="20" r="1" fill="#B8A9B4" />
        <circle cx="36" cy="20" r="1" fill="#B8A9B4" />
        <path d="M31 23 Q33 25 35 23" stroke="#B8A9B4" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

function Sparkle({ size = 24 }: { size?: number }) {
  const controls = useAnimation();

  const onInteract = useCallback(() => {
    controls.start({
      scale: [1, 2, 0, 1],
      rotate: [0, 180, 360],
      transition: { duration: 0.8 },
    });
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 30 30" fill="none" width={size} height={size}>
        <path
          d="M15 2 L17 12 L27 15 L17 18 L15 28 L13 18 L3 15 L13 12 Z"
          fill="#F0C86E"
          stroke="#D4A34B"
          strokeWidth="0.8"
        />
        <path
          d="M15 8 L16 13 L21 15 L16 17 L15 22 L14 17 L9 15 L14 13 Z"
          fill="#FFF3D6"
          opacity="0.6"
        />
      </svg>
    </motion.div>
  );
}

function LeafSprig({ size = 32 }: { size?: number }) {
  const controls = useAnimation();
  const [rustled, setRustled] = useState(false);

  const onInteract = useCallback(() => {
    setRustled(true);
    controls.start({
      rotate: [0, 25, -20, 15, -10, 0],
      transition: { duration: 1 },
    });
    setTimeout(() => setRustled(false), 1500);
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer relative"
      style={{ width: size, height: size, transformOrigin: "bottom center" }}
    >
      <svg viewBox="0 0 40 50" fill="none" width={size} height={size * 1.25}>
        {/* Stem */}
        <path d="M20 48 Q20 30 22 10" stroke="#7E9B6B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Leaves */}
        <motion.path
          d="M22 15 Q32 10 28 20 Q22 18 22 15 Z"
          fill="#CCD5AE"
          stroke="#8DB580"
          strokeWidth="0.8"
          animate={rustled ? { rotate: [0, 10, 0] } : {}}
          style={{ transformOrigin: "22px 15px" }}
        />
        <motion.path
          d="M22 22 Q10 16 14 26 Q20 24 22 22 Z"
          fill="#A3C98E"
          stroke="#7E9B6B"
          strokeWidth="0.8"
          animate={rustled ? { rotate: [0, -10, 0] } : {}}
          transition={{ delay: 0.1 }}
          style={{ transformOrigin: "22px 22px" }}
        />
        <motion.path
          d="M22 30 Q34 24 30 34 Q22 32 22 30 Z"
          fill="#CCD5AE"
          stroke="#8DB580"
          strokeWidth="0.8"
          animate={rustled ? { rotate: [0, 10, 0] } : {}}
          transition={{ delay: 0.15 }}
          style={{ transformOrigin: "22px 30px" }}
        />
        <motion.path
          d="M21 38 Q12 34 15 42 Q20 40 21 38 Z"
          fill="#A3C98E"
          stroke="#7E9B6B"
          strokeWidth="0.8"
          animate={rustled ? { rotate: [0, -8, 0] } : {}}
          transition={{ delay: 0.2 }}
          style={{ transformOrigin: "21px 38px" }}
        />
      </svg>
      {/* Leaf particles when rustled */}
      {rustled &&
        [0, 1].map((i) => (
          <motion.div
            key={i}
            className="absolute top-0"
            initial={{ opacity: 0.8, x: 0, y: 0 }}
            animate={{
              opacity: 0,
              x: (i === 0 ? 1 : -1) * 25,
              y: 30,
              rotate: i * 180 + 90,
            }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <svg viewBox="0 0 10 8" width="8" height="6" fill="none">
              <ellipse cx="5" cy="4" rx="4" ry="3" fill="#CCD5AE" opacity="0.6" />
            </svg>
          </motion.div>
        ))}
    </motion.div>
  );
}

function MoonCrescent({ size = 28 }: { size?: number }) {
  const controls = useAnimation();
  const [glowing, setGlowing] = useState(false);

  const onInteract = useCallback(() => {
    setGlowing(true);
    controls.start({
      rotate: [0, -30, 15, 0],
      scale: [1, 1.2, 1],
      transition: { duration: 1 },
    });
    setTimeout(() => setGlowing(false), 2000);
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer relative"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 35 35" fill="none" width={size} height={size}>
        {/* Glow */}
        {glowing && (
          <motion.circle
            cx="17"
            cy="17"
            r="16"
            fill="#FAEDCD"
            opacity="0.3"
            initial={{ r: 10, opacity: 0 }}
            animate={{ r: 16, opacity: 0.3 }}
          />
        )}
        {/* Moon */}
        <path
          d="M22 4 A14 14 0 1 0 22 30 A10 10 0 1 1 22 4 Z"
          fill="#FAEDCD"
          stroke="#D4A34B"
          strokeWidth="1"
        />
        {/* Cute zzz */}
        {glowing && (
          <>
            <motion.text
              x="24"
              y="12"
              fontSize="6"
              fill="#D4A34B"
              fontWeight="bold"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: [0, 1, 0], y: [5, -2, -8] }}
              transition={{ duration: 1.5, repeat: 1 }}
            >
              z
            </motion.text>
            <motion.text
              x="28"
              y="8"
              fontSize="5"
              fill="#D4A34B"
              fontWeight="bold"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: [0, 1, 0], y: [5, -2, -8] }}
              transition={{ duration: 1.5, repeat: 1, delay: 0.3 }}
            >
              z
            </motion.text>
          </>
        )}
        {/* Stars around moon */}
        <motion.circle
          cx="28"
          cy="8"
          r="1"
          fill="#F0C86E"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <motion.circle
          cx="8"
          cy="6"
          r="0.8"
          fill="#F0C86E"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
        />
      </svg>
    </motion.div>
  );
}

function CodeBrackets({ size = 32 }: { size?: number }) {
  const controls = useAnimation();
  const [typing, setTyping] = useState(false);

  const onInteract = useCallback(() => {
    setTyping(true);
    controls.start({
      scale: [1, 1.15, 1],
      transition: { duration: 0.6 },
    });
    setTimeout(() => setTyping(false), 2000);
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 44 40" fill="none" width={size} height={size * 0.9}>
        {/* Left bracket */}
        <path
          d="M14 8 L6 20 L14 32"
          stroke="#9B8BC5"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right bracket */}
        <path
          d="M30 8 L38 20 L30 32"
          stroke="#9B8BC5"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Slash */}
        <line x1="25" y1="6" x2="19" y2="34" stroke="#E8A0B4" strokeWidth="2" strokeLinecap="round" />
        {/* Typing cursor */}
        <motion.line
          x1="22"
          y1="14"
          x2="22"
          y2="26"
          stroke="#F0C86E"
          strokeWidth="2"
          strokeLinecap="round"
          animate={typing ? { opacity: [1, 0, 1] } : { opacity: 0 }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
        {/* Dot particles when typing */}
        {typing && (
          <>
            <motion.circle
              cx="22"
              cy="20"
              r="2"
              fill="#E8DFF5"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], x: [-10, -20], y: [-5, -15] }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <motion.circle
              cx="22"
              cy="20"
              r="1.5"
              fill="#F7D6E0"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], x: [10, 20], y: [-3, -12] }}
              transition={{ duration: 0.8, delay: 0.4 }}
            />
          </>
        )}
      </svg>
    </motion.div>
  );
}

function StarDoodle({ size = 22 }: { size?: number }) {
  const controls = useAnimation();

  const onInteract = useCallback(() => {
    controls.start({
      rotate: [0, 72, 144, 216, 288, 360],
      scale: [1, 1.5, 1, 1.5, 1, 1],
      transition: { duration: 1 },
    });
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 30 30" fill="none" width={size} height={size}>
        <path
          d="M15 2 L18 11 L28 11 L20 17 L23 27 L15 21 L7 27 L10 17 L2 11 L12 11 Z"
          fill="#F0C86E"
          stroke="#D4A34B"
          strokeWidth="1"
        />
        <path
          d="M15 7 L17 13 L23 13 L18 17 L20 23 L15 19 L10 23 L12 17 L7 13 L13 13 Z"
          fill="#FFF3D6"
          opacity="0.5"
        />
      </svg>
    </motion.div>
  );
}

function LaptopDoodle({ size = 34 }: { size?: number }) {
  const controls = useAnimation();
  const [screenOn, setScreenOn] = useState(false);

  const onInteract = useCallback(() => {
    setScreenOn(true);
    controls.start({
      y: [0, -5, 0],
      transition: { duration: 0.5 },
    });
    setTimeout(() => setScreenOn(false), 2000);
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 46 38" fill="none" width={size} height={size * 0.82}>
        {/* Screen */}
        <rect x="8" y="3" width="30" height="22" rx="3" fill="#3D3229" stroke="#2A2118" strokeWidth="1.5" />
        <motion.rect
          x="11"
          y="6"
          width="24"
          height="16"
          rx="1.5"
          fill={screenOn ? "#E8DFF5" : "#1E1A14"}
          animate={screenOn ? { fill: ["#1E1A14", "#E8DFF5"] } : {}}
          transition={{ duration: 0.3 }}
        />
        {/* Code lines on screen when active */}
        {screenOn && (
          <>
            <motion.rect x="14" y="9" width="10" height="1.5" rx="0.5" fill="#CCD5AE"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.2 }} style={{ transformOrigin: "left" }}
            />
            <motion.rect x="14" y="12.5" width="16" height="1.5" rx="0.5" fill="#F7D6E0"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.35 }} style={{ transformOrigin: "left" }}
            />
            <motion.rect x="14" y="16" width="8" height="1.5" rx="0.5" fill="#FAEDCD"
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5 }} style={{ transformOrigin: "left" }}
            />
          </>
        )}
        {/* Base */}
        <path d="M4 27 L42 27 L38 30 L8 30 Z" fill="#D4B896" stroke="#8B7355" strokeWidth="1.2" />
        {/* Trackpad */}
        <rect x="19" y="27.5" width="8" height="1.5" rx="0.5" fill="#C5B8A5" />
      </svg>
    </motion.div>
  );
}

function BookStack({ size = 30 }: { size?: number }) {
  const controls = useAnimation();

  const onInteract = useCallback(() => {
    controls.start({
      y: [0, -8, 0],
      transition: { duration: 0.6, type: "spring" },
    });
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 40 44" fill="none" width={size} height={size * 1.1}>
        {/* Book 1 (bottom) */}
        <motion.rect x="6" y="30" width="28" height="8" rx="2" fill="#E8DFF5" stroke="#B8A9D4" strokeWidth="1"
          whileHover={{ x: -3 }}
        />
        <rect x="6" y="30" width="3" height="8" rx="1" fill="#B8A9D4" opacity="0.5" />
        {/* Book 2 (middle) */}
        <motion.rect x="8" y="21" width="26" height="8" rx="2" fill="#F7D6E0" stroke="#E8A0B4" strokeWidth="1"
          whileHover={{ x: 3 }}
        />
        <rect x="8" y="21" width="3" height="8" rx="1" fill="#E8A0B4" opacity="0.5" />
        {/* Book 3 (top) */}
        <motion.rect x="5" y="12" width="30" height="8" rx="2" fill="#CCD5AE" stroke="#8DB580" strokeWidth="1"
          whileHover={{ x: -2 }}
        />
        <rect x="5" y="12" width="3" height="8" rx="1" fill="#8DB580" opacity="0.5" />
        {/* Bookmark */}
        <path d="M28 12 L28 6 L32 9 L36 6 L36 12" fill="#FAEDCD" stroke="#D4A34B" strokeWidth="0.8" />
      </svg>
    </motion.div>
  );
}

function TulipFlower({ size = 28 }: { size?: number }) {
  const controls = useAnimation();

  const onInteract = useCallback(() => {
    controls.start({
      rotate: [0, -15, 15, -10, 5, 0],
      transition: { duration: 1, type: "spring" },
    });
  }, [controls]);

  return (
    <motion.div
      onMouseEnter={onInteract}
      onClick={onInteract}
      animate={controls}
      className="cursor-pointer"
      style={{ width: size, height: size * 1.5, transformOrigin: "bottom center" }}
    >
      <svg viewBox="0 0 30 45" fill="none" width={size} height={size * 1.5}>
        {/* Stem */}
        <path d="M15 20 L15 42" stroke="#7E9B6B" strokeWidth="2" strokeLinecap="round" />
        {/* Leaf */}
        <path d="M15 32 Q8 28 10 35 Q13 33 15 32 Z" fill="#A3C98E" stroke="#7E9B6B" strokeWidth="0.8" />
        {/* Petals */}
        <path d="M15 20 Q8 10 10 5 Q15 8 15 4 Q15 8 20 5 Q22 10 15 20 Z" fill="#F7D6E0" stroke="#E8A0B4" strokeWidth="1" />
        <path d="M15 18 Q11 12 12 8 Q15 10 15 7" fill="#FBE3EB" opacity="0.5" />
      </svg>
    </motion.div>
  );
}

// ─── Floating Object Config ───
export interface FloatingIconConfig {
  id: string;
  component: React.FC<{ size?: number }>;
  size: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  depth: number;
}

export const floatingIcons: FloatingIconConfig[] = [
  { id: "blossom", component: CherryBlossom, size: 40, x: 8, y: 15, delay: 0, duration: 7, depth: 0.3 },
  { id: "butterfly", component: Butterfly, size: 38, x: 85, y: 18, delay: 1, duration: 9, depth: 0.6 },
  { id: "sparkle1", component: Sparkle, size: 22, x: 15, y: 72, delay: 0.5, duration: 5, depth: 0.2 },
  { id: "notebook", component: Notebook, size: 32, x: 75, y: 65, delay: 2, duration: 8, depth: 0.5 },
  { id: "star", component: StarDoodle, size: 22, x: 92, y: 42, delay: 1.5, duration: 6, depth: 0.4 },
  { id: "cloud", component: CloudPuff, size: 50, x: 18, y: 8, delay: 0, duration: 14, depth: 0.1 },
  { id: "leaf", component: LeafSprig, size: 30, x: 5, y: 48, delay: 3, duration: 8, depth: 0.4 },
  { id: "books", component: BookStack, size: 30, x: 72, y: 80, delay: 1, duration: 7, depth: 0.5 },
  { id: "coffee", component: CoffeeCup, size: 32, x: 88, y: 75, delay: 2.5, duration: 6, depth: 0.3 },
  { id: "laptop", component: LaptopDoodle, size: 34, x: 28, y: 85, delay: 0.5, duration: 9, depth: 0.6 },
  { id: "tulip", component: TulipFlower, size: 28, x: 50, y: 10, delay: 1.8, duration: 7, depth: 0.35 },
  { id: "code", component: CodeBrackets, size: 28, x: 62, y: 38, delay: 3.5, duration: 11, depth: 0.25 },
  { id: "sparkle2", component: Sparkle, size: 18, x: 38, y: 62, delay: 2, duration: 6, depth: 0.45 },
  { id: "moon", component: MoonCrescent, size: 26, x: 93, y: 8, delay: 0, duration: 10, depth: 0.15 },
  { id: "blossom2", component: CherryBlossom, size: 28, x: 10, y: 35, delay: 4, duration: 8, depth: 0.55 },
];
