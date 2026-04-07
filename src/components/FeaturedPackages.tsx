import { motion } from 'motion/react';
import { Star, Clock, MapPin, ChevronRight } from 'lucide-react';

const packages = [
  {
    id: 1,
    title: "Swiss Alpine Luxury",
    destination: "Switzerland",
    duration: "8 Days / 7 Nights",
    price: "$4,200",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=1200",
    rating: 4.9,
    tag: "Best Seller"
  },
  {
    id: 2,
    title: "Parisian Romance",
    destination: "Paris, France",
    duration: "6 Days / 5 Nights",
    price: "$3,800",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1200",
    rating: 4.8,
    tag: "Honeymoon"
  },
  {
    id: 3,
    title: "Dubai Skyline Escape",
    destination: "Dubai, UAE",
    duration: "5 Days / 4 Nights",
    price: "$2,500",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1200",
    rating: 4.7,
    tag: "Luxury"
  },
  {
    id: 4,
    title: "Bali Tropical Retreat",
    destination: "Bali, Indonesia",
    duration: "10 Days / 9 Nights",
    price: "$2,200",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200",
    rating: 4.9,
    tag: "Wellness"
  },
  {
    id: 5,
    title: "Maldives Water Villa",
    destination: "Maldives",
    duration: "7 Days / 6 Nights",
    price: "$5,500",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&q=80&w=1200",
    rating: 5.0,
    tag: "Exclusive"
  },
  {
    id: 6,
    title: "Singapore Modern City",
    destination: "Singapore",
    duration: "5 Days / 4 Nights",
    price: "$1,800",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=1200",
    rating: 4.6,
    tag: "Family"
  }
];

export default function FeaturedPackages() {
  return (
    <section id="packages" className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <span className="text-gold font-display text-sm font-semibold uppercase tracking-[0.3em]">Curated Experiences</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy">Featured International <br /> Tour Packages</h2>
          </div>
          <button className="text-navy font-bold flex items-center gap-2 hover:text-gold transition-colors group">
            View All Packages
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-2xl shadow-navy/5 hover:shadow-navy/10 transition-all duration-500"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-navy">
                  {pkg.tag}
                </div>
                <div className="absolute top-4 right-4 bg-navy/80 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 text-gold text-xs font-bold">
                  <Star size={12} fill="currentColor" />
                  {pkg.rating}
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-navy/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <div className="p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gold font-display text-[10px] font-bold uppercase tracking-widest">
                    <MapPin size={12} />
                    {pkg.destination}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-navy group-hover:text-gold transition-colors">
                    {pkg.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between text-sm text-navy/60 font-medium">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-gold" />
                    {pkg.duration}
                  </div>
                </div>

                <div className="pt-6 border-t border-navy/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-navy/40 font-bold">Starting from</span>
                    <span className="text-2xl font-serif font-bold text-navy">{pkg.price}</span>
                  </div>
                  <button className="bg-navy hover:bg-gold text-white hover:text-navy px-6 py-3 rounded-full text-sm font-bold transition-all duration-300">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
