"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

type Estate = {
  name: string;
  bg: string;
  bgAlt: string;
  logo: string;
  logoAlt: string;
  href: string;
};

const ESTATES: Estate[] = [
  {
    name: "San Felice",
    bg: "https://admin.sanfelice.com/app/uploads/2023/04/DSC_6934-scaled.jpg",
    bgAlt: "San Felice vineyard rows",
    logo: "https://admin.sanfelice.com/app/uploads/2023/04/SF-CHIANTICLASSICO-logo-WHITE.png",
    logoAlt: "San Felice Chianti Classico logo",
    href: "/en/estates/san-felice",
  },
  {
    name: "Campogiovanni",
    bg: "https://admin.sanfelice.com/app/uploads/2023/04/CAMPOGIOVANNI_hero-2040x1120-1.jpg",
    bgAlt: "Campogiovanni estate in Montalcino",
    logo: "https://admin.sanfelice.com/app/uploads/2023/04/CampogiovanniMontalcino-logo-BIANCO-1.png",
    logoAlt: "Campogiovanni Montalcino logo",
    href: "/en/estates/campogiovanni",
  },
  {
    name: "Bell'Aja",
    bg: "https://admin.sanfelice.com/app/uploads/2025/04/1920x-1054.png",
    bgAlt: "Bell'Aja vineyard in Bolgheri",
    logo: "https://admin.sanfelice.com/app/uploads/2023/03/BellAjaBolghieri-logo-BIANCO.png",
    logoAlt: "Bell'Aja Bolgheri logo",
    href: "/en/estates/bellaja-bolgheri",
  },
];

const EASE = [0.43, 0.07, 0.39, 0.96] as const;

function EstateCard({
  estate,
  index,
  isActive,
  onActivate,
  onDeactivate,
}: {
  estate: Estate;
  index: number;
  isActive: boolean;
  onActivate: (i: number) => void;
  onDeactivate: () => void;
}) {
  return (
    <motion.div
      className="relative h-[480px] w-full min-w-0 cursor-pointer overflow-hidden basis-auto lg:h-[72vh] lg:basis-0"
      style={{
        flexShrink: 1,
      }}
      initial="rest"
      whileHover="hover"
      variants={{
        rest: {
          flexGrow: 1,
          transition: {
            ease: EASE,
            duration: 0.7,
            delay: 0.1,
          },
        },
        hover: {
          flexGrow: 2.8,
          transition: {
            ease: EASE,
            duration: 0.7,
            delay: 0.1,
          },
        },
      }}
      onHoverStart={() => onActivate(index)}
      onHoverEnd={onDeactivate}
    >
      {/* Background image */}
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={{
          transformOrigin: "center center",
        }}
        animate={{
          scale: isActive ? 1.2 : 1,
        }}
        transition={{
          ease: EASE,
          duration: 1.2,
        }}
      >
        <Image
          src={estate.bg}
          alt={estate.bgAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
          priority={index === 0}
        />
      </motion.div>

      {/* Dark overlay */}
      <motion.div
        className="absolute inset-0 bg-black"
        style={{
          zIndex: 4,
        }}
        animate={{
          opacity: isActive ? 0.4 : 0.6,
        }}
        transition={{
          ease: EASE,
          duration: 0.9,
        }}
      />

      {/* Center logo */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          zIndex: 5,
        }}
        animate={{
          opacity: isActive ? 0 : 1,
        }}
        transition={{
          ease: EASE,
          duration: 0.6,
        }}
      >
        <Image
          src={estate.logo}
          alt={estate.logoAlt}
          width={230}
          height={120}
          className="object-contain"
          style={{
            width: "230px",
            height: "120px",
          }}
        />
      </motion.div>

      {/* Hover content */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-center"
        style={{
          zIndex: 5,
          gap: "8px",
          paddingBottom: "60px",
        }}
        animate={{
          opacity: isActive ? 1 : 0,
          scale: isActive ? 1 : 0.95,
          y: isActive ? 0 : 15,
        }}
        transition={{
          ease: EASE,
          duration: 0.7,
          delay: 0.1,
        }}
      >
        <span className="block h-[12px] overflow-hidden">
          <motion.h5
            className="m-0 font-sans uppercase text-cream"
            style={{
              fontSize: "11.2px",
              lineHeight: "12px",
              fontWeight: 400,
              letterSpacing: "2px",
            }}
            variants={{
              hidden: {
                y: "120%",
              },
              show: {
                y: "0%",
                transition: {
                  ease: EASE,
                  duration: 0.7,
                  delay: 0.15,
                },
              },
            }}
            animate={isActive ? "show" : "hidden"}
          >
            Estate
          </motion.h5>
        </span>

        <span className="block h-[44px] overflow-hidden">
          <motion.h2
            className="m-0 font-serif uppercase text-cream"
            style={{
              fontSize: "40px",
              lineHeight: "44px",
              fontWeight: 400,
            }}
            variants={{
              hidden: {
                y: "120%",
              },
              show: {
                y: "0%",
                transition: {
                  ease: EASE,
                  duration: 0.6,
                  delay: 0.2,
                },
              },
            }}
            animate={isActive ? "show" : "hidden"}
          >
            {estate.name}
          </motion.h2>
        </span>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "46px",
          }}
        >
          <motion.div
            style={{
              background: "#f5f1e9",
            }}
            variants={{
              initial: {
                clipPath: "inset(100% 0% 0% 0%)",
                transition: {
                  duration: 0.3,
                  ease: "easeInOut",
                },
              },
              show: {
                clipPath: "inset(0% 0% 0% 0%)",
                transition: {
                  ease: EASE,
                  duration: 0.6,
                  delay: 0.4,
                },
              },
            }}
            animate={isActive ? "show" : "initial"}
          >
            <a
              href={estate.href}
              className="inline-block bg-transparent font-sans font-bold uppercase text-black"
              style={{
                padding: "18px 35px",
                fontSize: "10px",
                letterSpacing: "2.5px",
                lineHeight: "13px",
                textDecoration: "none",
              }}
            >
              Discover
            </a>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WineEstates() {
  const [activeIndex, setActiveIndex] = useState(-1);

  const sectionRef = useRef<HTMLElement>(null);

  /**
   * Heading animation:
   * - Comes from upside.
   * - Left side appears first.
   * - Right side follows slowly.
   * - Slight curved/rotated reveal.
   * - Then becomes fixed and straight.
   */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 88%", "start 36%"],
  });

  const headingY = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    ["-115%", "-24%", "0%"]
  );

  const headingX = useTransform(scrollYProgress, [0, 1], ["-2.5vw", "0vw"]);

  const headingRotate = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    [-4.5, -1.2, 0]
  );

  const headingSkew = useTransform(scrollYProgress, [0, 1], [-5, 0]);

  const headingClip = useTransform(
    scrollYProgress,
    [0, 0.35, 1],
    [
      "inset(0% 100% 0% 0%)",
      "inset(0% 42% 0% 0%)",
      "inset(0% 0% 0% 0%)",
    ]
  );

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-dark-green pt-4 pb-8"
    >
      {/* Heading */}
      <div className="relative w-full overflow-hidden px-[10vw] sm:px-[10vw] lg:px-[10.8vw]">
        <motion.h2
          style={{
            y: headingY,
            x: headingX,
            rotate: headingRotate,
            skewX: headingSkew,
            clipPath: headingClip,
            transformOrigin: "left top",
            willChange: "transform, clip-path",
          }}
          className="relative m-0 block select-none whitespace-nowrap text-center font-serif text-[clamp(84px,11.4vw,225px)] uppercase leading-[0.82] tracking-[-0.045em] text-light-blue"
        >
          Wine Estates
        </motion.h2>
      </div>

      {/* Cards */}
      <motion.div
        className="mt-1 flex w-full flex-col gap-6 px-6 sm:px-10 lg:mt-1.5 lg:flex-row lg:px-[30px]"
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
          ease: EASE,
        }}
        viewport={{
          once: true,
          amount: 0.1,
        }}
      >
        {ESTATES.map((estate, i) => (
          <EstateCard
            key={estate.name}
            estate={estate}
            index={i}
            isActive={activeIndex === i}
            onActivate={setActiveIndex}
            onDeactivate={() => setActiveIndex(-1)}
          />
        ))}
      </motion.div>
    </section>
  );
}