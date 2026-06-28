import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { tourismSpots } from "../data/mockData";

const TourismSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tourisme" ref={ref} className="py-24 sm:py-32 bg-[#333] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #40E0D0 0%, transparent 50%),
              radial-gradient(circle at 80% 50%, #FFA500 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#40E0D0] font-semibold text-sm uppercase tracking-widest">
              Guide touristique
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-6 leading-tight">
              Explorez les trésors{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DEB887] to-[#FFA500]">
                de la région
              </span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Une section dédiée à l'information touristique intégrée à votre
              expérience de location. Itinéraires, activités et bonnes adresses
              locales à portée de clic.
            </p>
            <motion.button
              whileHover={{ scale: 1.04, x: 5 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white font-bold shadow-lg shadow-[#40E0D0]/25"
            >
              Découvrir le guide
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-2xl shadow-black/40">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
                alt="Road trip touristique"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#333]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-white font-bold text-xl">150+ activités répertoriées</p>
                <p className="text-white/70 text-sm mt-1">Mises à jour chaque saison</p>
              </div>
            </div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 sm:-right-8 bg-[#FFA500] text-white px-5 py-3 rounded-2xl shadow-xl font-bold text-sm"
            >
              Nouveau contenu IA
            </motion.div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tourismSpots.map((spot, i) => (
            <motion.div
              key={spot.id}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-[3/4] sm:aspect-[4/5] overflow-hidden">
                <motion.img
                  src={spot.image}
                  alt={spot.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-block px-3 py-1 rounded-full bg-[#40E0D0]/20 text-[#40E0D0] text-xs font-semibold mb-3 border border-[#40E0D0]/30">
                  {spot.duration}
                </span>
                <h3 className="text-white font-bold text-xl mb-2 group-hover:text-[#40E0D0] transition-colors">
                  {spot.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{spot.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TourismSection;
