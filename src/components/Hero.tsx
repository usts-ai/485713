import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { heroImage } from "../data/mockData";

const words = ["Vivez", "l'exception", "en", "vacances"];

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -80]);

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0"
      >
        <img
          src={heroImage}
          alt="Villa de vacances avec piscine"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#40E0D0]/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#40E0D0]/20 blur-xl"
            style={{
              width: 100 + i * 40,
              height: 100 + i * 40,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#40E0D0] animate-pulse" />
          <span className="text-white/90 text-sm font-medium tracking-wide">
            Nouveau site · Réservation sécurisée · SEO optimisé
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60, rotateX: -40 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.2 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`inline-block mr-3 sm:mr-4 ${
                i === 1
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#FFA500]"
                  : ""
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-lg sm:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed"
        >
          Locations de vacances d'exception, guide touristique intégré et
          réservation en ligne sécurisée. Votre escapade parfaite commence ici.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: "0 12px 40px rgba(255,165,0,0.4)" }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-white font-bold text-lg shadow-xl shadow-[#FFA500]/30"
          >
            Explorer les locations
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04, backgroundColor: "rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full border-2 border-white/50 text-white font-bold text-lg backdrop-blur-sm"
          >
            Guide touristique
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl"
        >
          {[
            { label: "Arrivée", placeholder: "Date" },
            { label: "Départ", placeholder: "Date" },
            { label: "Voyageurs", placeholder: "2 adultes" },
            { label: "Destination", placeholder: "Partout" },
          ].map((field, i) => (
            <motion.div
              key={field.label}
              whileHover={{ y: -4, borderColor: "#40E0D0" }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 cursor-pointer transition-colors"
            >
              <span className="text-[#40E0D0] text-xs font-semibold uppercase tracking-wider block mb-1">
                {field.label}
              </span>
              <span className="text-white/70 text-sm">{field.placeholder}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs uppercase tracking-widest">Défiler</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5"
        >
          <motion.div className="w-1.5 h-1.5 rounded-full bg-[#40E0D0]" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
