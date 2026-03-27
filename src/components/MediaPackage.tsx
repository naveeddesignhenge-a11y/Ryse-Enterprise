import { motion } from "motion/react";
import { CheckCircle2, Camera, Video, Mic, Film } from "lucide-react";

export default function MediaPackage() {
  const assets = [
    "4K Speaker Reel (Multi-cam)",
    "2 Professional Headshots (2 Looks)",
    "Interview Video (Speaker Q&A)",
    "B-Roll Footage (Behind the scenes)"
  ];

  return (
    <section id="package" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
              🎥 Your Professional Speaker Assets
            </span>
            <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
              THE ASSETS TO <span className="text-ryse-gold italic font-serif">GET BOOKED.</span>
            </h2>
            <p className="text-xl text-ryse-black/60 font-light mb-12 leading-relaxed">
              You don’t just leave with knowledge; you leave with the assets to get booked.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {assets.map((asset, i) => (
                <motion.div 
                  key={asset}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-full bg-ryse-gold/10 flex items-center justify-center text-ryse-gold group-hover:bg-ryse-gold group-hover:text-white transition-all">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-lg text-ryse-black/70 font-light">{asset}</span>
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
            <div className="aspect-square bg-ryse-gray rounded-3xl overflow-hidden border border-ryse-black/5 shadow-2xl relative">
              <img 
                src="https://picsum.photos/seed/camera-pro/1000/1000" 
                alt="Professional camera setup" 
                className="w-full h-full object-cover opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              
              <div className="absolute top-8 left-8 flex items-center gap-4">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-ryse-black/60">Recording in 4K</span>
              </div>
              
              <div className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-xl p-8 rounded-2xl border border-ryse-black/5 shadow-xl">
                <div className="flex justify-between items-center">
                  <div className="flex gap-4">
                    <Camera className="text-ryse-gold" size={20} />
                    <Video className="text-ryse-gold" size={20} />
                    <Mic className="text-ryse-gold" size={20} />
                    <Film className="text-ryse-gold" size={20} />
                  </div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-ryse-black/40">Pro Media Kit</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
