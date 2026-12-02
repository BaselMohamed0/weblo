"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useLanguage } from "../../context/LanguageContext";

export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

/**
 * دخول من الجنب مع مراعاة اتجاه اللغة (LTR / RTL)
 * from: 'start' (بداية السطر) أو 'end' (نهاية السطر)
 */
export function SideReveal({
  children,
  from = "start",
  distance = 48,
  delay = 0,
  duration = 0.65,
  className = "",
}) {
  const { isRTL } = useLanguage();

  const directionSign = from === "start" ? (isRTL ? 1 : -1) : isRTL ? -1 : 1;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: directionSign * distance,
        filter: "blur(4px)",
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: EASE_SMOOTH,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * ظهور ناعم مع Scale خفيف (مناسب للعناصر اللي بتبرز فجأة أثناء السكرول)
 */
export function PopReveal({
  children,
  delay = 0,
  duration = 0.55,
  className = "",
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.92,
        y: 18,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: EASE_SMOOTH,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * عنصر طاير في الخلفية أو حول الكروت لإعطاء طابع 3D حيوي
 */
export function FloatingLayer({
  children,
  amplitude = 12,
  rotateDeg = 4,
  duration = 5,
  delay = 0,
  className = "",
}) {
  return (
    <motion.div
      animate={{
        y: [-amplitude, amplitude, -amplitude],
        rotate: [-rotateDeg, rotateDeg, -rotateDeg],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`pointer-events-none ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * كارت تفاعلي يميل ثلاثي الأبعاد (3D Tilt) مع حركة الماوس
 */
export function TiltCard3D({ children, maxTilt = 9, className = "" }) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div ref={cardRef} className="perspective-1000 h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.015 }}
        transition={{ duration: 0.25, ease: EASE_SMOOTH }}
        className={`h-full ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
