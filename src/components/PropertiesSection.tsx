import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { properties } from "../data/mockData";

const PropertiesSection = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="locations" ref={ref} className="py-24 sm:py-32 bg-[#F5FAFA] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#40E0D0]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FFA500]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#00BFFF] font-semibold text-sm uppercase tracking-widest">
            Nos locations
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#333] mt-3 mb-4">
            Des séjours{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#40E0D0] to-[#00BFFF]">
              inoubliables
            </span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Villas, chalets et maisons de charme sélectionnés pour vous offrir
            confort, authenticité et moments précieux.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {properties.map((property, i) => (
            <motion.article
              key={property.id}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              whileHover={{ y: -12 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-200/50 hover:shadow-2xl hover:shadow-[#40E0D0]/20 transition-shadow duration-500"
            >
              <div className="relative h-56 sm:h-48 lg:h-52 overflow-hidden">
                <motion.img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#FFA500] text-white text-xs font-bold uppercase tracking-wide">
                  {property.tag}
                </span>
                <div className="absolute bottom-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm">
                  <span className="text-[#FFA500] text-sm">★</span>
                  <span className="text-[#333] text-sm font-bold">{property.rating}</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-[#333] text-lg mb-1 group-hover:text-[#00BFFF] transition-colors">
                  {property.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4">{property.location}</p>
                <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                  <span>{property.guests} voyageurs</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span>{property.beds} chambres</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-2xl font-bold text-[#333]">{property.price}€</span>
                    <span className="text-gray-400 text-sm"> / nuit</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 rounded-full bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white text-sm font-semibold shadow-md shadow-[#40E0D0]/30"
                  >
                    Voir
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;
