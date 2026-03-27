import { motion } from "motion/react";
import { CheckCircle2, Star, Award, Video, Users } from "lucide-react";

export default function Experts() {
  const credentials = [
    { icon: <Star size={24} />, text: "TEDx Speakers & Curators" },
    { icon: <Users size={24} />, text: "Professional Performance Coaches" },
    { icon: <Award size={24} />, text: "Emmy-Award Winning Producers" },
    { icon: <Video size={24} />, text: "High-End Media Team" }
  ];

  return (
    <section id="experts" className="py-32 bg-ryse-gray/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
              ✨ Your Coaches
            </span>
            <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
              LEARN FROM <span className="text-ryse-gold italic font-serif">THE BEST.</span>
            </h2>
            <p className="text-xl text-ryse-black/60 font-light mb-12 leading-relaxed">
              Our team consists of industry veterans who have spent decades mastering the art of the stage and the screen. We don't just teach; we perform.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {credentials.map((item, i) => (
                <motion.div 
                  key={item.text}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-6 bg-white rounded-2xl border border-ryse-black/5 shadow-sm group hover:border-ryse-gold/30 transition-all"
                >
                  <div className="text-ryse-gold group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-lg text-ryse-black/70 font-light leading-tight">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-ryse-gray rounded-[3rem] overflow-hidden border border-ryse-black/5 shadow-2xl relative group">
              <img 
                src="https://picsum.photos/seed/coaches/1000/1000" 
                alt="Our coaches" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ryse-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <div className="flex items-center gap-2 text-ryse-gold mb-2">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <div className="text-2xl font-serif text-white">World-Class Mentorship</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
