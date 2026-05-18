import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Rahul Sharma", train: "Rajdhani Express", rating: 5, text: "The food was piping hot and perfectly packaged. Best railway food experience ever!" },
  { name: "Priya Patel", train: "Shatabdi Express", rating: 5, text: "Loved the hygienic packing and fast delivery right at my seat. The taste was just amazing." },
  { name: "Amit Kumar", train: "Vande Bharat", rating: 4, text: "Very convenient service. Ordered a thali and it arrived exactly on time at the station." }
];

const Testimonials = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">What Our <span className="text-railway-red">Passengers Say</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Real reviews from our happy customers across various train journeys.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-3xl relative"
            >
              <Quote className="absolute top-6 right-6 text-white/10" size={60} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} className={i < test.rating ? "text-gold-accent fill-gold-accent" : "text-slate-600"} />
                ))}
              </div>
              <p className="text-slate-300 italic mb-6 leading-relaxed relative z-10">"{test.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white font-bold text-lg">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{test.name}</h4>
                  <p className="text-xs text-slate-400">{test.train}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
