import { motion } from 'motion/react';
import { ChevronRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=2560"
          alt="Luxury Travel Destination"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy/40 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-linear-to-t from-navy via-transparent to-navy/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ delay: 0.2, duration: 1 }}
            className="text-gold font-display text-xs md:text-sm font-semibold uppercase tracking-[0.4em]"
          >
            Aarvee International Tours
          </motion.span>

          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white leading-[1.1] tracking-tight">
            Explore the World <br />
            <span className="italic font-normal text-gold-gradient">with Elegance</span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 font-light leading-relaxed">
            Curated international holidays, luxury escapes, and unforgettable travel experiences crafted just for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-gold hover:bg-gold-light text-navy px-10 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-3 shadow-2xl shadow-gold/30"
            >
              Explore Packages
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-3"
            >
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Play size={14} fill="white" />
              </div>
              Watch Film
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-display">Scroll Down</span>
        <div className="w-[1px] h-12 bg-linear-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
}
