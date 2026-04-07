import { motion } from 'motion/react';
import { 
  Map, 
  ShieldCheck, 
  CreditCard, 
  Hotel, 
  Headphones, 
  FileText 
} from 'lucide-react';

const reasons = [
  {
    icon: <Map className="w-8 h-8" />,
    title: "Personalized Planning",
    description: "Bespoke itineraries tailored to your unique preferences and travel style."
  },
  {
    icon: <ShieldCheck className="w-8 h-8" />,
    title: "Holiday Experts",
    description: "Deep destination knowledge and local insights for every corner of the globe."
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Visa Assistance",
    description: "Seamless visa processing and documentation support for hassle-free travel."
  },
  {
    icon: <CreditCard className="w-8 h-8" />,
    title: "Best Price Packages",
    description: "Premium experiences at competitive rates through our global network."
  },
  {
    icon: <Hotel className="w-8 h-8" />,
    title: "Luxury Stay Options",
    description: "Handpicked 5-star accommodations and exclusive boutique retreats."
  },
  {
    icon: <Headphones className="w-8 h-8" />,
    title: "24/7 Travel Support",
    description: "Round-the-clock assistance throughout your journey for peace of mind."
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-display text-sm font-semibold uppercase tracking-[0.3em]"
          >
            The Aarvee Difference
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white"
          >
            Why Choose Aarvee <br /> International Tours
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-gold/30 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center text-gold mb-8 group-hover:scale-110 transition-transform duration-500">
                {reason.icon}
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-4 group-hover:text-gold transition-colors">
                {reason.title}
              </h3>
              <p className="text-white/60 leading-relaxed font-light">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
