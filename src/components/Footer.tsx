import { motion } from 'motion/react';
import { 
  Globe, 
  Instagram, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight 
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-serif font-bold text-white/5 whitespace-nowrap pointer-events-none select-none">
        AARVEE TOURS
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                <Globe className="text-navy w-7 h-7" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-serif font-bold tracking-wider text-white leading-none">AARVEE</span>
                <span className="text-[10px] font-display tracking-[0.2em] text-gold uppercase">International Tours</span>
              </div>
            </div>
            <p className="text-white/60 leading-relaxed font-light">
              Crafting extraordinary journeys for the discerning traveler. Experience the world with unparalleled elegance and luxury.
            </p>
            <div className="flex items-center gap-4">
              {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: '#C5A059' }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 transition-all"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-white font-serif font-bold text-xl">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'Tour Packages', 'Popular Destinations', 'About Us', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-gold flex items-center gap-2 group transition-colors">
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div className="space-y-8">
            <h4 className="text-white font-serif font-bold text-xl">Destinations</h4>
            <ul className="space-y-4">
              {['Switzerland', 'Paris', 'Dubai', 'Maldives', 'Singapore', 'Bali'].map((dest) => (
                <li key={dest}>
                  <a href="#" className="text-white/60 hover:text-gold flex items-center gap-2 group transition-colors">
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h4 className="text-white font-serif font-bold text-xl">Contact Details</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1">Phone</span>
                  <span className="text-white font-medium">+1 (234) 567-890</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1">Email</span>
                  <span className="text-white font-medium">info@aarveetours.com</span>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold mb-1">Location</span>
                  <span className="text-white font-medium">Luxury Tower, Sheikh Zayed Rd, Dubai</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/40 text-sm font-light">
            © {currentYear} Aarvee International Tours. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
