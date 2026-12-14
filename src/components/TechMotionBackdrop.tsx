"use client";

import React from "react";
import { motion } from "motion/react";

const FLOATING_CODE_STREAMS = [
  { text: "const engine = createEdgeSystem({ region: 'me-central-1' });", top: "14%", duration: 28, delay: 0 },
  { text: "await rowad.deploy({ zeroDowntime: true, integrity: '3NF' });", top: "30%", duration: 34, delay: -8 },
  { text: "export interface DigitalProduct { speed: '99/100'; scale: '∞'; }", top: "52%", duration: 31, delay: -14 },
  { text: "pipeline.sync([WebPlatform, MobileApp, SmartERP]); // 12ms", top: "74%", duration: 26, delay: -4 },
  { text: "<RowadCore theme='navy-orange' rtl={true} precision='100%' />", top: "88%", duration: 36, delay: -18 },
];

export function TechMotionBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden select-none" aria-hidden="true">
      {/* Moving Code Streams in Background */}
      <div className="absolute inset-0 opacity-[0.065] dark:opacity-[0.11]" dir="ltr">
        {FLOATING_CODE_STREAMS.map((stream, i) => (
          <motion.div
            key={i}
            style={{ top: stream.top }}
            initial={{ x: i % 2 === 0 ? "-30%" : "110%" }}
            animate={{ x: i % 2 === 0 ? "110%" : "-40%" }}
            transition={{
              duration: stream.duration,
              repeat: Infinity,
              ease: "linear",
              delay: stream.delay,
            }}
            className="absolute whitespace-nowrap font-mono-tech text-xs sm:text-sm font-medium text-[#021D35] dark:text-slate-200"
          >
            {stream.text}
          </motion.div>
        ))}
      </div>

      {/* 3D Floating Tech Cube & Orbital Gyroscope at the Top */}
      <div
        className="absolute top-20 sm:top-24 end-6 sm:end-16 lg:end-[48%] w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center opacity-80 dark:opacity-90"
        style={{ perspective: "900px" }}
      >
        {/* Outer Orbital Ring */}
        <motion.div
          animate={{ rotateZ: 360, rotateX: [62, 68, 62] }}
          transition={{
            rotateZ: { duration: 18, repeat: Infinity, ease: "linear" },
            rotateX: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-dashed border-[#FE6600]/45"
        />

        {/* Secondary Counter-Rotating Ring */}
        <motion.div
          animate={{ rotateZ: -360, rotateY: [55, 65, 55] }}
          transition={{
            rotateZ: { duration: 14, repeat: Infinity, ease: "linear" },
            rotateY: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#021D35]/25 dark:border-white/25"
        />

        {/* 3D Isometric Rotating Tech Cube */}
        <motion.div
          animate={{
            y: [-6, 8, -6],
            rotateX: [22, 38, 22],
            rotateY: [0, 360],
          }}
          transition={{
            y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
            rotateX: { duration: 7, repeat: Infinity, ease: "easeInOut" },
            rotateY: { duration: 16, repeat: Infinity, ease: "linear" },
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-14 h-14 sm:w-16 sm:h-16"
        >
          {/* Front */}
          <div
            className="absolute inset-0 rounded-lg border border-[#FE6600]/70 bg-[#021D35]/85 backdrop-blur-sm flex items-center justify-center font-mono-tech text-xs font-bold text-[#FE6600] shadow-[0_0_20px_rgba(254,102,0,0.3)]"
            style={{ transform: "translateZ(30px)" }}
          >
            &lt;/&gt;
          </div>
          {/* Back */}
          <div
            className="absolute inset-0 rounded-lg border border-[#FE6600]/40 bg-[#021D35]/70"
            style={{ transform: "rotateY(180deg) translateZ(30px)" }}
          />
          {/* Right */}
          <div
            className="absolute inset-0 rounded-lg border border-[#FE6600]/45 bg-[#FE6600]/15"
            style={{ transform: "rotateY(90deg) translateZ(30px)" }}
          />
          {/* Left */}
          <div
            className="absolute inset-0 rounded-lg border border-[#FE6600]/45 bg-[#FE6600]/15"
            style={{ transform: "rotateY(-90deg) translateZ(30px)" }}
          />
          {/* Top */}
          <div
            className="absolute inset-0 rounded-lg border border-white/30 bg-[#052A4A]/80"
            style={{ transform: "rotateX(90deg) translateZ(30px)" }}
          />
          {/* Bottom */}
          <div
            className="absolute inset-0 rounded-lg border border-[#FE6600]/40 bg-[#021D35]/80"
            style={{ transform: "rotateX(-90deg) translateZ(30px)" }}
          />
        </motion.div>
      </div>
    </div>
  );
}
