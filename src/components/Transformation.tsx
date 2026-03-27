import { motion } from "motion/react";
import { Check } from "lucide-react";

export default function Transformation() {
  const steps = [
    "Find your voice",
    "Clarify your message",
    "Master your stage presence",
    "Build your speaker kit",
    "Speak LIVE on stage"
  ];

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="aspect-square bg-ryse-gray rounded-[3rem] overflow-hidden relative group">
              <img 
                src="https://picsum.photos/seed/transformation/1000/1000" 
                alt="Speaker transformation" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ryse-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <p className="text-3xl md:text-4xl font-serif text-white leading-tight italic">
                  "You go from 'I wish I could speak' to 'I am a speaker.'"
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
              ✨ The Transformation
            </span>
            <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
              IN 6 WEEKS, <br />
              <span className="text-ryse-gold italic font-serif text-6xl md:text-8xl">YOU WILL:</span>
            </h2>
            
            <div className="space-y-6">
              {steps.map((step, i) => (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full border border-ryse-gold/30 flex items-center justify-center text-ryse-gold group-hover:bg-ryse-gold group-hover:text-white transition-all">
                    <Check size={20} />
                  </div>
                  <span className="text-2xl md:text-3xl font-light text-ryse-black/70 group-hover:text-ryse-black transition-colors">
                    {step}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
