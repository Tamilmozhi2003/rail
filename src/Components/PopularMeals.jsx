import { motion } from "framer-motion";
import { foodItems } from "../data/mockData";
import FoodCard from "./cards/FoodCard";

const PopularMeals = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">Most Popular <span className="text-gold-accent">Meals</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Frequently ordered meals loved by our passengers.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {foodItems.slice(0, 4).map((food, index) => (
            <FoodCard key={food.id} food={food} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularMeals;
