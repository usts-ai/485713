import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { footerLinks } from "../data/mockData";

const Footer = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer id="contact" ref={ref} className="bg-[#1a1a2e] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#40E0D0] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden mb-16"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#40E0D0]/20 to-[#FFA500]/20" />
          <div className="relative p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">
                Prêt pour votre prochaine escapade ?
              </h3>
              <p className="text-white/60 text-lg max-w-lg">
                Réservez en toute confiance avec notre système de paiement sécurisé CIC.
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(255,165,0,0.3)" }}
              whileTap={{ scale: 0.97 }}
              className="shrink-0 px-10 py-4 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-white font-bold text-lg shadow-xl"
            >
              Réserver maintenant
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <div>
                <span className="font-bold text-lg block leading-none">Horizon</span>
                <span className="text-[#40E0D0] text-xs tracking-widest uppercase">Vacances</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Locations de vacances premium avec guide touristique intégré.
              Votre séjour, notre passion.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#40E0D0] mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5, color: "#40E0D0" }}
                    className="text-white/60 text-sm hover:text-[#40E0D0] transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#40E0D0] mb-5">
              Légal
            </h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 5, color: "#40E0D0" }}
                    className="text-white/60 text-sm hover:text-[#40E0D0] transition-colors inline-block"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
          >
            <h4 className="font-bold text-sm uppercase tracking-widest text-[#40E0D0] mb-5">
              Réseaux sociaux
            </h4>
            <div className="flex flex-wrap gap-3">
              {footerLinks.social.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-[#40E0D0]/20 hover:border-[#40E0D0]/40 hover:text-[#40E0D0] transition-all"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
            <div className="mt-6 space-y-2">
              <p className="text-white/40 text-sm">contact@horizon-vacances.fr</p>
              <p className="text-white/40 text-sm">+33 4 00 00 00 00</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-white/40 text-sm">
            © 2026 Horizon Vacances. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#40E0D0] animate-pulse" />
            <span className="text-white/40 text-sm">Site sécurisé SSL · Paiement CIC</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
