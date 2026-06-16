"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "framer-motion";
import CtaButton from "./CtaButton";
import { RevealText, ButtonReveal } from "./anim";
import { transitionDefaultLong, easeJ, panelSlideLeft } from "@/lib/motion";

const SLIDES = [
  {
    src: "https://admin.sanfelice.com/app/uploads/2023/02/slider1.jpg",
    alt: "Borgo San Felice hamlet exterior with tower and gardens",
  },
  {
    src: "https://admin.sanfelice.com/app/uploads/2023/02/fe7.jpg",
    alt: "Borgo San Felice pool or courtyard",
  },
  {
    src: "https://admin.sanfelice.com/app/uploads/2023/04/DSC_6934-scaled.jpg",
    alt: "Borgo San Felice vineyard and garden view",
  },
];

export default function BorgoResort() {
  const [[i, dir], setI] = useState<[number, number]>([0, 1]);

  const sectionRef = useRef<HTMLElement>(null);
  // Trigger from the non-transformed section — the panel itself is translated
  // off-screen (-50vw), so observing the panel directly would never intersect.
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -120px 0px" });

  // Scroll-linked parallax: heading lingers (moves slower than scroll) as the
  // section exits upward, creating depth against the Wine Estates section below.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], ["0px", "140px"]);

  const go = (d: number) => {
    setI(([p]) => [(p + d + SLIDES.length) % SLIDES.length, d]);
  };

  return (
    <section
      ref={sectionRef}
      className="grid grid-cols-1 overflow-hidden bg-cream lg:min-h-screen lg:grid-cols-2"
    >
      {/* LEFT CONTENT — panel slides in from off-screen left (-50vw) */}
      <motion.div
        className="flex min-h-[620px] flex-col items-center justify-center bg-cream px-8 py-20 text-center sm:px-12 lg:min-h-screen lg:px-20 lg:py-32"
        variants={panelSlideLeft}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {/* Heading — masked slide-up entrance + scroll-linked parallax (lingers) */}
        <div className="overflow-hidden">
          <motion.h1
            style={{ y: headingY, transformOrigin: "left top", willChange: "transform" }}
            className="m-0 font-serif text-[48px] uppercase leading-[0.95] text-dark-green sm:text-[72px] lg:text-[96px]"
          >
            <RevealText as="span" dir="fromBottom">
              Borgo
            </RevealText>
            <RevealText as="span" dir="fromBottom" delay={0.1}>
              San Felice
            </RevealText>
            <RevealText as="span" dir="fromBottom" delay={0.2}>
              Resort
            </RevealText>
          </motion.h1>
        </div>

        {/* CTA — clip-path wipe up (transitionCubicDelay) */}
        <ButtonReveal className="mt-10 lg:mt-12" delay={0.8}>
          <CtaButton variant="dark-filled" href="#">
            Discover More
          </CtaButton>
        </ButtonReveal>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.2, ease: easeJ, delay: 0.4 }}
          className="m-0 mt-16 max-w-[420px] font-sans text-base font-medium leading-[1.3] text-dark-green lg:mt-24"
        >
          Surrounded by vineyards, in the heart of our estate in the Chianti
          Classico region, lies our ancient hamlet, currently a luxury resort
          and part of the Relais &amp; Châteaux collection since 1992.
        </motion.p>
      </motion.div>

      {/* RIGHT SLIDER */}
      <div className="relative min-h-[400px] overflow-hidden bg-dark-green lg:h-full lg:min-h-screen">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={i}
            custom={dir}
            variants={{
              enter: (d: number) => ({
                x: d > 0 ? "100%" : "-70%",
              }),
              center: {
                x: "0%",
                transition: {
                  duration: 1.1,
                  ease: easeJ,
                },
              },
              exit: (d: number) => ({
                x: d > 0 ? "-70%" : "70%",
                transition: {
                  duration: 1.1,
                  ease: easeJ,
                },
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 overflow-hidden"
          >
            <motion.div
              initial={{
                scale: 1.4,
              }}
              animate={{
                scale: 1,
              }}
              transition={transitionDefaultLong}
              className="relative h-full w-full"
            >
              <Image
                src={SLIDES[i].src}
                alt={SLIDES[i].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority={i === 0}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* COUNTER */}
        <div className="absolute bottom-6 left-6 z-10 font-sans text-[11px] font-bold tracking-[1.5px] text-white/90">
          {String(i + 1).padStart(2, "0")} /{" "}
          {String(SLIDES.length).padStart(2, "0")}
        </div>

        {/* CONTROLS */}
        <div className="absolute bottom-6 right-6 z-10 flex gap-4">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => go(-1)}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white text-dark-green shadow-md transition-all duration-300 hover:bg-cream lg:h-16 lg:w-16"
          >
            <svg
              className="h-3.5 w-3.5 lg:h-4 lg:w-4"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 2L4 8l6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next slide"
            onClick={() => go(1)}
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white text-dark-green shadow-md transition-all duration-300 hover:bg-cream lg:h-16 lg:w-16"
          >
            <svg
              className="h-3.5 w-3.5 lg:h-4 lg:w-4"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 2l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
