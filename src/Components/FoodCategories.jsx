import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const categories = [
  { name: "South Indian", image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=500&auto=format&fit=crop", count: "120+ Options" },
  { name: "North Indian", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=500&auto=format&fit=crop", count: "200+ Options" },
  { name: "Snacks", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=500&auto=format&fit=crop", count: "80+ Options" },
  { name: "Beverages", image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500&auto=format&fit=crop", count: "50+ Options" },
  { name: "Desserts", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=500&auto=format&fit=crop", count: "90+ Options" },
  { name: "Combo Meals", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500&auto=format&fit=crop", count: "150+ Options" },
];

const FoodCategories = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">Craving Something <span className="text-railway-red">Specific?</span></h2>
            <p className="text-slate-400 max-w-2xl">Explore a wide variety of cuisines and dishes specially prepared and safely delivered to your seat.</p>
          </div>
          
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-square mb-4">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-lg font-poppins font-semibold text-white group-hover:text-gold-accent transition-colors">{cat.name}</h3>
              <p className="text-sm text-slate-500">{cat.count}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodCategories;
