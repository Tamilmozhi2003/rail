import { motion } from "framer-motion";
import { ShieldCheck, Clock, MapPin, CreditCard, HeadphonesIcon } from "lucide-react";

const features = [
  { icon: ShieldCheck, title: "Hygienic Food", desc: "FSSAI approved premium restaurants ensuring top-notch food safety and hygiene.", color: "text-green-400", bg: "bg-green-400/10" },
  { icon: Clock, title: "Fast Delivery", desc: "On-time delivery guaranteed right when your train reaches the station.", color: "text-blue-400", bg: "bg-blue-400/10" },
  { icon: MapPin, title: "Live Tracking", desc: "Track your food order in real-time along with your train's live location.", color: "text-orange-400", bg: "bg-orange-400/10" },
  { icon: CreditCard, title: "Secure Payments", desc: "100% safe & secure payment options including UPI, Cards, and Net Banking.", color: "text-purple-400", bg: "bg-purple-400/10" },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Round the clock customer support to resolve any issues during your journey.", color: "text-pink-400", bg: "bg-pink-400/10" },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-railway-red/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">Why Choose <span className="text-railway-red">Railway Foods?</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">We are committed to making your train journey delicious and hassle-free with our premium services.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-dark p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all hover:-translate-y-2 group"
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${feature.bg} ${feature.color} group-hover:scale-110 transition-transform`}>
                  <Icon size={28} />
                </div>
                <h3 className="text-xl font-poppins font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
