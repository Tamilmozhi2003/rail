import { motion } from "framer-motion";
import { restaurants as allRestaurants } from "../data/mockData";
import RestaurantCard from "./cards/RestaurantCard";

const FeaturedRestaurants = () => {
  return (
    <section className="py-20 relative bg-deep-navy">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">Top Rated <span className="text-railway-red">Restaurants</span></h2>
            <p className="text-slate-400 max-w-2xl">Order from the most hygienic and highly rated restaurants across India.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allRestaurants.slice(0, 3).map((rest, index) => (
            <RestaurantCard key={rest.id} restaurant={rest} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRestaurants;
