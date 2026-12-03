"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { heroData } from "@/lib/data";
import { useReducedMotion } from "framer-motion";
import type { ArtStyle } from "./ArtStyleProvider";

interface SplashScreenProps {
  onDone: () => void;
  style: ArtStyle;
}

export default function SplashScreen({ onDone, style }: SplashScreenProps) {
  const reduced = useReducedMotion();
  useEffect(() => {
    const timer = setTimeout(onDone, reduced ? 150 : 2800);
    return () => clearTimeout(timer);
  }, [onDone, reduced]);

  if (style !== "original") {
    const names = { moony: "MOONY-LOGY", cyber: "CYBER VIBER", retro: "RETRO NEO" };
    return <motion.div className={`art-intro art-intro-${style}`} initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .4 }}>
      <div className="art-intro-grid" aria-hidden="true" />
      <div className="art-intro-orbit" aria-hidden="true"><span>IDEA / BUILD / IMPACT</span></div>
      <div className="art-intro-content">
        <span className="art-intro-index">{names[style]} / PORTFOLIO EXPERIENCE</span>
        <motion.div className="art-intro-mark" initial={reduced ? false : { scale: .65, rotate: -12, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : .6 }}>BG<span>.</span></motion.div>
        <strong>Bagus Giovani<span>.</span></strong>
        <p>IDEAS INTO REALITY</p>
        <div className="art-intro-progress"><i /></div>
      </div>
      <button type="button" className="art-intro-skip" onClick={onDone}>Skip intro</button>
    </motion.div>
  }

  return (
    <motion.div
      className="fixed inset-0 flex items-center justify-center z-[999] bg-brand-four"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, color-mix(in srgb, var(--color-primary-300) 15%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="relative flex flex-col items-center gap-6">
        {/* Logo / Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            delay: 0.1,
          }}
          className="w-20 h-20 rounded-2xl flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, var(--color-brand-two) 0%, var(--color-brand-one) 100%)",
            boxShadow: "0 0 40px rgba(139,92,246,0.5)",
          }}
        >
          <Image
            src="/assets/icons/Gio_Icon2.png"
            alt="Bagus Giovani"
            width={48}
            height={48}
            className="object-contain"
          />
        </motion.div>

        {/* Text */}
        <div className="flex flex-col items-center gap-2 overflow-hidden">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="text-foreground font-bold text-4xl tracking-tight"
          >
            {heroData.name}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.55 }}
            className="text-muted-foreground text-sm"
          >
            {heroData.badges[0]}
          </motion.p>
        </div>

        {/* Loading dots */}
        <motion.div
          className="flex gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-brand-one"
              animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}



