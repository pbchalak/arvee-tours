import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function LuxuryExperience() {
  return (
    <section className="py-24 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-navy/20">
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1200"
                alt="Luxury Yacht Experience"
                className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/60 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10 text-white space-y-2">
                <span className="text-gold font-display text-xs font-bold uppercase tracking-widest">Exclusive Access</span>
                <h3 className="text-3xl font-serif font-bold">Private Yacht Charters</h3>
              </div>
            </div>
            
            {/* Decorative Floating Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-10 -right-10 z-20 bg-white p-8 rounded-3xl shadow-2xl shadow-navy/10 max-w-xs hidden md:block"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold">
                  <CheckCircle2 size={24} />
                </div>
                <span className="text-navy font-serif font-bold text-lg">Premium Service</span>
              </div>
              <p className="text-navy/60 text-sm leading-relaxed">
                Every detail of your journey is meticulously planned by our dedicated concierge team.
              </p>
            </motion.div>

            {/* Background Decorative Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-gold/20 rounded-full -z-10" />
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 space-y-10"
          >
            <div className="space-y-6">
              <span className="text-gold font-display text-sm font-semibold uppercase tracking-[0.3em]">The Art of Travel</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy leading-tight">
                Luxury Travel <br /> Redefined for You
              </h2>
              <p className="text-lg text-navy/70 leading-relaxed font-light">
                At Aarvee International Tours, we believe that travel is more than just visiting a destination. It's about the stories you create, the people you meet, and the memories that last a lifetime.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: "Curated Travel", desc: "Hand-picked destinations and experiences." },
                { title: "Seamless Planning", desc: "Stress-free logistics from start to finish." },
                { title: "Premium Experiences", desc: "Exclusive access to hidden gems." },
                { title: "Unforgettable Memories", desc: "Moments that stay with you forever." }
              ].map((item, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gold rounded-full" />
                    <h4 className="text-navy font-serif font-bold text-xl">{item.title}</h4>
                  </div>
                  <p className="text-navy/60 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ x: 10 }}
              className="flex items-center gap-4 text-navy font-bold text-lg group"
            >
              Learn More About Our Philosophy
              <div className="w-12 h-12 rounded-full border border-navy/20 flex items-center justify-center group-hover:bg-navy group-hover:text-white transition-all duration-300">
                <ArrowRight size={20} />
              </div>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
