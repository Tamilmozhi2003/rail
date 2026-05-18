import { motion } from "framer-motion";
import { Play } from "lucide-react";

const AppleIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className} width="30" height="30">
    <path d="M16.36 14.4c0-2.32 1.9-3.46 1.98-3.52-1.07-1.57-2.73-1.78-3.34-1.81-1.42-.15-2.78.84-3.51.84-.73 0-1.86-.81-3.05-.79-1.53.02-2.95.89-3.74 2.27-1.6 2.79-.41 6.9 1.15 9.17.76 1.1 1.66 2.33 2.87 2.29 1.15-.05 1.6-.74 2.99-.74 1.39 0 1.8.74 3.01.72 1.25-.02 2.03-1.12 2.78-2.23.86-1.25 1.22-2.47 1.24-2.53-.02-.01-2.38-.91-2.38-3.67zm-2.07-5.46c.63-.76 1.05-1.82.93-2.88-.91.04-2.03.61-2.68 1.39-.58.68-1.08 1.76-.94 2.8 1.01.08 2.06-.55 2.69-1.31z"/>
  </svg>
);

const MobileApp = () => {
  return (
    <section className="py-20 relative bg-gradient-to-br from-deep-navy via-deep-navy to-railway-red/20 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold text-white leading-tight">
              Get the <span className="text-railway-red">Railway Foods</span> App
            </h2>
            <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
              Order food on the go! Download our mobile app to track your orders in real-time, get exclusive discounts, and enjoy a seamless ordering experience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center gap-3 px-6 py-3 glass-dark border border-white/20 rounded-xl hover:bg-white/10 transition-colors">
                <AppleIcon className="text-white" />
                <div className="text-left">
                  <p className="text-xs text-slate-400">Download on the</p>
                  <p className="text-lg font-bold text-white leading-none">App Store</p>
                </div>
              </button>
              <button className="flex items-center gap-3 px-6 py-3 glass-dark border border-white/20 rounded-xl hover:bg-white/10 transition-colors">
                <Play size={30} className="text-green-400 fill-green-400" />
                <div className="text-left">
                  <p className="text-xs text-slate-400">GET IT ON</p>
                  <p className="text-lg font-bold text-white leading-none">Google Play</p>
                </div>
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            {/* Phone Mockup Placeholder */}
            <div className="w-64 h-[500px] bg-slate-800 rounded-[3rem] border-[8px] border-slate-700 shadow-2xl relative overflow-hidden flex flex-col">
              <div className="absolute top-0 w-full h-6 bg-slate-700 flex justify-center items-end pb-1 z-20">
                <div className="w-20 h-4 bg-slate-800 rounded-b-xl"></div>
              </div>
              <div className="flex-1 bg-deep-navy pt-8 px-4 flex flex-col">
                <div className="w-full h-32 rounded-xl bg-gradient-primary mb-4 shadow-lg"></div>
                <div className="flex gap-2 mb-4">
                  <div className="w-1/2 h-24 rounded-xl glass-dark"></div>
                  <div className="w-1/2 h-24 rounded-xl glass-dark"></div>
                </div>
                <div className="w-full flex-1 rounded-t-2xl glass-dark mt-auto border-t border-white/10 p-4">
                  <div className="w-full h-12 bg-white/5 rounded-lg mb-2"></div>
                  <div className="w-full h-12 bg-white/5 rounded-lg mb-2"></div>
                  <div className="w-full h-12 bg-white/5 rounded-lg"></div>
                </div>
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-railway-red/30 rounded-full blur-[100px] -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MobileApp;
