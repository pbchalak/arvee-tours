import { motion } from 'motion/react';
import { Send, Calendar, Users, MapPin, Phone, User } from 'lucide-react';

export default function InquiryForm() {
  return (
    <section id="contact" className="py-24 bg-navy relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000"
          alt="Travel Background"
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-r from-navy via-navy/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 space-y-10"
          >
            <div className="space-y-6">
              <span className="text-gold font-display text-sm font-semibold uppercase tracking-[0.3em]">Start Your Journey</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
                Plan Your <br /> <span className="italic font-normal text-gold-gradient">Dream Escape</span>
              </h2>
              <p className="text-lg text-white/60 leading-relaxed font-light max-w-md">
                Ready to explore the world with elegance? Fill out the form and our luxury travel experts will craft the perfect itinerary for you.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-xs uppercase tracking-widest font-bold">Call Us Anytime</span>
                  <span className="text-white font-serif font-bold text-2xl">+1 (234) 567-890</span>
                </div>
              </div>
              
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-xs uppercase tracking-widest font-bold">Visit Our Office</span>
                  <span className="text-white font-serif font-bold text-2xl">Luxury Tower, Dubai</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="bg-white/10 backdrop-blur-xl p-10 md:p-12 rounded-[40px] border border-white/20 shadow-2xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-white/60 text-xs font-bold uppercase tracking-widest ml-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold w-4 h-4" />
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/60 text-xs font-bold uppercase tracking-widest ml-1">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold w-4 h-4" />
                      <input
                        type="tel"
                        placeholder="+1 (234) 567-890"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-white/60 text-xs font-bold uppercase tracking-widest ml-1">Destination</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gold w-4 h-4" />
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white appearance-none focus:outline-none focus:border-gold transition-all">
                      <option className="bg-navy">Select Destination</option>
                      <option className="bg-navy">Switzerland</option>
                      <option className="bg-navy">Paris</option>
                      <option className="bg-navy">Dubai</option>
                      <option className="bg-navy">Maldives</option>
                      <option className="bg-navy">Bali</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-white/60 text-xs font-bold uppercase tracking-widest ml-1">Travel Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gold w-4 h-4" />
                      <input
                        type="date"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-white/60 text-xs font-bold uppercase tracking-widest ml-1">Travelers</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-gold w-4 h-4" />
                      <input
                        type="number"
                        placeholder="2"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-white/20 focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gold hover:bg-gold-light text-navy font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-gold/20 mt-4"
                >
                  Submit Inquiry
                  <Send size={18} />
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
