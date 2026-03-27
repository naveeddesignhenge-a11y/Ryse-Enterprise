import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function WhoItIsFor() {
  const points = [
    "You want to get paid speaking opportunities",
    "You have a message but don’t know how to structure it",
    "You want professional video + media assets",
    "You’re ready to be seen as an authority",
    "You’re done hiding and ready to show up powerfully"
  ];

  return (
    <section id="who-it-is-for" className="py-32 bg-ryse-gray/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
            🌟 Who This Is For
          </span>
          <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
            IS THIS <span className="text-ryse-gold italic font-serif">YOU?</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {points.map((point, index) => (
            <motion.div
              key={point}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-3xl border border-ryse-black/5 hover:border-ryse-gold/30 transition-all group shadow-sm hover:shadow-xl flex items-start gap-4"
            >
              <div className="text-ryse-gold mt-1 shrink-0 group-hover:scale-110 transition-transform duration-300">
                <CheckCircle2 size={24} />
              </div>
              <p className="text-xl text-ryse-black/70 font-light leading-relaxed">
                {point}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
