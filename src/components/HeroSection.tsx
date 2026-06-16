"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { easeJ } from "@/lib/motion";

/**
 * Hero — full-viewport parallax stack.
 *  • Background: clip-path wipe-up reveal on page load + Lenis-driven parallax (0.5x).
 *  • Headline (AUTHENTIC / TUSCAN / SOUL): each word masked, slides up from below,
 *    transform-origin right bottom, staggered on load.
 *  • Body copy: fades up.
 *  • On scroll: top words drift up faster than the page, SOUL emerges from below.
 *
 * Replace HERO_IMG below with the real asset if needed (currently /public/hero-bg.jpg).
 */
const HERO_IMG = "/hero-bg.jpg";

const wordMask = {
  hidden: { y: "115%", rotate: 2 },
  visible: (i: number) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 1.4, ease: easeJ, delay: 0.35 + i * 0.18 },
  }),
};

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Background drifts at ~0.5x (parallax)
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  // AUTHENTIC + TUSCAN leave faster than the page
  const topY = useTransform(scrollYProgress, [0, 1], ["0%", "-160%"]);
  // SOUL emerges from below
  const soulY = useTransform(scrollYProgress, [0, 1], ["55%", "-25%"]);
  const descOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-dark-green"
    >
      {/* Parallax background — shows immediately, no reveal wipe */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0 h-[120%] w-full"
      >
        <Image
          src={HERO_IMG}
          alt="Aerial view of Borgo San Felice vineyard and estate in Tuscany"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(24,48,41,0.3)]" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 flex h-full w-full flex-col items-center justify-between px-4 py-24 text-cream sm:py-28">
        {/* AUTHENTIC + TUSCAN — parallax group */}
        <motion.div
          style={{ y: topY }}
          className="flex flex-col items-center text-center"
        >
          <span className="block overflow-hidden">
            <motion.h2
              custom={0}
              initial="hidden"
              animate="visible"
              variants={wordMask}
              style={{ transformOrigin: "right bottom", display: "block" }}
              className="font-serif uppercase leading-[0.86] text-[16vw] sm:text-[15vw] lg:text-[128px]"
            >
              Authentic
            </motion.h2>
          </span>

          <span className="block overflow-hidden">
            <motion.h1
              custom={1}
              initial="hidden"
              animate="visible"
              variants={wordMask}
              style={{ transformOrigin: "right bottom", display: "block" }}
              className="font-serif uppercase leading-[0.86] text-[19vw] sm:text-[18vw] lg:text-[150px]"
            >
              Tuscan
            </motion.h1>
          </span>
        </motion.div>

        {/* Body copy */}
        <motion.p
          style={{ opacity: descOpacity }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: easeJ, delay: 0.9 }}
          className="max-w-[380px] text-center font-sans text-base leading-[1.45] text-cream"
        >
          Discover &ldquo;Star Bene&rdquo;, the Italian way of feeling good by enjoying the
          beautiful things in life. Immerse yourself in the beauty of San Felice and unveil its
          world.
        </motion.p>

        {/* SOUL — emerges from below on scroll */}
        <motion.div style={{ y: soulY }} className="overflow-hidden">
          <motion.h1
            custom={2}
            initial="hidden"
            animate="visible"
            variants={wordMask}
            style={{ transformOrigin: "right bottom", display: "block" }}
            className="text-center font-serif uppercase leading-[0.86] text-[19vw] sm:text-[18vw] lg:text-[150px]"
          >
            Soul
          </motion.h1>
        </motion.div>
      </div>
    </section>
  );
}
