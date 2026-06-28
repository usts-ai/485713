import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mockData";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-lg shadow-[#40E0D0]/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <motion.a
          href="#accueil"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#accueil");
          }}
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#40E0D0] to-[#00BFFF] flex items-center justify-center shadow-lg shadow-[#40E0D0]/30">
            <span className="text-white font-bold text-lg">H</span>
          </div>
          <div>
            <span
              className={`font-bold text-lg tracking-tight block leading-none ${
                scrolled ? "text-[#333]" : "text-white"
              }`}
            >
              Horizon
            </span>
            <span
              className={`text-xs tracking-widest uppercase ${
                scrolled ? "text-[#40E0D0]" : "text-[#40E0D0]"
              }`}
            >
              Vacances
            </span>
          </div>
        </motion.a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                scrolled
                  ? "text-[#333] hover:text-[#00BFFF]"
                  : "text-white/90 hover:text-white"
              } group`}
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#40E0D0] to-[#FFA500] group-hover:w-3/4 transition-all duration-300 rounded-full" />
            </motion.a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className={`px-5 py-2.5 text-sm font-semibold rounded-full border-2 transition-all ${
              scrolled
                ? "border-[#40E0D0] text-[#40E0D0] hover:bg-[#40E0D0]/10"
                : "border-white/60 text-white hover:bg-white/10"
            }`}
          >
            Connexion
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(64,224,208,0.4)" }}
            whileTap={{ scale: 0.97 }}
            className="px-5 py-2.5 text-sm font-semibold rounded-full bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-white shadow-lg shadow-[#FFA500]/30"
          >
            Réserver
          </motion.button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          aria-label="Menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className={`block w-6 h-0.5 rounded-full ${scrolled || menuOpen ? "bg-[#333]" : "bg-white"}`}
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className={`block w-6 h-0.5 rounded-full ${scrolled || menuOpen ? "bg-[#333]" : "bg-white"}`}
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className={`block w-6 h-0.5 rounded-full ${scrolled || menuOpen ? "bg-[#333]" : "bg-white"}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-[#40E0D0]/20 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-4 py-3 text-[#333] font-medium rounded-xl hover:bg-[#40E0D0]/10 hover:text-[#00BFFF] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-2 pt-4 border-t border-gray-100">
                <button className="w-full py-3 rounded-full border-2 border-[#40E0D0] text-[#40E0D0] font-semibold">
                  Connexion
                </button>
                <button className="w-full py-3 rounded-full bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-white font-semibold">
                  Réserver
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
