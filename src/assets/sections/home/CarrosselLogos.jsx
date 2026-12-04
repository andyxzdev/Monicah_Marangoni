import { useLayoutEffect, useRef } from "react";
// motion is used through JSX member tags, which ESLint does not count as references.
// eslint-disable-next-line no-unused-vars
import { motion, useAnimation } from "framer-motion";

import logo1 from "../../images/logo/deltabc.svg";
import logo2 from "../../images/logo/gympass.svg";
import logo4 from "../../images/logo/monster.svg";
import logo5 from "../../images/logo/tea.svg";
import airCharterLogo from "../../images/logo/aircharter.png";
import clinoviLogo from "../../images/logo/clinovi.png";
import febrabanLogo from "../../images/logo/logo ferraban.png";
import remessaOnlineLogo from "../../images/logo/remessa online.svg";
import wellhubLogo from "../../images/logo/Wellhub-Logo.png";
import noboxLogo from "../../images/logo/novas/NOBOX..png";

const logos = [
  {
    src: logo1,
    alt: "Delta",
  },
  {
    src: logo2,
    alt: "Gympass, atualmente Wellhub",
  },
  {
    src: logo4,
    alt: "Monster Energy",
  },
  {
    src: logo5,
    alt: "TEA",
  },
];

const partnerLogos = [
  { src: airCharterLogo, alt: "Air Charter" },
  { src: clinoviLogo, alt: "Clinovi" },
  { src: febrabanLogo, alt: "Febraban" },
  { src: remessaOnlineLogo, alt: "Remessa Online" },
  { src: wellhubLogo, alt: "Wellhub" },
  { src: noboxLogo, alt: "NOBOX" },
];

const SPEED = 50;

const CarrosselLogos = () => {
  return (
    <section className="overflow-hidden bg-white py-16 md:py-20">
      <LogoTrack logos={logos} direction="left" />

      <div className="mx-auto mt-8 max-w-5xl px-6 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.35em] text-[#C9A55A]">
          Quem já confiou
        </p>

        <h2 className="mt-4 text-3xl font-light leading-tight text-[#32150f] md:text-4xl lg:text-5xl">
          Empresas que confiaram seus espaços ao nosso escritório
        </h2>
      </div>

      <div className="mt-5">
        <LogoTrack logos={partnerLogos} direction="right" />
      </div>
    </section>
  );
};

const LogoTrack = ({ logos: trackLogos, direction }) => {
  const controls = useAnimation();
  const firstGroupRef = useRef(null);

  useLayoutEffect(() => {
    const group = firstGroupRef.current;

    if (!group) return;

    const startAnimation = () => {
      const groupWidth = group.offsetWidth;
      const duration = groupWidth / SPEED;
      const startsAt = direction === "left" ? 0 : -groupWidth;
      const endsAt = direction === "left" ? -groupWidth : 0;

      controls.set({ x: startsAt });
      controls.start({
        x: endsAt,
        transition: {
          duration,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop",
        },
      });
    };

    startAnimation();

    const resizeObserver = new ResizeObserver(startAnimation);
    resizeObserver.observe(group);

    return () => {
      resizeObserver.disconnect();
      controls.stop();
    };
  }, [controls, direction]);

  return (
    <div className="relative w-full overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white via-white/80 to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white via-white/80 to-transparent md:w-32" />

      <motion.div animate={controls} className="flex w-max will-change-transform">
        <div
          ref={firstGroupRef}
          className="flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20 lg:gap-28 lg:pr-28"
        >
          {trackLogos.map((logo) => (
            <LogoItem key={logo.alt} logo={logo} />
          ))}
        </div>

        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20 lg:gap-28 lg:pr-28"
        >
          {trackLogos.map((logo) => (
            <LogoItem key={`duplicate-${logo.alt}`} logo={logo} />
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const LogoItem = ({ logo }) => {
  return (
    <div className="flex h-24 w-36 shrink-0 items-center justify-center md:h-28 md:w-44 lg:w-52">
      <img
        src={logo.src}
        alt={logo.alt}
        loading="lazy"
        draggable="false"
        className="max-h-16 max-w-full select-none object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 md:max-h-20"
      />
    </div>
  );
};

export default CarrosselLogos;
