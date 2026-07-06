"use client";

import { motion } from "framer-motion";

// ─── NutriTrackr: A cute bowl with floating food items ───
export function NutriTrackrIcon({ size = 120 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Bowl */}
      <motion.path
        d="M25 55 C25 55, 20 90, 60 90 C100 90, 95 55, 95 55"
        stroke="#8B7355"
        strokeWidth="3"
        fill="#FEFAE0"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      {/* Bowl rim */}
      <motion.ellipse
        cx="60"
        cy="55"
        rx="37"
        ry="8"
        fill="#F5E6C8"
        stroke="#8B7355"
        strokeWidth="2.5"
      />

      {/* Salad leaf 1 */}
      <motion.path
        d="M45 48 C40 35, 55 30, 50 45"
        fill="#8DB580"
        stroke="#6B9B5E"
        strokeWidth="1.5"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring" }}
      />
      {/* Salad leaf 2 */}
      <motion.path
        d="M65 45 C70 30, 80 38, 68 48"
        fill="#A3C98E"
        stroke="#6B9B5E"
        strokeWidth="1.5"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring" }}
      />

      {/* Tomato */}
      <motion.circle
        cx="55"
        cy="44"
        r="7"
        fill="#E88B7A"
        stroke="#C9685A"
        strokeWidth="1.5"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
      />
      {/* Tomato stem */}
      <motion.path d="M55 37 L55 35 M53 36 L55 35 L57 36" stroke="#6B9B5E" strokeWidth="1.5" strokeLinecap="round" />

      {/* Carrot slice */}
      <motion.circle
        cx="70"
        cy="47"
        r="5"
        fill="#F5B97A"
        stroke="#D4944B"
        strokeWidth="1.5"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.7, type: "spring", stiffness: 300 }}
      />
      <motion.circle cx="70" cy="47" r="2.5" fill="#FCEBC8" opacity="0.6" />

      {/* Floating sparkle - AI indicator */}
      <motion.g
        animate={{ y: [0, -5, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <path d="M40 25 L42 20 L44 25 L49 27 L44 29 L42 34 L40 29 L35 27 Z" fill="#F0C86E" />
      </motion.g>

      {/* Small hearts/plus signs around bowl */}
      <motion.text
        x="85"
        y="40"
        fontSize="12"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
      >
        ✨
      </motion.text>
    </motion.svg>
  );
}

// ─── StudyBuddies: Books with a video call screen ───
export function StudyBuddiesIcon({ size = 120 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Laptop screen */}
      <motion.rect
        x="25"
        y="25"
        width="70"
        height="50"
        rx="6"
        fill="#3D3229"
        stroke="#2A2118"
        strokeWidth="2.5"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      {/* Screen content area */}
      <rect x="30" y="30" width="60" height="40" rx="3" fill="#1E1A14" />

      {/* Video call grid - 4 cute faces */}
      {/* Person 1 */}
      <rect x="33" y="33" width="26" height="16" rx="2" fill="#E8DFF5" />
      <motion.circle cx="46" cy="39" r="4" fill="#F7D6E0"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0 }}
      />
      <circle cx="44.5" cy="38" r="1" fill="#3D3229" />
      <circle cx="47.5" cy="38" r="1" fill="#3D3229" />
      <path d="M44 41 Q46 43 48 41" stroke="#3D3229" strokeWidth="0.8" fill="none" strokeLinecap="round" />

      {/* Person 2 */}
      <rect x="61" y="33" width="26" height="16" rx="2" fill="#D8E2DC" />
      <motion.circle cx="74" cy="39" r="4" fill="#FAEDCD"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      />
      <circle cx="72.5" cy="38" r="1" fill="#3D3229" />
      <circle cx="75.5" cy="38" r="1" fill="#3D3229" />
      <path d="M72 41 Q74 43 76 41" stroke="#3D3229" strokeWidth="0.8" fill="none" strokeLinecap="round" />

      {/* Person 3 */}
      <rect x="33" y="51" width="26" height="16" rx="2" fill="#CCD5AE" />
      <motion.circle cx="46" cy="57" r="4" fill="#F3E9DC"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />
      <circle cx="44.5" cy="56" r="1" fill="#3D3229" />
      <circle cx="47.5" cy="56" r="1" fill="#3D3229" />
      <path d="M44 59 Q46 61 48 59" stroke="#3D3229" strokeWidth="0.8" fill="none" strokeLinecap="round" />

      {/* Person 4 (you - highlighted) */}
      <rect x="61" y="51" width="26" height="16" rx="2" fill="#FAEDCD" />
      <motion.circle cx="74" cy="57" r="4" fill="#F7D6E0"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
      />
      <circle cx="72.5" cy="56" r="1" fill="#3D3229" />
      <circle cx="75.5" cy="56" r="1" fill="#3D3229" />
      <path d="M72 59 Q74 61 76 59" stroke="#3D3229" strokeWidth="0.8" fill="none" strokeLinecap="round" />

      {/* Laptop base */}
      <motion.path
        d="M20 75 L25 75 L95 75 L100 75 L95 80 L25 80 Z"
        fill="#D4B896"
        stroke="#8B7355"
        strokeWidth="2"
      />

      {/* Chat bubbles floating */}
      <motion.g
        animate={{ y: [0, -4, 0], x: [0, 2, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <rect x="10" y="35" width="12" height="8" rx="4" fill="#E8DFF5" stroke="#B8A9D4" strokeWidth="1" />
        <text x="12" y="41" fontSize="5" fill="#6B5B8D">Hi!</text>
      </motion.g>

      <motion.g
        animate={{ y: [0, -3, 0], x: [0, -2, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
      >
        <rect x="98" y="42" width="14" height="8" rx="4" fill="#CCD5AE" stroke="#8DB580" strokeWidth="1" />
        <text x="100" y="48" fontSize="5" fill="#4A6B3D">Hey!</text>
      </motion.g>
    </motion.svg>
  );
}

// ─── Disease Prediction: A heartbeat monitor with stethoscope ───
export function DiseasePredictionIcon({ size = 120 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Monitor screen */}
      <motion.rect
        x="20"
        y="25"
        width="80"
        height="55"
        rx="8"
        fill="#F8F5F2"
        stroke="#9B8B7E"
        strokeWidth="2.5"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      {/* Heartbeat line */}
      <motion.path
        d="M28 55 L40 55 L45 55 L48 40 L52 70 L56 35 L60 65 L63 55 L70 55 L80 55 L92 55"
        stroke="#E88B7A"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatDelay: 1 }}
      />

      {/* Heart icon */}
      <motion.path
        d="M55 38 C55 35, 50 32, 47 35 C44 38, 47 42, 55 48 C63 42, 66 38, 63 35 C60 32, 55 35, 55 38 Z"
        fill="#F7D6E0"
        stroke="#E88B7A"
        strokeWidth="1.5"
        animate={{ scale: [1, 1.1, 1, 1.1, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        style={{ transformOrigin: "55px 40px" }}
      />

      {/* Small data points / prediction dots */}
      <motion.circle cx="35" cy="35" r="2" fill="#CCD5AE"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0 }}
      />
      <motion.circle cx="75" cy="38" r="2" fill="#E8DFF5"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      />
      <motion.circle cx="85" cy="42" r="2" fill="#FAEDCD"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      />

      {/* Stethoscope */}
      <motion.path
        d="M38 85 C38 85, 30 82, 30 75 L30 68"
        stroke="#9B8B7E"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      />
      <motion.circle cx="38" cy="88" r="5" fill="#D8E2DC" stroke="#9B8B7E" strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
      />
      <motion.circle cx="38" cy="88" r="2" fill="#9B8B7E" />

      {/* ML bar chart indicator */}
      <motion.rect x="75" y="70" width="6" height="12" rx="1" fill="#CCD5AE"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.8, duration: 0.4 }}
        style={{ transformOrigin: "bottom" }}
      />
      <motion.rect x="83" y="65" width="6" height="17" rx="1" fill="#E8DFF5"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1, duration: 0.4 }}
        style={{ transformOrigin: "bottom" }}
      />
      <motion.rect x="91" y="72" width="6" height="10" rx="1" fill="#FAEDCD"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        style={{ transformOrigin: "bottom" }}
      />

      {/* Plus sign */}
      <motion.g
        animate={{ rotate: [0, 90, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        style={{ transformOrigin: "18px 30px" }}
      >
        <rect x="16" y="26" width="4" height="12" rx="1" fill="#E88B7A" opacity="0.6" />
        <rect x="13" y="30" width="10" height="4" rx="1" fill="#E88B7A" opacity="0.6" />
      </motion.g>
    </motion.svg>
  );
}

// ─── AI Startup Idea Generator: A lightbulb with rocket ───
export function StartupGeneratorIcon({ size = 120 }: { size?: number }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Lightbulb outer glow */}
      <motion.circle
        cx="60"
        cy="48"
        r="35"
        fill="#FAEDCD"
        opacity="0.3"
        animate={{ r: [35, 38, 35], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Lightbulb */}
      <motion.path
        d="M45 50 C45 35, 40 25, 60 20 C80 25, 75 35, 75 50 C75 58, 70 60, 70 65 L50 65 C50 60, 45 58, 45 50 Z"
        fill="#FFF3D6"
        stroke="#D4A34B"
        strokeWidth="2.5"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: "spring" }}
      />

      {/* Lightbulb base/screw */}
      <rect x="50" y="65" width="20" height="4" rx="1" fill="#D4B896" stroke="#8B7355" strokeWidth="1.5" />
      <rect x="52" y="69" width="16" height="3" rx="1" fill="#D4B896" stroke="#8B7355" strokeWidth="1.5" />
      <rect x="54" y="72" width="12" height="3" rx="1.5" fill="#D4B896" stroke="#8B7355" strokeWidth="1.5" />

      {/* Filament / brain pattern inside bulb */}
      <motion.path
        d="M55 45 C55 40, 52 38, 55 35 M60 45 C60 38, 58 35, 60 30 M65 45 C65 40, 68 38, 65 35"
        stroke="#F0C86E"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Mini rocket flying out */}
      <motion.g
        animate={{ x: [0, 8, 0], y: [0, -8, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Rocket body */}
        <path d="M85 30 L92 22 L99 30 L95 30 L95 38 L89 38 L89 30 Z" fill="#E8DFF5" stroke="#9B8BC5" strokeWidth="1.5" />
        {/* Rocket window */}
        <circle cx="92" cy="29" r="2.5" fill="#D8E2DC" stroke="#9B8BC5" strokeWidth="1" />
        {/* Rocket flame */}
        <motion.path
          d="M89 38 L92 45 L95 38"
          fill="#F0C86E"
          animate={{ d: ["M89 38 L92 45 L95 38", "M89 38 L92 48 L95 38", "M89 38 L92 45 L95 38"] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      </motion.g>

      {/* Floating idea sparks */}
      <motion.g
        animate={{ opacity: [0, 1, 0], y: [0, -10, -20] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0 }}
      >
        <path d="M30 35 L32 30 L34 35 L39 37 L34 39 L32 44 L30 39 L25 37 Z" fill="#F0C86E" />
      </motion.g>
      <motion.g
        animate={{ opacity: [0, 1, 0], y: [0, -8, -16] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
      >
        <path d="M75 15 L76.5 11 L78 15 L82 16.5 L78 18 L76.5 22 L75 18 L71 16.5 Z" fill="#E8DFF5" />
      </motion.g>
      <motion.g
        animate={{ opacity: [0, 1, 0], y: [0, -6, -12] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      >
        <circle cx="40" cy="20" r="2" fill="#F7D6E0" />
      </motion.g>

      {/* Gear icon for AI */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "22px 70px" }}
      >
        <circle cx="22" cy="70" r="6" fill="none" stroke="#9B8B7E" strokeWidth="1.5" />
        <circle cx="22" cy="70" r="2" fill="#9B8B7E" />
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <rect
            key={angle}
            x="20.5"
            y="62"
            width="3"
            height="4"
            rx="1"
            fill="#9B8B7E"
            transform={`rotate(${angle}, 22, 70)`}
          />
        ))}
      </motion.g>
    </motion.svg>
  );
}

// Map project IDs to their illustrations
const projectIllustrations: Record<string, React.FC<{ size?: number }>> = {
  "nutritrackr": NutriTrackrIcon,
  "studybuddies": StudyBuddiesIcon,
  "disease-prediction": DiseasePredictionIcon,
  "startup-idea-generator": StartupGeneratorIcon,
};

export function ProjectIllustration({ projectId, size = 120 }: { projectId: string; size?: number }) {
  const Illustration = projectIllustrations[projectId];

  if (!Illustration) {
    // Fallback: a generic cute icon
    return (
      <motion.div
        className="text-6xl"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        ✨
      </motion.div>
    );
  }

  return <Illustration size={size} />;
}
