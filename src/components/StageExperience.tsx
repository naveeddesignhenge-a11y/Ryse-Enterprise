import { motion } from "motion/react";
import { Calendar, Video, Mic2 } from "lucide-react";

export default function StageExperience() {
  const blocks = [
    {
      icon: <Calendar size={32} />,
      title: "Bootcamp + Coaching",
      desc: "8 weeks of intensive training, including a 2-day live bootcamp in Scottsdale, AZ."
    },
    {
      icon: <Video size={32} />,
      title: "Media Package",
      desc: "Professional headshots, speaker reel, interview footage, and B-roll."
    },
    {
      icon: <Mic2 size={32} />,
      title: "Stage Experience",
      desc: "A live, filmed speaking event where you deliver your signature talk."
    }
  ];

  return (
    <section id="program" className="relative py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
            🗓 Program Structure
          </span>
          <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
            THE <span className="text-ryse-gold italic font-serif">RYSE</span> JOURNEY
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {blocks.map((block, index) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className="relative group"
            >
              <div className="bg-ryse-gray/10 p-12 rounded-[2rem] border border-ryse-black/5 h-full flex flex-col items-center text-center group-hover:bg-ryse-gold/5 transition-colors duration-500">
                <div className="w-20 h-20 rounded-2xl bg-white shadow-xl flex items-center justify-center text-ryse-gold mb-8 group-hover:scale-110 transition-transform duration-500">
                  {block.icon}
                </div>
                <h3 className="text-3xl font-serif mb-6 text-ryse-black">{block.title}</h3>
                <p className="text-ryse-black/50 font-light leading-relaxed">
                  {block.desc}
                </p>
              </div>
              
              {/* Connector line for desktop */}
              {index < blocks.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[1px] bg-ryse-gold/20 z-0" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
