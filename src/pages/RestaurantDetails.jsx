import { useParams, Link } from "react-router-dom";
import { Star, Clock, MapPin, ArrowLeft } from "lucide-react";
import { restaurants, foodItems } from "../data/mockData";
import FoodCard from "../components/cards/FoodCard";

const RestaurantDetails = () => {
  const { id } = useParams();
  
  const restaurant = restaurants.find(r => r.id === id);
  const menuItems = foodItems.filter(f => f.restaurantId === id);

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl text-white font-poppins">Restaurant not found.</h2>
          <Link to="/restaurants" className="text-railway-red mt-4 inline-block hover:underline">Go back to restaurants</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen">
      {/* Banner */}
      <div className="h-[300px] w-full relative">
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/50 to-transparent z-10" />
        <img src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
        
        <div className="absolute bottom-0 left-0 w-full z-20">
          <div className="container mx-auto px-6 md:px-12 pb-8">
            <Link to="/restaurants" className="inline-flex items-center gap-2 text-slate-300 hover:text-white mb-6 bg-black/30 px-3 py-1 rounded-full backdrop-blur-md transition-colors">
              <ArrowLeft size={16} /> Back to restaurants
            </Link>
            
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <div>
                <h1 className="text-4xl md:text-6xl font-poppins font-bold text-white mb-3">{restaurant.name}</h1>
                <p className="text-lg text-slate-300 mb-4">{restaurant.cuisines.join(", ")}</p>
                <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
                  <div className="flex items-center gap-1 bg-green-500/20 text-green-400 px-3 py-1.5 rounded-lg border border-green-500/20">
                    <Star size={16} className="fill-green-400" /> {restaurant.rating} Rating
                  </div>
                  <div className="flex items-center gap-1 bg-white/10 text-white px-3 py-1.5 rounded-lg border border-white/10">
                    <Clock size={16} /> {restaurant.deliveryTime}
                  </div>
                  <div className="flex items-center gap-1 bg-white/10 text-white px-3 py-1.5 rounded-lg border border-white/10">
                    <MapPin size={16} /> {restaurant.location}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Section */}
      <div className="container mx-auto px-6 md:px-12 mt-12">
        <h2 className="text-3xl font-poppins font-bold text-white mb-8 border-b border-white/10 pb-4">Order Online</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuItems.map((food, index) => (
            <FoodCard key={food.id} food={food} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RestaurantDetails;
