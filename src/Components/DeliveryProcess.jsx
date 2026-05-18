import { motion } from "framer-motion";
import { Search, UtensilsCrossed, CreditCard, PackageCheck } from "lucide-react";

const steps = [
  { icon: Search, title: "Enter PNR", desc: "Share your 10-digit PNR number" },
  { icon: UtensilsCrossed, title: "Choose Food", desc: "Select from top restaurants" },
  { icon: CreditCard, title: "Make Payment", desc: "Pay securely online or COD" },
  { icon: PackageCheck, title: "Receive at Seat", desc: "Enjoy hot food at your seat" }
];

const DeliveryProcess = () => {
  return (
    <section className="py-20 relative bg-black/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">How It <span className="text-gold-accent">Works</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">4 simple steps to get delicious food delivered to your train seat.</p>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-[10%] right-[10%] h-1 bg-white/10 -translate-y-1/2 z-0">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="h-full bg-gradient-to-r from-railway-red to-gold-accent"
            />
          </div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative z-10 flex flex-col items-center mb-8 md:mb-0 w-full md:w-1/4"
              >
                <div className="w-20 h-20 rounded-full glass-dark border-4 border-deep-navy flex items-center justify-center mb-6 shadow-xl relative group hover:border-railway-red transition-colors">
                  <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Icon size={32} className="text-white relative z-10" />
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white text-deep-navy font-bold flex items-center justify-center shadow-lg border-2 border-deep-navy">
                    {index + 1}
                  </div>
                </div>
                
                <h3 className="text-lg font-poppins font-bold text-white text-center mb-2">{step.title}</h3>
                <p className="text-sm text-slate-400 text-center max-w-[200px]">{step.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  );
};

export default DeliveryProcess;
