import { motion } from "framer-motion";

const stats = [
  { value: "10K+", label: "Orders Delivered" },
  { value: "500+", label: "Partner Restaurants" },
  { value: "300+", label: "Railway Stations" },
  { value: "4.9", label: "Average Rating" },
];

const Statistics = () => {
  return (
    <section className="py-16 relative border-y border-white/10 bg-black/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center px-4"
            >
              <h3 className="text-4xl md:text-5xl font-poppins font-bold text-transparent bg-clip-text bg-gradient-to-r from-railway-red to-gold-accent mb-2">
                {stat.value}
              </h3>
              <p className="text-sm md:text-base text-slate-400 font-medium tracking-wide uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
