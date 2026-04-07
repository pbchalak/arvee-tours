import { motion } from 'motion/react';
import { Plane, ChevronRight } from 'lucide-react';

const destinations = [
  {
    name: "Europe",
    packages: "120+ Packages",
    image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-1 md:col-span-2"
  },
  {
    name: "Thailand",
    packages: "85+ Packages",
    image: "https://images.unsplash.com/photo-1528181304800-2f140819ad9c?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-1"
  },
  {
    name: "Dubai",
    packages: "60+ Packages",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-1"
  },
  {
    name: "Maldives",
    packages: "45+ Packages",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-1"
  },
  {
    name: "Singapore",
    packages: "55+ Packages",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-1 md:col-span-2"
  },
  {
    name: "Bali",
    packages: "70+ Packages",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200",
    span: "col-span-1"
  }
];

export default function PopularDestinations() {
  return (
    <section id="destinations" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-display text-sm font-semibold uppercase tracking-[0.3em]"
          >
            World Destinations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-navy"
          >
            Popular Destinations
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${dest.span} group relative h-80 rounded-3xl overflow-hidden cursor-pointer shadow-2xl shadow-navy/5`}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/80 via-navy/20 to-transparent" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <h3 className="text-3xl font-serif font-bold text-white group-hover:text-gold transition-colors">
                      {dest.name}
                    </h3>
                    <div className="flex items-center gap-2 text-white/60 text-xs font-display font-medium uppercase tracking-widest">
                      <Plane size={14} className="text-gold" />
                      {dest.packages}
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                    <ChevronRight size={24} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
