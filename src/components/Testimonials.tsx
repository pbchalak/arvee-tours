import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Honeymoon Traveler",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    text: "Our honeymoon in the Maldives was beyond words. Aarvee's attention to detail and personalized planning made it a truly magical experience. Every moment was perfectly curated."
  },
  {
    name: "Michael Chen",
    role: "Business Executive",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    text: "I've used many travel agencies, but Aarvee's luxury services are unmatched. Their local experts in Europe provided us with exclusive access to places we never would have found on our own."
  },
  {
    name: "Elena Rodriguez",
    role: "Family Traveler",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
    text: "Traveling with kids can be stressful, but Aarvee made it seamless. From the private transfers to the family-friendly luxury stays, everything was perfect. Highly recommend their services!"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-ivory relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 border-2 border-gold rounded-full" />
        <div className="absolute bottom-20 right-20 w-96 h-96 border-2 border-gold rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-gold font-display text-sm font-semibold uppercase tracking-[0.3em]"
          >
            Guest Experiences
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-navy"
          >
            What Our Travelers Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-2xl shadow-navy/5 relative group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="absolute -top-6 left-10 w-12 h-12 bg-gold rounded-full flex items-center justify-center text-navy shadow-xl shadow-gold/20">
                <Quote size={20} fill="currentColor" />
              </div>

              <div className="flex items-center gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={16} className="text-gold" fill="currentColor" />
                ))}
              </div>

              <p className="text-navy/70 leading-relaxed font-light italic mb-8">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-navy/5">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold/20"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <span className="text-navy font-serif font-bold text-lg">{testimonial.name}</span>
                  <span className="text-gold font-display text-[10px] font-bold uppercase tracking-widest">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
