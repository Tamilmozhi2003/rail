import { motion } from "framer-motion";
import { Train, ShieldCheck, Heart, MapPin } from "lucide-react";

const About = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-6">Redefining <span className="text-railway-red">Railway Dining</span></h1>
            <p className="text-lg text-slate-400 leading-relaxed">
              We started with a simple mission: to make sure no passenger ever has to compromise on food quality during a train journey. Today, we deliver hot, hygienic, and delicious meals right to your seat.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1495313196544-7d1adf4e628f?q=80&w=800&auto=format&fit=crop" 
              alt="Train Journey" 
              className="w-full h-[400px] object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-poppins font-bold text-white">Our Story</h2>
            <p className="text-slate-300 leading-relaxed">
              Founded in 2024, Railway Foods was born out of frustration with the limited and often unhygienic food options available on long train journeys. We partnered with top FSSAI-approved restaurants across major railway stations in India to create a seamless delivery network.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Using real-time train tracking technology, our delivery executives ensure your food reaches your exact coach and seat just as your train arrives at the station.
            </p>
          </motion.div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Train, title: "300+ Stations", desc: "Across India network" },
            { icon: ShieldCheck, title: "FSSAI Approved", desc: "Top hygiene standards" },
            { icon: Heart, title: "10K+ Happy Users", desc: "Satisfied passengers" },
            { icon: MapPin, title: "Live Tracking", desc: "Pin-point accuracy" }
          ].map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-dark p-6 rounded-3xl text-center border border-white/5"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-white">
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-slate-400">{feat.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  );
};

export default About;
